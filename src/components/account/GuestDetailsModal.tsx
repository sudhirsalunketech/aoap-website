"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import PhoneInput from "@/components/common/form-fields/PhoneInput";
import {
  addBookingUnitGuests,
  formatPhoneForBookingGuestApi,
  getBookingUnitGuests,
  type BookingUnitGuestRecord,
  unwrapBookingUnitGuestsResponse,
  updateBookingUnitGuest,
} from "@/lib/api/bookingUnitGuests";
import { showToast } from "@/lib/toast";
import { cn } from "@/lib/utils";
import {
  getGuestFormFieldErrors,
  guestFormSchema,
  type GuestFormFieldErrors,
} from "@/schemas/guestDetailsForm";
import { ChangeEvent, Fragment, useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./styles/GuestDetailsModal.module.scss";

type GuestType = "adult" | "child";

interface GuestDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingTitle: string;
  guestsCount: number;
  /** Required for live API load/save (e.g. from booking details). */
  bookingCode?: string;
  /** Fallback query param if backend accepts bookingId without code. */
  bookingId?: number;
  /** Called after a guest is saved via API so the parent can refetch booking. */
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
  /** Target unit for POST; from GET or primary unit. */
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
  bookingCode,
  bookingId,
  onGuestsSaved,
}: GuestDetailsModalProps) {
  const [mounted, setMounted] = useState(false);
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

  const isLiveBooking = Boolean(bookingCode?.trim()) || bookingId != null;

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
        setLoadError("No units found for this booking.");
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

  useEffect(() => {
    setMounted(true);
    return () => setMounted(false);
  }, []);

  useEffect(() => {
    if (!isOpen || !mounted) return;

    if (!isLiveBooking) {
      setLoadError(null);
      setIsLoadingGuests(false);
      setPrimaryUnitId("");
      setGuestSlots(
        Array.from({ length: guestsCount }, (_, i) => ({
          data: DEMO_GUESTS[i] ?? null,
          bookingUnitId: "",
        }))
      );
      return;
    }

    void loadGuestsFromApi();
  }, [isOpen, mounted, isLiveBooking, guestsCount, loadGuestsFromApi]);

  useEffect(() => {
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
  }, [guestsCount, isOpen, isLiveBooking]);

  useEffect(() => {
    if (!mounted || !isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mounted, isOpen]);

  useEffect(() => {
    if (!mounted || !isOpen) return;

    const gridElement = document.getElementById("guest-modal-grid");
    if (!gridElement) return;

    const updateColumns = () => {
      const templateColumns = window
        .getComputedStyle(gridElement)
        .gridTemplateColumns.split(" ")
        .filter(Boolean);
      setCardsPerRow(Math.max(1, templateColumns.length));
    };

    updateColumns();
    const resizeObserver = new ResizeObserver(updateColumns);
    resizeObserver.observe(gridElement);
    window.addEventListener("resize", updateColumns);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateColumns);
    };
  }, [mounted, isOpen]);

  if (!isOpen || !mounted) return null;

  const handleGuestFieldChange =
    (field: keyof GuestFormData) => (event: ChangeEvent<HTMLInputElement>) => {
      const { value } = event.target;
      setGuestForm((prev) => ({
        ...prev,
        [field]: value,
      }));
      setGuestFormErrors((prev) =>
        prev[field] ? { ...prev, [field]: undefined } : prev
      );
    };

  const guestTypeLabel = (t: GuestType) => (t === "adult" ? "Adult" : "Child");

  const activeGuestLabel = activeGuestNumber
    ? `Guest ${activeGuestNumber}`
    : "";
  const insertEditorAfterIndex = activeGuestNumber
    ? Math.min(
        guestsCount - 1,
        Math.ceil(activeGuestNumber / cardsPerRow) * cardsPerRow - 1
      )
    : -1;
  const activeColumnIndex = activeGuestNumber
    ? (activeGuestNumber - 1) % cardsPerRow
    : 0;
  const pointerLeftPercent = ((activeColumnIndex + 0.5) / cardsPerRow) * 100;

  const openGuestEditor = (guestNumber: number) => {
    const detail = guestSlots[guestNumber - 1]?.data;
    setActiveGuestNumber(guestNumber);
    setGuestForm(detail ?? EMPTY_GUEST_FORM);
    setGuestFormErrors({});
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

    const unitId = slot.bookingUnitId || primaryUnitId;
    if (!unitId) {
      showToast.error(
        "Cannot save",
        "Booking unit is missing. Try closing and reopening the modal."
      );
      return;
    }

    const phoneApi = formatPhoneForBookingGuestApi(
      guestForm.phoneCode,
      guestForm.phone
    );
    const apiType = guestForm.guestType === "adult" ? "ADULT" : "CHILD";

    setIsSavingGuest(true);
    try {
      if (slot.bookingGuestId) {
        await updateBookingUnitGuest({
          bookingGuestId: slot.bookingGuestId,
          firstName: guestForm.firstName.trim(),
          lastName: guestForm.lastName.trim(),
          email: guestForm.email.trim(),
          phone: phoneApi,
          type: apiType,
        });
      } else {
        await addBookingUnitGuests({
          bookingUnitId: unitId,
          firstName: guestForm.firstName.trim(),
          lastName: guestForm.lastName.trim(),
          email: guestForm.email.trim(),
          phone: phoneApi,
          type: apiType,
        });
      }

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

  const closeGuestEditor = () => {
    setGuestFormErrors({});
    setActiveGuestNumber(null);
  };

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
          <svg
            className={styles["house-icon"]}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
            />
          </svg>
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

        {loadError ? (
          <p className="px-4 py-2 text-sm text-red-600" role="alert">
            {loadError}
          </p>
        ) : null}
        {isLoadingGuests ? (
          <p className="px-4 py-3 text-sm text-neutral-600">Loading guests…</p>
        ) : null}

        <div id="guest-modal-grid" className={styles["guest-modal-grid"]}>
          {Array.from({ length: guestsCount }).map((_, index) => {
            const guestNumber = index + 1;
            const detail = guestSlots[index]?.data ?? null;
            const isFilled = Boolean(detail);
            const fullName = detail
              ? `${detail.firstName} ${detail.lastName}`.trim()
              : "";
            return (
              <Fragment key={guestNumber}>
                <div
                  key={`card-${guestNumber}`}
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

                {activeGuestNumber && index === insertEditorAfterIndex && (
                  <div
                    key={`editor-${guestNumber}`}
                    className={styles["guest-editor-inline"]}
                    style={
                      {
                        "--guest-editor-pointer-left": `${pointerLeftPercent}%`,
                      } as Record<string, string>
                    }
                  >
                    <div className={styles["guest-editor-wrap"]}>
                      <div className={styles["guest-editor-pointer"]} />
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
                            className={
                              styles["guest-editor-mobile-action-button"]
                            }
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
                              onChange={handleGuestFieldChange("firstName")}
                              className={cn(
                                styles["guest-editor-input"],
                                guestFormErrors.firstName &&
                                  styles["guest-editor-input--error"]
                              )}
                              placeholder="Enter First Name"
                              aria-invalid={Boolean(guestFormErrors.firstName)}
                              aria-describedby={
                                guestFormErrors.firstName
                                  ? "guest-editor-firstName-error"
                                  : undefined
                              }
                            />
                            {guestFormErrors.firstName ? (
                              <p
                                id="guest-editor-firstName-error"
                                className={styles["guest-editor-error"]}
                                role="alert"
                              >
                                {guestFormErrors.firstName}
                              </p>
                            ) : null}
                          </div>
                          <div className={styles["guest-editor-field"]}>
                            <label className={styles["guest-editor-label"]}>
                              Last Name <span>*</span>
                            </label>
                            <input
                              value={guestForm.lastName}
                              onChange={handleGuestFieldChange("lastName")}
                              className={cn(
                                styles["guest-editor-input"],
                                guestFormErrors.lastName &&
                                  styles["guest-editor-input--error"]
                              )}
                              placeholder="Enter Last Name"
                              aria-invalid={Boolean(guestFormErrors.lastName)}
                              aria-describedby={
                                guestFormErrors.lastName
                                  ? "guest-editor-lastName-error"
                                  : undefined
                              }
                            />
                            {guestFormErrors.lastName ? (
                              <p
                                id="guest-editor-lastName-error"
                                className={styles["guest-editor-error"]}
                                role="alert"
                              >
                                {guestFormErrors.lastName}
                              </p>
                            ) : null}
                          </div>
                          <div className={styles["guest-editor-field"]}>
                            <label
                              className={styles["guest-editor-label"]}
                              htmlFor="guest-editor-guest-type"
                            >
                              Guest type <span>*</span>
                            </label>
                            <select
                              id="guest-editor-guest-type"
                              value={guestForm.guestType}
                              onChange={(event) => {
                                const value = event.target.value as GuestType;
                                setGuestForm((prev) => ({
                                  ...prev,
                                  guestType: value,
                                }));
                                setGuestFormErrors((prev) => ({
                                  ...prev,
                                  guestType: undefined,
                                }));
                              }}
                              className={cn(
                                styles["guest-editor-input"],
                                guestFormErrors.guestType &&
                                  styles["guest-editor-input--error"]
                              )}
                              aria-invalid={Boolean(guestFormErrors.guestType)}
                              aria-describedby={
                                guestFormErrors.guestType
                                  ? "guest-editor-guestType-error"
                                  : undefined
                              }
                            >
                              <option value="adult">Adult</option>
                              <option value="child">Child</option>
                            </select>
                            {guestFormErrors.guestType ? (
                              <p
                                id="guest-editor-guestType-error"
                                className={styles["guest-editor-error"]}
                                role="alert"
                              >
                                {guestFormErrors.guestType}
                              </p>
                            ) : null}
                          </div>
                          <div className={styles["guest-editor-field"]}>
                            <PhoneInput
                              label="Phone No."
                              required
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
                              onChange={handleGuestFieldChange("phone")}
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
                              dividerClassName={
                                styles["guest-editor-phone-divider"]
                              }
                              inputClassName={
                                styles["guest-editor-phone-input"]
                              }
                            />
                          </div>
                          <div className={styles["guest-editor-field"]}>
                            <label className={styles["guest-editor-label"]}>
                              Email Address <span>*</span>
                            </label>
                            <input
                              type="email"
                              autoComplete="email"
                              value={guestForm.email}
                              onChange={handleGuestFieldChange("email")}
                              className={cn(
                                styles["guest-editor-input"],
                                guestFormErrors.email &&
                                  styles["guest-editor-input--error"]
                              )}
                              placeholder="dcap@gmail.com"
                              aria-invalid={Boolean(guestFormErrors.email)}
                              aria-describedby={
                                guestFormErrors.email
                                  ? "guest-editor-email-error"
                                  : undefined
                              }
                            />
                            {guestFormErrors.email ? (
                              <p
                                id="guest-editor-email-error"
                                className={styles["guest-editor-error"]}
                                role="alert"
                              >
                                {guestFormErrors.email}
                              </p>
                            ) : null}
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
