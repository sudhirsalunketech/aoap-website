"use client";

import { CirclePlus, Home, Pencil, Users, X } from "lucide-react";
import Image from "next/image";
import {
  ChangeEvent,
  ClipboardEvent,
  Fragment,
  KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import PhoneInput from "@/components/common/form-fields/PhoneInput";

import {
  addBookingUnitGuests,
  formatPhoneForBookingGuestApi,
  getBookingUnitGuests,
  unwrapBookingUnitGuestsResponse,
  updateBookingUnitGuest,
} from "@/lib/api/bookingUnitGuests";
import { getGuestContacts } from "@/lib/api/savedGuest";
import { getAllDialCodesLongestFirst } from "@/lib/phone/phoneDialCountryOptions";
import { showToast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { COMMON_LIMITS } from "@/schemas/CommonSchema";
import {
  getGuestFormFieldError,
  getGuestFormFieldErrors,
  GUEST_NAME_NO_SPECIAL_CHARS_MESSAGE,
  guestFormSchema,
} from "@/schemas/guestDetailsForm";
import { LIMITS } from "@/schemas/proposalSchema";

import type { BookingUnitGuestRecord } from "@/lib/api/bookingUnitGuests";
import type { GuestFormFieldErrors } from "@/schemas/guestDetailsForm";
import { GuestContact } from "@/types";

import styles from "./styles/GuestDetailsModal.module.scss";

type GuestType = "adult" | "child";

const GUEST_TYPE_OPTIONS: { value: GuestType; label: string }[] = [
  { value: "adult", label: "Adult" },
  { value: "child", label: "Child" },
];

const toTitleCase = (str: string) =>
  str.replace(/(^|\s|-)\S/g, (c) => c.toUpperCase());

const NAME_INPUT_PATTERN = /[A-Za-z\s\-]/;
const EMAIL_INPUT_PATTERN = /[A-Za-z0-9@._+\-']/;

function cleanNameInput(value: string): string {
  return value.replace(/[^A-Za-z\s\-]/g, "");
}

interface GuestDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingTitle: string;
  guestsCount: number;
  /** First booking/unit image from API; house icon is shown if omitted or load fails */
  bookingImageUrl?: string;
  bookingCode?: string;
  bookingId?: number;
  /** When set, guest cards load/save against this unit only */
  bookingUnitId?: string;
  onGuestsSaved?: () => void;
}

interface GuestFormData {
  firstName: string;
  lastName: string;
  guestType: GuestType;
  phoneCode: string;
  phone: string;
  email: string;
}

type GuestSlotState = {
  data: GuestFormData | null;
  bookingGuestId?: string;
  bookingUnitId: string;
};

const EMPTY_GUEST_FORM: GuestFormData = {
  firstName: "",
  lastName: "",
  guestType: "adult",
  phoneCode: "+1",
  phone: "",
  email: "",
};

const DEMO_GUESTS: GuestFormData[] = [
  {
    firstName: "Adrian",
    lastName: "Capling",
    guestType: "adult",
    phoneCode: "+1",
    phone: "5126703358",
    email: "adriancapling@gmail.com",
  },
  {
    firstName: "Hannah",
    lastName: "Capling",
    guestType: "adult",
    phoneCode: "+1",
    phone: "5126703353",
    email: "hanahcapling@gmail.com",
  },
];

function splitE164ForForm(full?: string | null): {
  phoneCode: string;
  phone: string;
} {
  const t = (full ?? "").trim();
  if (!t) return { phoneCode: "+1", phone: "" };
  if (!t.startsWith("+")) {
    return { phoneCode: "+1", phone: t.replace(/\D/g, "") };
  }
  const normalized = t.replace(/\s+/g, "");
  for (const code of getAllDialCodesLongestFirst()) {
    if (normalized === code) {
      return { phoneCode: code, phone: "" };
    }
    if (normalized.startsWith(code)) {
      const national = normalized.slice(code.length).replace(/\D/g, "");
      return {
        phoneCode: code,
        phone: national,
      };
    }
  }
  return { phoneCode: "+1", phone: normalized.slice(1).replace(/\D/g, "") };
}

function formatGuestPhoneDisplay(detail: GuestFormData | null): string | null {
  const nationalDigits = detail?.phone?.replace(/\D/g, "") ?? "";
  if (!nationalDigits) return null;
  return `${detail?.phoneCode ?? "+1"} ${nationalDigits}`.trim();
}

function recordToForm(r: BookingUnitGuestRecord): GuestFormData {
  const { phoneCode, phone } = splitE164ForForm(r.phone);
  return {
    firstName: r.firstName || "",
    lastName: r.lastName || "",
    guestType: r.type === "CHILD" ? "child" : "adult",
    phoneCode,
    phone,
    email: r.email || "",
  };
}

function buildEmptySlots(
  count: number,
  bookingUnitId: string
): GuestSlotState[] {
  return Array.from({ length: count }, () => ({
    data: null,
    bookingUnitId,
  }));
}

function getApiErrorMessage(err: unknown): string {
  if (err && typeof err === "object" && "response" in err) {
    const data = (err as { response?: { data?: { message?: string } } })
      .response?.data;
    if (data && typeof data.message === "string") return data.message;
  }
  if (err instanceof Error && err.message) return err.message;
  return "Something went wrong. Please try again.";
}

export default function GuestDetailsModal({
  isOpen,
  onClose,
  bookingTitle,
  guestsCount,
  bookingImageUrl,
  bookingCode,
  bookingId,
  bookingUnitId,
  onGuestsSaved,
}: GuestDetailsModalProps) {
  // State
  const [mounted, setMounted] = useState(false);
  const [bookingImageFailed, setBookingImageFailed] = useState(false);
  const [activeGuestNumber, setActiveGuestNumber] = useState<number | null>(
    null
  );
  const [guestForm, setGuestForm] = useState<GuestFormData>(EMPTY_GUEST_FORM);
  const [guestFormErrors, setGuestFormErrors] = useState<GuestFormFieldErrors>(
    {}
  );
  const [cardsPerRow, setCardsPerRow] = useState(1);
  const [guestSlots, setGuestSlots] = useState<GuestSlotState[]>([]);
  const [primaryUnitId, setPrimaryUnitId] = useState("");
  const [isLoadingGuests, setIsLoadingGuests] = useState(false);
  const [isSavingGuest, setIsSavingGuest] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [guestTypeOpen, setGuestTypeOpen] = useState(false);
  const [savedGuestOpen, setSavedGuestOpen] = useState(false);
  const [isGuestTypeMobileViewport, setIsGuestTypeMobileViewport] =
    useState(false);
  const [guestTypeDropdownWidth, setGuestTypeDropdownWidth] = useState(400);
  const [savedGuestDropdownWidth, setSavedGuestDropdownWidth] = useState(400);
  const [savedGuests, setSavedGuests] = useState<GuestContact[]>([]);
  const [isLoadingSavedGuests, setIsLoadingSavedGuests] = useState(false);
  const [selectedSavedGuestId, setSelectedSavedGuestId] = useState("");

  // Refs
  const guestTypeComboRef = useRef<HTMLDivElement>(null);
  const guestTypeWrapperRef = useRef<HTMLDivElement>(null);
  const savedGuestComboRef = useRef<HTMLDivElement>(null);
  const savedGuestWrapperRef = useRef<HTMLDivElement>(null);
  const guestFormRef = useRef<GuestFormData>(guestForm);

  const isLiveBooking = Boolean(bookingCode?.trim()) || bookingId != null;

  // Helper Functions
  const setupBodyScrollLock = () => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  };

  const updateGridColumns = () => {
    const gridElement = document.getElementById("guest-modal-grid");
    if (!gridElement) return;

    const computedStyle = window.getComputedStyle(gridElement);
    const templateColumns = computedStyle.gridTemplateColumns
      .split(" ")
      .filter(Boolean);
    setCardsPerRow(Math.max(1, templateColumns.length));
  };

  const setupGridObserver = () => {
    const gridElement = document.getElementById("guest-modal-grid");
    if (!gridElement) return () => {};

    updateGridColumns();
    const resizeObserver = new ResizeObserver(updateGridColumns);
    resizeObserver.observe(gridElement);
    window.addEventListener("resize", updateGridColumns);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateGridColumns);
    };
  };

  const loadDemoGuests = () => {
    setLoadError(null);
    setIsLoadingGuests(false);
    setPrimaryUnitId("");
    setGuestSlots(
      Array.from({ length: guestsCount }, (_, i) => ({
        data: DEMO_GUESTS[i] ?? null,
        bookingUnitId: "",
      }))
    );
  };

  const adjustGuestSlotsForDemo = () => {
    if (!isLiveBooking && isOpen) {
      setGuestSlots((prev) => {
        if (prev.length === guestsCount) return prev;
        if (guestsCount <= prev.length) return prev.slice(0, guestsCount);
        const next = [...prev];
        while (next.length < guestsCount) {
          next.push({ data: null, bookingUnitId: "" });
        }
        return next;
      });
    }
  };

  // API Functions
  const loadGuestsFromApi = useCallback(async () => {
    if (!isLiveBooking) return;

    setIsLoadingGuests(true);
    setLoadError(null);
    try {
      const raw = await getBookingUnitGuests({
        bookingCode: bookingCode?.trim() || undefined,
        bookingId: bookingId ?? undefined,
      });
      const data =
        unwrapBookingUnitGuestsResponse(raw) ??
        unwrapBookingUnitGuestsResponse({ data: raw });

      if (!data?.units?.length) {
        setPrimaryUnitId("");
        setGuestSlots(
          buildEmptySlots(guestsCount, bookingUnitId?.trim() ?? "")
        );
        setLoadError(
          "No units found for this booking. Please ensure a unit is assigned before adding guest details."
        );
        return;
      }

      const trimmedUnitId = bookingUnitId?.trim();
      const targetUnit = trimmedUnitId
        ? data.units.find((u) => String(u.bookingUnitId) === trimmedUnitId)
        : data.units[0];

      if (!targetUnit) {
        setPrimaryUnitId("");
        setGuestSlots(buildEmptySlots(guestsCount, trimmedUnitId ?? ""));
        setLoadError("No unit found for this stay item.");
        return;
      }

      const unitId = String(targetUnit.bookingUnitId ?? "");
      setPrimaryUnitId(unitId);

      const activeGuests = (targetUnit.guests ?? []).filter(
        (guest) => guest.isActive !== false
      );

      const slots: GuestSlotState[] = Array.from(
        { length: guestsCount },
        (_, i) => {
          const guest = activeGuests[i];
          if (!guest) {
            return { data: null, bookingUnitId: unitId };
          }
          return {
            data: recordToForm(guest),
            bookingGuestId: String(guest.bookingGuestId),
            bookingUnitId: unitId,
          };
        }
      );
      setGuestSlots(slots);
    } catch (e) {
      console.error("getBookingUnitGuests failed", e);
      setLoadError(getApiErrorMessage(e));
      setGuestSlots(buildEmptySlots(guestsCount, ""));
      setPrimaryUnitId("");
    } finally {
      setIsLoadingGuests(false);
    }
  }, [bookingCode, bookingId, bookingUnitId, guestsCount, isLiveBooking]);

  const saveGuestToApi = async (slot: GuestSlotState, unitId: string) => {
    const nationalDigits = guestForm.phone.replace(/\D/g, "");
    const phoneApi =
      nationalDigits.length >= COMMON_LIMITS.PHONE_MIN
        ? formatPhoneForBookingGuestApi(guestForm.phoneCode, guestForm.phone)
        : undefined;
    const emailTrimmed = guestForm.email.trim();
    const apiType = guestForm.guestType === "adult" ? "ADULT" : "CHILD";

    if (slot.bookingGuestId) {
      await updateBookingUnitGuest({
        bookingGuestId: slot.bookingGuestId,
        firstName: guestForm.firstName.trim(),
        lastName: guestForm.lastName.trim(),
        email: emailTrimmed,
        ...(phoneApi !== undefined ? { phone: phoneApi } : {}),
        type: apiType,
      });
    } else {
      await addBookingUnitGuests({
        bookingUnitId: unitId,
        firstName: guestForm.firstName.trim(),
        lastName: guestForm.lastName.trim(),
        email: emailTrimmed,
        ...(phoneApi !== undefined ? { phone: phoneApi } : {}),
        type: apiType,
      });
    }
  };

  // Event Handlers (validation rules aligned with group booking RequestProposalForm)
  guestFormRef.current = guestForm;

  const clearFieldError = useCallback((field: keyof GuestFormData) => {
    setGuestFormErrors((prev) =>
      prev[field] ? { ...prev, [field]: undefined } : prev
    );
  }, []);

  const handleGuestFieldBlur = useCallback((field: keyof GuestFormData) => {
    const msg = getGuestFormFieldError(field, guestFormRef.current);
    setGuestFormErrors((prev) => ({ ...prev, [field]: msg }));
  }, []);

  const handleGuestNameKeyDown =
    (field: "firstName" | "lastName") =>
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (
        e.key.length === 1 &&
        !NAME_INPUT_PATTERN.test(e.key) &&
        !e.ctrlKey &&
        !e.metaKey
      ) {
        e.preventDefault();
        setGuestFormErrors((prev) => ({
          ...prev,
          [field]: GUEST_NAME_NO_SPECIAL_CHARS_MESSAGE,
        }));
      }
    };

  const handleGuestEmailKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (
      e.key.length === 1 &&
      !EMAIL_INPUT_PATTERN.test(e.key) &&
      !e.ctrlKey &&
      !e.metaKey
    ) {
      e.preventDefault();
    }
  };

  const handleGuestNamePaste =
    (field: "firstName" | "lastName") =>
    (e: ClipboardEvent<HTMLInputElement>) => {
      e.preventDefault();
      const pasted = cleanNameInput(e.clipboardData.getData("text"));
      const el = e.currentTarget;
      const start = el.selectionStart ?? 0;
      const end = el.selectionEnd ?? 0;
      const prev = el.value;
      const merged = toTitleCase(
        `${prev.slice(0, start)}${pasted}${prev.slice(end)}`
      ).slice(0, LIMITS.NAME_MAX);
      setGuestForm((p) => ({ ...p, [field]: merged }));
      clearFieldError(field);
    };

  const handleGuestFirstNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = toTitleCase(cleanNameInput(e.target.value)).slice(
      0,
      LIMITS.NAME_MAX
    );
    setGuestForm((prev) => ({ ...prev, firstName: val }));
    clearFieldError("firstName");
  };

  const handleGuestLastNameChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = toTitleCase(cleanNameInput(e.target.value)).slice(
      0,
      LIMITS.NAME_MAX
    );
    setGuestForm((prev) => ({ ...prev, lastName: val }));
    clearFieldError("lastName");
  };

  const handleGuestEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toLowerCase().slice(0, LIMITS.EMAIL_MAX);
    setGuestForm((prev) => ({ ...prev, email: val }));
    clearFieldError("email");
  };

  const handleGuestPhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
      .replace(/\D/g, "")
      .slice(0, COMMON_LIMITS.PHONE_MAX);
    setGuestForm((prev) => ({ ...prev, phone: value }));
    clearFieldError("phone");
  };

  const openGuestEditor = (guestNumber: number) => {
    const detail = guestSlots[guestNumber - 1]?.data;
    setActiveGuestNumber(guestNumber);
    setGuestForm(detail ?? EMPTY_GUEST_FORM);
    setGuestFormErrors({});
    setSelectedSavedGuestId("");
    setSavedGuestOpen(false);
  };

  const closeGuestEditor = () => {
    setGuestFormErrors({});
    setSavedGuestOpen(false);
    setActiveGuestNumber(null);
  };

  const handleSaveGuest = async () => {
    if (!activeGuestNumber) return;

    const parsed = guestFormSchema.safeParse(guestForm);
    if (!parsed.success) {
      setGuestFormErrors(getGuestFormFieldErrors(parsed.error));
      return;
    }

    setGuestFormErrors({});
    const idx = activeGuestNumber - 1;
    const slot = guestSlots[idx];
    if (!slot) return;

    // Demo mode
    if (!isLiveBooking) {
      setGuestSlots((prev) => {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          data: guestForm,
          bookingGuestId: undefined,
          bookingUnitId: "",
        };
        return updated;
      });
      setActiveGuestNumber(null);
      showToast.success("Saved", "Guest details updated (preview only).");
      return;
    }

    // Live mode - check for valid unit
    const unitId = slot.bookingUnitId || primaryUnitId;
    if (!unitId) {
      showToast.error(
        "Cannot Save Guest Details",
        "No unit is booked for this reservation. Please ensure a unit is assigned before adding guest details."
      );
      return;
    }

    setIsSavingGuest(true);
    try {
      await saveGuestToApi(slot, unitId);
      showToast.success("Saved", "Guest details were saved.");
      await loadGuestsFromApi();
      onGuestsSaved?.();
      setActiveGuestNumber(null);
    } catch (e) {
      console.error("save guest failed", e);
      showToast.error("Save failed", getApiErrorMessage(e));
    } finally {
      setIsSavingGuest(false);
    }
  };

  // Computed values
  const guestTypeLabel = (t: GuestType) => (t === "adult" ? "Adult" : "Child");
  const selectedSavedGuest = savedGuests.find(
    (g) => g.guestContactId === selectedSavedGuestId
  );
  const selectedSavedGuestName = selectedSavedGuest
    ? `${selectedSavedGuest.firstName || ""} ${
        selectedSavedGuest.lastName || ""
      }`.trim()
    : "";
  const activeGuestLabel = activeGuestNumber
    ? `Guest ${activeGuestNumber}`
    : "";
  const activeColumnIndex = activeGuestNumber
    ? (activeGuestNumber - 1) % cardsPerRow
    : 0;
  const activeRowEndIndex = activeGuestNumber
    ? Math.min(
        guestsCount - 1,
        (Math.floor((activeGuestNumber - 1) / cardsPerRow) + 1) * cardsPerRow -
          1
      )
    : -1;
  const pointerLeftPercent = ((activeColumnIndex + 0.5) / cardsPerRow) * 100;

  const trimmedBookingImageUrl = bookingImageUrl?.trim() ?? "";
  const showBookingThumbnail =
    Boolean(trimmedBookingImageUrl) && !bookingImageFailed;

  // useEffect Hooks - Clean and organized
  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    setBookingImageFailed(false);
  }, [bookingImageUrl, isOpen]);

  // Handle modal open/close and data loading
  useEffect(() => {
    if (!isOpen || !mounted) return;

    if (!isLiveBooking) {
      loadDemoGuests();
    } else {
      loadGuestsFromApi();
    }
  }, [isOpen, mounted, isLiveBooking, loadGuestsFromApi]);

  // Handle guest slots adjustment for demo mode
  useEffect(() => {
    adjustGuestSlotsForDemo();
  }, [guestsCount, isOpen, isLiveBooking]);

  // Handle body scroll lock + grid column tracking
  useEffect(() => {
    if (!mounted || !isOpen) return;
    const cleanupBodyLock = setupBodyScrollLock();
    const cleanupGridObserver = setupGridObserver();
    return () => {
      cleanupGridObserver();
      cleanupBodyLock();
    };
  }, [mounted, isOpen]);

  useEffect(() => {
    if (!activeGuestNumber) {
      setGuestTypeOpen(false);
      setSavedGuestOpen(false);
    }
  }, [activeGuestNumber]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        guestTypeComboRef.current &&
        !guestTypeComboRef.current.contains(e.target as Node)
      ) {
        setGuestTypeOpen(false);
      }
      if (
        savedGuestComboRef.current &&
        !savedGuestComboRef.current.contains(e.target as Node)
      ) {
        setSavedGuestOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)");
    const updateViewport = () =>
      setIsGuestTypeMobileViewport(mediaQuery.matches);
    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);
    return () => mediaQuery.removeEventListener("change", updateViewport);
  }, []);

  useEffect(() => {
    const guestTypeWrapper = guestTypeWrapperRef.current;
    const savedGuestWrapper = savedGuestWrapperRef.current;
    if (!guestTypeWrapper && !savedGuestWrapper) return;

    const updateWidths = () => {
      if (guestTypeWrapper) {
        const guestTypeWidth = guestTypeWrapper.getBoundingClientRect().width;
        if (guestTypeWidth > 0) setGuestTypeDropdownWidth(guestTypeWidth);
      }
      if (savedGuestWrapper) {
        const savedGuestWidth = savedGuestWrapper.getBoundingClientRect().width;
        if (savedGuestWidth > 0) setSavedGuestDropdownWidth(savedGuestWidth);
      }
    };

    updateWidths();
    const observer = new ResizeObserver(updateWidths);
    if (guestTypeWrapper) observer.observe(guestTypeWrapper);
    if (savedGuestWrapper) observer.observe(savedGuestWrapper);
    window.addEventListener("resize", updateWidths);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateWidths);
    };
  }, [activeGuestNumber]);

  useEffect(() => {
    if (!activeGuestNumber) return;
    let cancelled = false;

    const loadSavedGuests = async () => {
      setIsLoadingSavedGuests(true);
      try {
        const response = await getGuestContacts(undefined, 1, 100);
        if (cancelled) return;
        setSavedGuests(
          (response.data || []).filter((g) => g.isActive !== false)
        );
      } catch (error) {
        if (!cancelled) {
          setSavedGuests([]);
          console.error("Failed to load saved guests", error);
        }
      } finally {
        if (!cancelled) setIsLoadingSavedGuests(false);
      }
    };

    void loadSavedGuests();
    return () => {
      cancelled = true;
    };
  }, [activeGuestNumber]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div className={styles["guest-modal-overlay"]} onClick={onClose}>
      <div
        className={styles["guest-modal"]}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles["guest-modal-header"]}>
          <h2 className={styles["guest-modal-title"]}>
            Add Guest&apos;s Details
          </h2>
          <button className={styles["guest-modal-close"]} onClick={onClose}>
            <span className="material-symbols-outlined text-2xl leading-none">
              close
            </span>
          </button>
        </div>

        <div className={styles["guest-modal-booking-info"]}>
          {showBookingThumbnail ? (
            <div className={styles["guest-modal-booking-thumb"]}>
              <Image
                src={trimmedBookingImageUrl}
                alt=""
                fill
                sizes="28px"
                className={styles["guest-modal-booking-thumb-img"]}
                onError={() => setBookingImageFailed(true)}
              />
            </div>
          ) : (
            <Home className={styles["house-icon"]} aria-hidden />
          )}
          <div>
            <p className={styles["guest-modal-booking-title"]}>
              {bookingTitle}
            </p>
            <div className={styles["guest-modal-booking-subtitle"]}>
              <Users className={styles["people-icon"]} aria-hidden />
              <span>Booked for {guestsCount} Guests</span>
            </div>
          </div>
        </div>

        {loadError && (
          <p className="px-4 py-2 text-sm text-red-600" role="alert">
            {loadError}
          </p>
        )}

        {isLoadingGuests && (
          <p className="px-4 py-3 text-sm text-neutral-600">Loading guests…</p>
        )}

        <div id="guest-modal-grid" className={styles["guest-modal-grid"]}>
          {Array.from({ length: guestsCount }).map((_, index) => {
            const guestNumber = index + 1;
            const detail = guestSlots[index]?.data ?? null;
            const isFilled = Boolean(detail);
            const fullName = detail
              ? `${detail.firstName} ${detail.lastName}`.trim()
              : "";
            const phoneDisplay = formatGuestPhoneDisplay(detail);

            return (
              <Fragment key={`card-${guestNumber}`}>
                <div
                  className={`${styles["guest-card"]} ${
                    activeGuestNumber === guestNumber
                      ? styles["guest-card-active"]
                      : ""
                  } ${!isFilled ? styles["guest-card-empty"] : ""}`}
                >
                  <h3 className={styles["guest-card-title"]}>
                    Guest {guestNumber}
                  </h3>
                  {isFilled && (
                    <>
                      <p className={styles["guest-card-field"]}>{fullName}</p>
                      <p className={styles["guest-card-field"]}>
                        {detail ? guestTypeLabel(detail.guestType) : ""}
                      </p>
                      {phoneDisplay && (
                        <p className={styles["guest-card-field"]}>
                          {phoneDisplay}
                        </p>
                      )}
                      <p className={styles["guest-card-field"]}>
                        {detail?.email}
                      </p>
                    </>
                  )}
                  <button
                    type="button"
                    onClick={() => openGuestEditor(guestNumber)}
                    className={
                      isFilled
                        ? styles["edit-details-button"]
                        : styles["add-details-button"]
                    }
                    disabled={isLoadingGuests}
                  >
                    {isFilled ? "EDIT DETAILS" : "ADD DETAILS"}
                    {isFilled ? (
                      <Pencil className={styles["edit-icon"]} aria-hidden />
                    ) : (
                      <CirclePlus className={styles["add-icon"]} aria-hidden />
                    )}
                  </button>
                </div>

                {activeGuestNumber && index === activeRowEndIndex && (
                  <div className={styles["guest-editor-absolute"]}>
                    <div className={styles["guest-editor-wrap"]}>
                      <div
                        className={styles["guest-editor-pointer"]}
                        style={{
                          left: `${pointerLeftPercent}%`,
                        }}
                      />
                      <div className={styles["guest-editor"]}>
                        <button
                          type="button"
                          onClick={closeGuestEditor}
                          className={styles["guest-editor-close"]}
                          aria-label="Close guest editor"
                        >
                          <X
                            className={styles["guest-editor-close-icon"]}
                            aria-hidden
                          />
                        </button>

                        <div className={styles["guest-editor-grid"]}>
                          <div className={styles["guest-editor-field"]}>
                            <label className={styles["guest-editor-label"]}>
                              Select Guest
                            </label>
                            <div className="flex flex-col gap-2">
                              <div
                                ref={savedGuestWrapperRef}
                                className={styles["guest-editor-type-combo"]}
                              >
                                <div
                                  className={
                                    styles["guest-editor-type-combo-inner"]
                                  }
                                  ref={savedGuestComboRef}
                                >
                                  <button
                                    id="guest-editor-saved-guest"
                                    type="button"
                                    onClick={() =>
                                      setSavedGuestOpen((prev) => !prev)
                                    }
                                    aria-haspopup="listbox"
                                    aria-expanded={savedGuestOpen}
                                    className={cn(
                                      styles["guest-editor-input"],
                                      styles["guest-editor-type-trigger"]
                                    )}
                                    disabled={isLoadingSavedGuests}
                                  >
                                    <span
                                      className={
                                        styles[
                                          "guest-editor-type-trigger-label"
                                        ]
                                      }
                                    >
                                      {isLoadingSavedGuests
                                        ? "Loading saved guests..."
                                        : selectedSavedGuestName ||
                                          "Select from saved guests"}
                                    </span>
                                    <span
                                      className="pointer-events-none absolute right-[10px] top-1/2 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-black transition-transform duration-200"
                                      style={{
                                        transform: savedGuestOpen
                                          ? "translateY(-50%) rotate(180deg)"
                                          : "translateY(-50%)",
                                      }}
                                      aria-hidden
                                    />
                                  </button>

                                  {savedGuestOpen &&
                                    (isGuestTypeMobileViewport ? (
                                      <div
                                        className="fixed inset-0 z-70 flex items-center justify-center bg-black/60 p-4"
                                        onClick={() => setSavedGuestOpen(false)}
                                      >
                                        <div
                                          className="max-h-[min(448px,70vh)] overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-[0_8px_24px_rgba(0,0,0,0.10)] [scrollbar-color:#c2c2c2_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#c2c2c2] [&::-webkit-scrollbar-thumb:hover]:bg-[#a9a9a9]"
                                          style={{
                                            width: `${savedGuestDropdownWidth}px`,
                                            maxWidth: "calc(100vw - 32px)",
                                          }}
                                          role="listbox"
                                          onClick={(event) =>
                                            event.stopPropagation()
                                          }
                                        >
                                          {savedGuests.length === 0 ? (
                                            <div className="px-5 py-4 text-sm text-[#666]">
                                              No saved guests found
                                            </div>
                                          ) : (
                                            savedGuests.map((guest) => {
                                              const guestName =
                                                `${guest.firstName || ""} ${guest.lastName || ""}`.trim();
                                              const isSelected =
                                                selectedSavedGuestId ===
                                                guest.guestContactId;
                                              return (
                                                <button
                                                  key={guest.guestContactId}
                                                  type="button"
                                                  onClick={() => {
                                                    setSelectedSavedGuestId(
                                                      guest.guestContactId
                                                    );
                                                    const { phoneCode, phone } =
                                                      splitE164ForForm(
                                                        guest.mobile
                                                      );
                                                    setGuestForm((prev) => ({
                                                      ...prev,
                                                      firstName:
                                                        guest.firstName || "",
                                                      lastName:
                                                        guest.lastName || "",
                                                      guestType: "adult",
                                                      phoneCode,
                                                      phone,
                                                      email: guest.email || "",
                                                    }));
                                                    setGuestFormErrors({});
                                                    setSavedGuestOpen(false);
                                                  }}
                                                  className="flex h-16 w-full items-center justify-between px-5 text-left"
                                                  role="option"
                                                  aria-selected={isSelected}
                                                >
                                                  <span className="truncate text-base font-normal leading-6 text-black">
                                                    {guestName}
                                                  </span>
                                                  <span className="relative h-5 w-5 shrink-0 rounded-full border border-black">
                                                    {isSelected && (
                                                      <span className="absolute inset-0 rounded-full border-4 border-[#F5A039]" />
                                                    )}
                                                  </span>
                                                </button>
                                              );
                                            })
                                          )}
                                        </div>
                                      </div>
                                    ) : (
                                      <div
                                        className="absolute top-[calc(100%+4px)] left-0 z-50 w-full max-h-[220px] overflow-y-auto rounded-md border border-gray-200 bg-white py-1 shadow-[0_8px_24px_rgba(0,0,0,0.10)] [scrollbar-color:#c2c2c2_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#c2c2c2] [&::-webkit-scrollbar-thumb:hover]:bg-[#a9a9a9]"
                                        style={{
                                          width: `${savedGuestDropdownWidth}px`,
                                        }}
                                        role="listbox"
                                      >
                                        {savedGuests.length === 0 ? (
                                          <div className="px-3 py-2 text-sm text-[#666]">
                                            No saved guests found
                                          </div>
                                        ) : (
                                          savedGuests.map((guest) => {
                                            const guestName =
                                              `${guest.firstName || ""} ${guest.lastName || ""}`.trim();
                                            const isSelected =
                                              selectedSavedGuestId ===
                                              guest.guestContactId;
                                            return (
                                              <button
                                                key={guest.guestContactId}
                                                type="button"
                                                onClick={() => {
                                                  setSelectedSavedGuestId(
                                                    guest.guestContactId
                                                  );
                                                  const { phoneCode, phone } =
                                                    splitE164ForForm(
                                                      guest.mobile
                                                    );
                                                  setGuestForm((prev) => ({
                                                    ...prev,
                                                    firstName:
                                                      guest.firstName || "",
                                                    lastName:
                                                      guest.lastName || "",
                                                    guestType: "adult",
                                                    phoneCode,
                                                    phone,
                                                    email: guest.email || "",
                                                  }));
                                                  setGuestFormErrors({});
                                                  setSavedGuestOpen(false);
                                                }}
                                                className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm transition-colors duration-150 ${
                                                  isSelected
                                                    ? "bg-linear-to-r from-[#fff7f1] to-[#f6e6d0] font-semibold text-orange-600"
                                                    : "text-[#3A3A3A] hover:bg-[#fef7f0]"
                                                }`}
                                                role="option"
                                                aria-selected={isSelected}
                                              >
                                                <span className="whitespace-nowrap text-sm">
                                                  {guestName}
                                                </span>
                                              </button>
                                            );
                                          })
                                        )}
                                      </div>
                                    ))}
                                </div>
                              </div>
                              {selectedSavedGuestId && (
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedSavedGuestId("");
                                    setGuestForm(EMPTY_GUEST_FORM);
                                    setGuestFormErrors({});
                                    setSavedGuestOpen(false);
                                  }}
                                  className="h-11 self-start rounded-md border border-[#d8d8d8] px-3 text-sm font-medium text-[#4a4a4a] hover:bg-[#f8f8f8]"
                                >
                                  Remove Selected Guest
                                </button>
                              )}
                            </div>
                          </div>
                          <div
                            className={styles["guest-editor-field"]}
                            aria-hidden
                          />

                          <div
                            className={`${styles["guest-editor-field"]} ${styles["guest-editor-field-first-name"]}`}
                          >
                            <label className={styles["guest-editor-label"]}>
                              First Name <span>*</span>
                            </label>
                            <input
                              value={guestForm.firstName}
                              onChange={handleGuestFirstNameChange}
                              onBlur={() => handleGuestFieldBlur("firstName")}
                              onKeyDown={handleGuestNameKeyDown("firstName")}
                              onPaste={handleGuestNamePaste("firstName")}
                              maxLength={LIMITS.NAME_MAX}
                              autoComplete="given-name"
                              className={cn(
                                styles["guest-editor-input"],
                                guestFormErrors.firstName &&
                                  styles["guest-editor-input--error"]
                              )}
                              placeholder="Enter First Name"
                              aria-invalid={Boolean(guestFormErrors.firstName)}
                            />
                            {guestFormErrors.firstName && (
                              <p
                                className={styles["guest-editor-error"]}
                                role="alert"
                              >
                                {guestFormErrors.firstName}
                              </p>
                            )}
                          </div>

                          <div className={styles["guest-editor-field"]}>
                            <label className={styles["guest-editor-label"]}>
                              Last Name <span>*</span>
                            </label>
                            <input
                              value={guestForm.lastName}
                              onChange={handleGuestLastNameChange}
                              onBlur={() => handleGuestFieldBlur("lastName")}
                              onKeyDown={handleGuestNameKeyDown("lastName")}
                              onPaste={handleGuestNamePaste("lastName")}
                              maxLength={LIMITS.NAME_MAX}
                              autoComplete="family-name"
                              className={cn(
                                styles["guest-editor-input"],
                                guestFormErrors.lastName &&
                                  styles["guest-editor-input--error"]
                              )}
                              placeholder="Enter Last Name"
                              aria-invalid={Boolean(guestFormErrors.lastName)}
                            />
                            {guestFormErrors.lastName && (
                              <p
                                className={styles["guest-editor-error"]}
                                role="alert"
                              >
                                {guestFormErrors.lastName}
                              </p>
                            )}
                          </div>

                          <div className={styles["guest-editor-field"]}>
                            <label
                              className={styles["guest-editor-label"]}
                              htmlFor="guest-editor-guest-type"
                            >
                              Guest type <span>*</span>
                            </label>
                            <div
                              ref={guestTypeWrapperRef}
                              className={styles["guest-editor-type-combo"]}
                            >
                              <div
                                className={
                                  styles["guest-editor-type-combo-inner"]
                                }
                                ref={guestTypeComboRef}
                              >
                                <button
                                  id="guest-editor-guest-type"
                                  type="button"
                                  onClick={() =>
                                    setGuestTypeOpen((prev) => !prev)
                                  }
                                  aria-haspopup="listbox"
                                  aria-expanded={guestTypeOpen}
                                  className={cn(
                                    styles["guest-editor-input"],
                                    styles["guest-editor-type-trigger"],
                                    guestFormErrors.guestType &&
                                      styles["guest-editor-input--error"]
                                  )}
                                >
                                  <span
                                    className={
                                      styles["guest-editor-type-trigger-label"]
                                    }
                                  >
                                    {guestTypeLabel(guestForm.guestType)}
                                  </span>
                                  <span
                                    className="pointer-events-none absolute right-[10px] top-1/2 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-black transition-transform duration-200"
                                    style={{
                                      transform: guestTypeOpen
                                        ? "translateY(-50%) rotate(180deg)"
                                        : "translateY(-50%)",
                                    }}
                                    aria-hidden
                                  />
                                </button>

                                {guestTypeOpen &&
                                  (isGuestTypeMobileViewport ? (
                                    <div
                                      className="fixed inset-0 z-70 flex items-center justify-center bg-black/60 p-4"
                                      onClick={() => setGuestTypeOpen(false)}
                                      onWheel={(event) =>
                                        event.stopPropagation()
                                      }
                                      onTouchStart={(event) =>
                                        event.stopPropagation()
                                      }
                                      onTouchMove={(event) =>
                                        event.stopPropagation()
                                      }
                                      onTouchEnd={(event) =>
                                        event.stopPropagation()
                                      }
                                    >
                                      <div
                                        className="max-h-[min(448px,70vh)] overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-[0_8px_24px_rgba(0,0,0,0.10)] [scrollbar-color:#c2c2c2_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#c2c2c2] [&::-webkit-scrollbar-thumb:hover]:bg-[#a9a9a9]"
                                        style={{
                                          width: `${guestTypeDropdownWidth}px`,
                                          maxWidth: "calc(100vw - 32px)",
                                        }}
                                        role="listbox"
                                        onClick={(event) =>
                                          event.stopPropagation()
                                        }
                                        onWheel={(event) =>
                                          event.stopPropagation()
                                        }
                                        onTouchStart={(event) =>
                                          event.stopPropagation()
                                        }
                                        onTouchMove={(event) =>
                                          event.stopPropagation()
                                        }
                                        onTouchEnd={(event) =>
                                          event.stopPropagation()
                                        }
                                      >
                                        {GUEST_TYPE_OPTIONS.map((opt) => {
                                          const isSelected =
                                            guestForm.guestType === opt.value;
                                          return (
                                            <button
                                              key={opt.value}
                                              type="button"
                                              onClick={() => {
                                                setGuestForm((prev) => ({
                                                  ...prev,
                                                  guestType: opt.value,
                                                }));
                                                setGuestFormErrors((prev) => ({
                                                  ...prev,
                                                  guestType: undefined,
                                                }));
                                                setGuestTypeOpen(false);
                                              }}
                                              className="flex h-16 w-full items-center justify-between px-5 text-left"
                                              role="option"
                                              aria-selected={isSelected}
                                            >
                                              <span className="truncate text-base font-normal leading-6 text-black">
                                                {opt.label}
                                              </span>
                                              <span className="relative h-5 w-5 shrink-0 rounded-full border border-black">
                                                {isSelected && (
                                                  <span className="absolute inset-0 rounded-full border-4 border-[#F5A039]" />
                                                )}
                                              </span>
                                            </button>
                                          );
                                        })}
                                      </div>
                                    </div>
                                  ) : (
                                    <div
                                      className="absolute top-[calc(100%+4px)] left-0 z-50 w-full max-h-[220px] overflow-y-auto rounded-md border border-gray-200 bg-white py-1 shadow-[0_8px_24px_rgba(0,0,0,0.10)] [scrollbar-color:#c2c2c2_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#c2c2c2] [&::-webkit-scrollbar-thumb:hover]:bg-[#a9a9a9]"
                                      style={{
                                        width: `${guestTypeDropdownWidth}px`,
                                      }}
                                      role="listbox"
                                    >
                                      {GUEST_TYPE_OPTIONS.map((opt) => {
                                        const isSelected =
                                          guestForm.guestType === opt.value;
                                        return (
                                          <button
                                            key={opt.value}
                                            type="button"
                                            onClick={() => {
                                              setGuestForm((prev) => ({
                                                ...prev,
                                                guestType: opt.value,
                                              }));
                                              setGuestFormErrors((prev) => ({
                                                ...prev,
                                                guestType: undefined,
                                              }));
                                              setGuestTypeOpen(false);
                                            }}
                                            className={`flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm transition-colors duration-150 ${
                                              isSelected
                                                ? "bg-linear-to-r from-[#fff7f1] to-[#f6e6d0] font-semibold text-orange-600"
                                                : "text-[#3A3A3A] hover:bg-[#fef7f0]"
                                            }`}
                                            role="option"
                                            aria-selected={isSelected}
                                          >
                                            <span className="whitespace-nowrap text-sm">
                                              {opt.label}
                                            </span>
                                          </button>
                                        );
                                      })}
                                    </div>
                                  ))}
                              </div>
                            </div>
                            {guestFormErrors.guestType && (
                              <p
                                className={styles["guest-editor-error"]}
                                role="alert"
                              >
                                {guestFormErrors.guestType}
                              </p>
                            )}
                          </div>

                          <div className={styles["guest-editor-field"]}>
                            <PhoneInput
                              label="Phone No."
                              error={guestFormErrors.phone}
                              countryCode={guestForm.phoneCode}
                              onCountryCodeChange={(value) => {
                                setGuestForm((prev) => ({
                                  ...prev,
                                  phoneCode: value,
                                }));
                                setGuestFormErrors((prev) => ({
                                  ...prev,
                                  phoneCode: undefined,
                                  phone: undefined,
                                }));
                              }}
                              value={guestForm.phone}
                              onChange={handleGuestPhoneChange}
                              onBlur={() => handleGuestFieldBlur("phone")}
                              maxLength={COMMON_LIMITS.PHONE_MAX}
                              inputMode="numeric"
                              placeholder="512-670-3352"
                              formGroupClassName={
                                styles["guest-editor-phone-group"]
                              }
                              labelClassName={styles["guest-editor-label"]}
                              inputWrapperClassName={cn(
                                styles["guest-editor-phone-wrapper"],
                                guestFormErrors.phone &&
                                  styles["guest-editor-phone-wrapper--error"]
                              )}
                              countrySelectClassName={
                                styles["guest-editor-phone-select"]
                              }
                              inputClassName={
                                styles["guest-editor-phone-input"]
                              }
                              countryTextClassName="text-sm md:text-[10px]"
                            />
                          </div>

                          <div className={styles["guest-editor-field"]}>
                            <label className={styles["guest-editor-label"]}>
                              Email Address
                            </label>
                            <input
                              type="email"
                              autoComplete="email"
                              value={guestForm.email}
                              onChange={handleGuestEmailChange}
                              onBlur={() => handleGuestFieldBlur("email")}
                              onKeyDown={handleGuestEmailKeyDown}
                              maxLength={LIMITS.EMAIL_MAX}
                              className={cn(
                                styles["guest-editor-input"],
                                guestFormErrors.email &&
                                  styles["guest-editor-input--error"]
                              )}
                              placeholder="dcap@gmail.com"
                              aria-invalid={Boolean(guestFormErrors.email)}
                            />
                            {guestFormErrors.email && (
                              <p
                                className={styles["guest-editor-error"]}
                                role="alert"
                              >
                                {guestFormErrors.email}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className={styles["guest-editor-actions"]}>
                          <button
                            type="button"
                            onClick={() => void handleSaveGuest()}
                            className={styles["guest-editor-save"]}
                            disabled={isSavingGuest || isLoadingGuests}
                          >
                            <span className={styles["guest-editor-save-label"]}>
                              {isSavingGuest
                                ? "Saving…"
                                : `Save ${activeGuestLabel} Details`}
                            </span>
                            <span className={styles["guest-editor-save-icon"]}>
                              +
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </Fragment>
            );
          })}
        </div>

        {!activeGuestNumber && (
          <div className={styles["guest-modal-footer"]}>
            <CTAButtonV2
              text="Close"
              variant="orange"
              iconSrc="/images/svg/arrow-forward.svg"
              className="max-w-full w-full md:w-xs !text-base"
              iconWrapperClassName="!h-[22px] !min-h-[22px] !min-w-[22px] !w-[22px]"
              iconClassName="!h-[10px] !w-[10px] object-contain"
              onClick={onClose}
            />
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
