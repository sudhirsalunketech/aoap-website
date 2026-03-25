"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import PhoneInput from "@/components/common/form-fields/PhoneInput";
import {
  addBookingUnitGuests,
  formatPhoneForBookingGuestApi,
  getBookingUnitGuests,
  unwrapBookingUnitGuestsResponse,
  updateBookingUnitGuest,
  type BookingUnitGuestRecord,
} from "@/lib/api/bookingUnitGuests";
import { LIMITS } from "@/app/[locale]/group-booking/proposalSchema";
import { showToast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import {
  getGuestFormFieldError,
  getGuestFormFieldErrors,
  guestFormSchema,
  GUEST_NAME_NO_SPECIAL_CHARS_MESSAGE,
  GUEST_PHONE_NATIONAL_MAX,
  type GuestFormFieldErrors,
} from "@/schemas/guestDetailsForm";
import Image from "next/image";
import {
  ChangeEvent,
  ClipboardEvent,
  KeyboardEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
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
  const m = t.match(/^\+(\d{1,3})([\d\s\-().]+)$/);
  if (m) {
    return { phoneCode: `+${m[1]}`, phone: m[2].replace(/\D/g, "") };
  }
  return { phoneCode: "+1", phone: t.replace(/\D/g, "") };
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
  const [editorPosition, setEditorPosition] = useState({ top: 0 });
  const [guestTypeOpen, setGuestTypeOpen] = useState(false);
  const [isGuestTypeMobileViewport, setIsGuestTypeMobileViewport] =
    useState(false);
  const [guestTypeDropdownWidth, setGuestTypeDropdownWidth] = useState(400);

  // Refs
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const gridRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);
  const guestTypeComboRef = useRef<HTMLDivElement>(null);
  const guestTypeWrapperRef = useRef<HTMLDivElement>(null);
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

  const updateEditorPosition = () => {
    if (
      activeGuestNumber &&
      cardRefs.current[activeGuestNumber - 1] &&
      gridRef.current
    ) {
      const cardElement = cardRefs.current[activeGuestNumber - 1];
      const gridElement = gridRef.current;
      const cardRect = cardElement?.getBoundingClientRect();
      const gridRect = gridElement?.getBoundingClientRect();

      if (cardRect && gridRect) {
        setEditorPosition({
          top: cardRect.bottom - gridRect.top,
        });
      }
    }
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
        setGuestSlots(buildEmptySlots(guestsCount, ""));
        setLoadError(
          "No units found for this booking. Please ensure a unit is assigned before adding guest details."
        );
        return;
      }

      const firstUnitId = String(data.units[0].bookingUnitId ?? "");
      setPrimaryUnitId(firstUnitId);

      const flattened: {
        record: BookingUnitGuestRecord;
        unitId: string;
      }[] = [];
      for (const u of data.units) {
        const unitId = String(u.bookingUnitId ?? "");
        for (const g of u.guests || []) {
          if (g.isActive === false) continue;
          flattened.push({ record: g, unitId });
        }
      }

      const slots: GuestSlotState[] = Array.from(
        { length: guestsCount },
        (_, i) => {
          const fg = flattened[i];
          if (!fg) {
            return { data: null, bookingUnitId: firstUnitId };
          }
          return {
            data: recordToForm(fg.record),
            bookingGuestId: String(fg.record.bookingGuestId),
            bookingUnitId: fg.unitId || firstUnitId,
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
  }, [bookingCode, bookingId, guestsCount, isLiveBooking]);

  const saveGuestToApi = async (slot: GuestSlotState, unitId: string) => {
    const nationalDigits = guestForm.phone.replace(/\D/g, "");
    const phoneApi =
      nationalDigits.length > 0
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
      .slice(0, GUEST_PHONE_NATIONAL_MAX);
    setGuestForm((prev) => ({ ...prev, phone: value }));
    clearFieldError("phone");
  };

  const openGuestEditor = (guestNumber: number) => {
    const detail = guestSlots[guestNumber - 1]?.data;
    setActiveGuestNumber(guestNumber);
    setGuestForm(detail ?? EMPTY_GUEST_FORM);
    setGuestFormErrors({});
  };

  const closeGuestEditor = () => {
    setGuestFormErrors({});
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
  const activeGuestLabel = activeGuestNumber
    ? `Guest ${activeGuestNumber}`
    : "";
  const activeColumnIndex = activeGuestNumber
    ? (activeGuestNumber - 1) % cardsPerRow
    : 0;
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

  // Handle body scroll lock
  useEffect(() => {
    if (!mounted || !isOpen) return;
    const cleanup = setupBodyScrollLock();
    return cleanup;
  }, [mounted, isOpen]);

  // Handle grid column tracking
  useEffect(() => {
    if (!mounted || !isOpen) return;
    const cleanup = setupGridObserver();
    return cleanup;
  }, [mounted, isOpen]);

  // Handle editor position updates
  useEffect(() => {
    updateEditorPosition();
  }, [activeGuestNumber]);

  // Handle editor height updates
  useEffect(() => {
    if (editorRef.current) {
      editorRef.current.offsetHeight; // Trigger height calculation
    }
  }, [guestForm, activeGuestNumber]);

  useEffect(() => {
    if (!activeGuestNumber) setGuestTypeOpen(false);
  }, [activeGuestNumber]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        guestTypeComboRef.current &&
        !guestTypeComboRef.current.contains(e.target as Node)
      ) {
        setGuestTypeOpen(false);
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
    const wrapper = guestTypeWrapperRef.current;
    if (!wrapper) return;
    const updateWidth = () => {
      const w = wrapper.getBoundingClientRect().width;
      if (w > 0) setGuestTypeDropdownWidth(w);
    };
    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(wrapper);
    window.addEventListener("resize", updateWidth);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateWidth);
    };
  }, [activeGuestNumber]);

  if (!isOpen || !mounted) return null;

  return createPortal(
    <div className={styles["guest-modal-overlay"]} onClick={onClose}>
      <div
        className={`${styles["guest-modal"]}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={styles["guest-modal-header"]}>
          <h2 className={styles["guest-modal-title"]}>
            Add Guest&apos;s Details
          </h2>
          <button className={styles["guest-modal-close"]} onClick={onClose}>
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              className={styles["close-icon"]}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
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
            <svg
              className={styles["house-icon"]}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
              />
            </svg>
          )}
          <div>
            <p className={styles["guest-modal-booking-title"]}>
              {bookingTitle}
            </p>
            <div className={styles["guest-modal-booking-subtitle"]}>
              <svg
                className={styles["people-icon"]}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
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

        <div
          id="guest-modal-grid"
          ref={gridRef}
          className={styles["guest-modal-grid"]}
        >
          {Array.from({ length: guestsCount }).map((_, index) => {
            const guestNumber = index + 1;
            const detail = guestSlots[index]?.data ?? null;
            const isFilled = Boolean(detail);
            const fullName = detail
              ? `${detail.firstName} ${detail.lastName}`.trim()
              : "";

            return (
              <div
                key={`card-${guestNumber}`}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={`${styles["guest-card"]} ${
                  activeGuestNumber === guestNumber
                    ? styles["guest-card-active"]
                    : ""
                }`}
              >
                <h3 className={styles["guest-card-title"]}>
                  Guest {guestNumber}
                </h3>
                <p className={styles["guest-card-field"]}>
                  <strong>Name:</strong> {isFilled ? fullName : ""}
                </p>
                <p className={styles["guest-card-field"]}>
                  <strong>Type:</strong>{" "}
                  {isFilled && detail ? guestTypeLabel(detail.guestType) : ""}
                </p>
                <p className={styles["guest-card-field"]}>
                  <strong>Phone:</strong>{" "}
                  {isFilled ? `${detail?.phoneCode} ${detail?.phone}` : ""}
                </p>
                <p className={styles["guest-card-field"]}>
                  <strong>Email:</strong> {isFilled ? detail?.email : ""}
                </p>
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
                  <svg
                    className={
                      isFilled ? styles["edit-icon"] : styles["add-icon"]
                    }
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    {isFilled ? (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    ) : (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 4v16m8-8H4"
                      />
                    )}
                  </svg>
                </button>
              </div>
            );
          })}

          {activeGuestNumber && (
            <div
              ref={editorRef}
              className={styles["guest-editor-absolute"]}
              style={{
                position: "absolute",
                top: `${editorPosition.top}px`,
                left: "0",
                right: "0",
                zIndex: 10,
              }}
            >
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
                    <svg
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      className={styles["guest-editor-close-icon"]}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>

                  <div className={styles["guest-editor-mobile-actions"]}>
                    <button
                      type="button"
                      className={`${styles["guest-editor-mobile-action-button"]} ${styles["guest-editor-mobile-action-button-active"]}`}
                    >
                      Add New Guest
                    </button>
                    <button
                      type="button"
                      className={styles["guest-editor-mobile-action-button"]}
                    >
                      Open Saved Guest List
                    </button>
                  </div>

                  <div className={styles["guest-editor-grid"]}>
                    <div className={styles["guest-editor-field"]}>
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
                          className={styles["guest-editor-type-combo-inner"]}
                          ref={guestTypeComboRef}
                        >
                          <button
                            id="guest-editor-guest-type"
                            type="button"
                            onClick={() => setGuestTypeOpen((prev) => !prev)}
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
                                onWheel={(event) => event.stopPropagation()}
                                onTouchStart={(event) =>
                                  event.stopPropagation()
                                }
                                onTouchMove={(event) => event.stopPropagation()}
                                onTouchEnd={(event) => event.stopPropagation()}
                              >
                                <div
                                  className="max-h-[min(448px,70vh)] overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-[0_8px_24px_rgba(0,0,0,0.10)] [scrollbar-color:#c2c2c2_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#c2c2c2] [&::-webkit-scrollbar-thumb:hover]:bg-[#a9a9a9]"
                                  style={{
                                    width: `${guestTypeDropdownWidth}px`,
                                    maxWidth: "calc(100vw - 32px)",
                                  }}
                                  role="listbox"
                                  onClick={(event) => event.stopPropagation()}
                                  onWheel={(event) => event.stopPropagation()}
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
                        maxLength={GUEST_PHONE_NATIONAL_MAX}
                        inputMode="numeric"
                        placeholder="512-670-3352"
                        formGroupClassName={styles["guest-editor-phone-group"]}
                        labelClassName={styles["guest-editor-label"]}
                        inputWrapperClassName={cn(
                          styles["guest-editor-phone-wrapper"],
                          guestFormErrors.phone &&
                            styles["guest-editor-phone-wrapper--error"]
                        )}
                        countrySelectClassName={
                          styles["guest-editor-phone-select"]
                        }
                        dividerClassName={styles["guest-editor-phone-divider"]}
                        inputClassName={styles["guest-editor-phone-input"]}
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
        </div>

        {!activeGuestNumber && (
          <div className={styles["guest-modal-footer"]}>
            <CTAButtonV2
              text="Close"
              variant="orange"
              iconSrc="/images/svg/arrow-forward.svg"
              className="max-w-full w-full md:w-auto"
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
