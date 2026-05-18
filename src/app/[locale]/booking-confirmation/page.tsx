"use client";

export const dynamic = "force-dynamic";

import checkmarkAnimation from "@/assets/lottie/90904-check.json";
import starfallAnimation from "@/assets/lottie/Starfall_Yellow.json";
import Checkbox from "@/components/common/form-fields/Checkbox";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { REQUEST_TAGS_CONFIG } from "@/constants/booking";
import { Link, useRouter } from "@/i18n/navigation";
import { pluralize } from "@/lib/utils";

import {
  downloadInvoice,
  getBookingConfirmationDetails,
  submitBookingRequest,
} from "@/lib/api/bookings";
import type {
  BookingConfirmationDetails,
  BookingDetailsResponse,
  BookingRequestPayload,
  ParsedSpecialRequests,
} from "@/types/booking-details";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import {
  BOOKING_DETAILS_OPEN_GUEST_MODAL_KEY,
  GUEST_ID_KEY,
  POST_STRIPE_BOOKING_ID_KEY,
} from "@/lib/constants";
import { CART_ID, WAIVER_URL } from "@/lib/constants/common";
import { showToast } from "@/lib/toast";
import {
  cn,
  getFromLocalStorage,
  getGuestIdFromToken,
  removeFromLocalStorage,
} from "@/lib/utils";
import { selectIsAuthed } from "@/store/features/authSlice";
import { clearCart } from "@/store/features/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { differenceInCalendarDays, format, parseISO } from "date-fns";
import Lottie from "lottie-react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import styles from "./page.module.scss";

// Helper function to format date for display (e.g., "Sat, Jan 4")
const formatShortDate = (dateString?: string): string => {
  if (!dateString) return "";
  try {
    return format(parseISO(dateString), "EEE, MMM d");
  } catch {
    return dateString;
  }
};

// Helper function to format full date (e.g., "Sat, Jan 4, 2026")
const formatFullDate = (dateString?: string): string => {
  if (!dateString) return "";
  try {
    return format(parseISO(dateString), "EEE, MMM d, yyyy");
  } catch {
    return dateString;
  }
};

/** Unwraps `{ status, data }` or `{ data }` from confirmation-details API */
const parseConfirmationPayload = (payload: unknown): BookingDetailsResponse => {
  if (payload == null || typeof payload !== "object") {
    throw new Error("Invalid booking confirmation response");
  }
  const p = payload as Record<string, unknown>;
  if ("data" in p && p.data != null && typeof p.data === "object") {
    return p.data as BookingDetailsResponse;
  }
  return payload as BookingDetailsResponse;
};

/** e.g. "15:00:00" → "3:00 PM" */
const formatPolicyTime = (time?: string | null): string => {
  if (time == null || time === "") return "";
  const m = /^(\d{1,2}):(\d{2})/.exec(time.trim());
  if (!m) return "";
  let h = parseInt(m[1], 10);
  const min = m[2];
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12;
  if (h === 0) h = 12;
  return `${h}:${min} ${ampm}`;
};

type SummaryLineItem = {
  rowKey: string;
  productName?: string;
  productImage?: string;
  guestsCount: number;
  stayNights: number;
  startDate?: string;
  endDate?: string;
  adultsCount: number;
  childrenCount: number;
  checkInTimeLabel?: string;
  checkOutTimeLabel?: string;
};

/** Tailwind-only buttons — avoids global `.ctaBtn` forcing white text on outline variants. */
const bookingEmptyBtnPrimary =
  "inline-flex w-full min-h-[48px] sm:min-w-[11rem] shrink-0 items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-brand-orange-200 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 sm:text-base";
const bookingEmptyBtnOutline =
  "inline-flex w-full min-h-[48px] sm:min-w-[10rem] shrink-0 items-center justify-center rounded-full border-2 border-brand-orange bg-white px-6 py-3 text-center text-sm font-semibold text-brand-black shadow-sm transition hover:bg-light-orange-100 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 sm:text-base";

const mapConfirmationUnitsToSummary = (
  d: BookingDetailsResponse
): SummaryLineItem[] =>
  (d.units ?? []).map((unit, index) => {
    const start = unit.startDate ?? d.checkInDate;
    const end = unit.endDate ?? d.checkOutDate;
    let stayNights = unit.rateSnapshot?.stayNight ?? 0;
    if (stayNights <= 0 && start && end) {
      try {
        stayNights = Math.max(
          0,
          differenceInCalendarDays(parseISO(end), parseISO(start))
        );
      } catch {
        stayNights = 0;
      }
    }
    const checkInT = formatPolicyTime(unit.policySnapshot?.checkInTime);
    const checkOutT = formatPolicyTime(unit.policySnapshot?.checkOutTime);
    return {
      rowKey: String(unit.bookingUnitId ?? `conf-unit-${index}`),
      productName: unit.product?.name,
      productImage: unit.productImages?.[0]?.url,
      guestsCount: unit.guestsCount ?? d.totalGuests ?? 0,
      stayNights,
      startDate: start,
      endDate: end,
      adultsCount: unit.attribute?.adult ?? unit.guestsCount ?? 0,
      childrenCount: unit.attribute?.child ?? 0,
      checkInTimeLabel: checkInT || undefined,
      checkOutTimeLabel: checkOutT || undefined,
    };
  });

const BookingConfirmationContent = () => {
  const [confirmationDetails, setConfirmationDetails] =
    useState<BookingDetailsResponse | null>(null);
  const [confirmationLoading, setConfirmationLoading] = useState(false);
  const [earlyArrivalReq, setEarlyArrivalRequest] = useState(false);
  const [specialOccassionReq, setSpecialOccassionRequest] = useState(false);
  const [dietaryReq, setDietaryRequest] = useState(false);
  const [bookingRequestMessage, setBookingRequestMessage] = useState("");
  const [iataNumber, setIataNumber] = useState("");
  const [estimatedTimeOfArrival, setEstimatedTimeOfArrival] = useState("");
  const [isSubmittingRequest, setIsSubmittingRequest] =
    useState<boolean>(false);
  const [isSpecialRequestSubmitted, setIsRequestSubmitted] =
    useState<boolean>(false);
  const [submittedRequests, setSubmittedRequests] =
    useState<ParsedSpecialRequests | null>(null);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const isLoggedIn = useAppSelector(selectIsAuthed);
  const searchParams = useSearchParams();

  /** Filled on mount from localStorage (set before redirect to Stripe). */
  const [pendingBookingIdFromCheckout, setPendingBookingIdFromCheckout] =
    useState("");
  /** False until post-Stripe localStorage has been read (avoids flashing “lost” UI). */
  const [storageReady, setStorageReady] = useState(false);
  const [confirmationRequestFailed, setConfirmationRequestFailed] =
    useState(false);
  const unavailableToastShownRef = useRef(false);
  const [isRedirecting, setIsRedirecting] = useState<boolean>(false);

  useEffect(() => {
    const raw = getFromLocalStorage<string>(POST_STRIPE_BOOKING_ID_KEY);
    const s = typeof raw === "string" ? raw.trim() : "";
    if (s) setPendingBookingIdFromCheckout(s);
    setStorageReady(true);

    return () => {
      removeFromLocalStorage(CART_ID);
      removeFromLocalStorage("checkoutSessionToken");
      removeFromLocalStorage("checkoutAmountTotal");
      removeFromLocalStorage(POST_STRIPE_BOOKING_ID_KEY);
      dispatch(clearCart());
    };
  }, [dispatch]);

  const bookingIdFromUrl = useMemo(() => {
    const raw = (searchParams.get("bookingId") || "").replace(/^#/, "").trim();
    return raw;
  }, [searchParams]);

  /** Fetch key: URL query or id stashed before Stripe redirect. */
  const confirmationFetchId = useMemo(() => {
    if (bookingIdFromUrl) return bookingIdFromUrl;
    if (pendingBookingIdFromCheckout) return pendingBookingIdFromCheckout;
    return "";
  }, [bookingIdFromUrl, pendingBookingIdFromCheckout]);

  /** For APIs and deep links: prefer server id, else URL / stash used to fetch. */
  const resolvedBookingId = useMemo(() => {
    if (
      confirmationDetails?.bookingId != null &&
      String(confirmationDetails.bookingId).trim() !== ""
    ) {
      return String(confirmationDetails.bookingId).trim();
    }
    if (bookingIdFromUrl) return bookingIdFromUrl;
    if (pendingBookingIdFromCheckout) return pendingBookingIdFromCheckout;
    return "";
  }, [confirmationDetails, bookingIdFromUrl, pendingBookingIdFromCheckout]);

  /** Header label: booking code only (never numeric id). */
  const bookingCodeDisplay = useMemo(() => {
    const code = confirmationDetails?.bookingCode?.trim();
    return code && code.length > 0 ? code : "";
  }, [confirmationDetails]);

  const missingBookingReference = useMemo(
    () => storageReady && !confirmationFetchId,
    [storageReady, confirmationFetchId]
  );

  const bookingDetailsLoadFailed = useMemo(
    () =>
      storageReady &&
      Boolean(confirmationFetchId) &&
      !confirmationLoading &&
      confirmationDetails === null &&
      confirmationRequestFailed,
    [
      storageReady,
      confirmationFetchId,
      confirmationLoading,
      confirmationDetails,
      confirmationRequestFailed,
    ]
  );

  const showBookingUnavailableUi = useMemo(
    () => missingBookingReference || bookingDetailsLoadFailed,
    [missingBookingReference, bookingDetailsLoadFailed]
  );

  useEffect(() => {
    if (!storageReady || !showBookingUnavailableUi) return;
    if (unavailableToastShownRef.current) return;
    unavailableToastShownRef.current = true;
    if (missingBookingReference) {
      showToast.error(
        "No booking loaded",
        "Continue from checkout or use the confirmation link we sent to your email.",
        { duration: 7000 }
      );
    } else {
      showToast.error(
        "Confirmation unavailable",
        "This link may be old or invalid. Try a fresh email link or open My bookings.",
        { duration: 7000 }
      );
    }
  }, [storageReady, showBookingUnavailableUi, missingBookingReference]);

  // GET /booking/confirmation-details/:bookingIdOrCode
  const run = useCallback(
    async (cancelled: boolean) => {
      setConfirmationLoading(true);
      setConfirmationRequestFailed(false);
      try {
        const raw = (await getBookingConfirmationDetails(
          confirmationFetchId
        )) as { data?: BookingConfirmationDetails };
        if (cancelled) return;
        setConfirmationDetails(parseConfirmationPayload(raw));
        const data = raw?.data;

        if (data) {
          const { specialRequests: specialRequestsString } = data;

          if (specialRequestsString) {
            const parsed = JSON.parse(specialRequestsString);

            setSubmittedRequests(parsed);
            setIsRequestSubmitted(true);
          }
        }
      } catch (error) {
        console.error("Error fetching booking confirmation details:", error);
        if (!cancelled) {
          setConfirmationDetails(null);
          setConfirmationRequestFailed(true);
        }
      } finally {
        if (!cancelled) setConfirmationLoading(false);
      }
    },
    [confirmationFetchId]
  );

  useEffect(() => {
    if (!confirmationFetchId) return;

    let cancelled = false;

    void run(cancelled);
    return () => {
      cancelled = true;
    };
  }, [confirmationFetchId]);

  // Guest: confirmation API `guest` object only (no cart on this page)
  const guestFromBooking = confirmationDetails?.guest;
  const guestNameFromConfirmation = guestFromBooking
    ? `${guestFromBooking.firstName ?? ""} ${guestFromBooking.lastName ?? ""}`.trim()
    : "";
  const guestEmailFromConfirmation = guestFromBooking?.email ?? "";

  const guestName = guestNameFromConfirmation || "Guest";
  const guestEmail = guestEmailFromConfirmation;

  const summaryLineItems = useMemo((): SummaryLineItem[] => {
    if (confirmationDetails?.units?.length)
      return mapConfirmationUnitsToSummary(confirmationDetails);
    return [];
  }, [confirmationDetails]);

  const firstLine = summaryLineItems[0];
  const checkInDate = firstLine?.startDate ?? confirmationDetails?.checkInDate;
  const checkOutDate = firstLine?.endDate ?? confirmationDetails?.checkOutDate;
  let stayNights = firstLine?.stayNights || 0;
  if (
    stayNights <= 0 &&
    confirmationDetails?.checkInDate &&
    confirmationDetails?.checkOutDate
  ) {
    try {
      stayNights = Math.max(
        0,
        differenceInCalendarDays(
          parseISO(confirmationDetails.checkOutDate),
          parseISO(confirmationDetails.checkInDate)
        )
      );
    } catch {
      stayNights = 0;
    }
  }

  const totalGuests =
    summaryLineItems.length > 0
      ? summaryLineItems.reduce((sum, item) => sum + item.guestsCount, 0)
      : (confirmationDetails?.totalGuests ?? 0);

  const handleDownloadInvoice = async () => {
    const bookingIdValue =
      confirmationDetails?.bookingId != null
        ? String(confirmationDetails.bookingId).trim()
        : resolvedBookingId;

    downloadInvoice(bookingIdValue);
  };

  // Handle Special Request form submission
  const handleSubmitSpecialRequest = async () => {
    // Validate: at least one field should be filled or one checkbox checked
    const hasAnyInput =
      bookingRequestMessage.trim() ||
      iataNumber.trim() ||
      estimatedTimeOfArrival.trim() ||
      earlyArrivalReq ||
      specialOccassionReq ||
      dietaryReq;

    if (!hasAnyInput) {
      showToast.error(
        "Incomplete Request",
        "Please fill in at least one field or select a preference before submitting."
      );
      return;
    }

    const bookingRequestRaiseBy =
      getFromLocalStorage<string>(GUEST_ID_KEY) ||
      getGuestIdFromToken() ||
      confirmationDetails?.guestId?.trim() ||
      confirmationDetails?.guest?.guestId?.trim() ||
      "";

    if (!bookingRequestRaiseBy) {
      showToast.error(
        "Unable to submit",
        "Guest session not found. Please sign in and try again."
      );
      return;
    }

    setIsSubmittingRequest(true);
    const bookingIdValue =
      confirmationDetails?.bookingId != null
        ? String(confirmationDetails.bookingId).trim()
        : resolvedBookingId;
    try {
      const payload: BookingRequestPayload = {
        bookingId: bookingIdValue,
        bookingRequest: {
          specialRequestEarlyArrival: earlyArrivalReq,
          specialRequestSpecialOccasion: specialOccassionReq,
          specialRequestDietary: dietaryReq,
          specialRequestIataNumber: iataNumber.trim() || undefined,
          specialRequestEstimatedArrivalTime:
            estimatedTimeOfArrival.trim() || undefined,
          specialRequestMemorableStay:
            bookingRequestMessage.trim() || undefined,
        },
      };

      await submitBookingRequest(payload);
      await run(false);
      showToast.success(
        "Request Submitted",
        "Your special request has been submitted successfully."
      );

      // Reset form after successful submission
      setBookingRequestMessage("");
      setIataNumber("");
      setEstimatedTimeOfArrival("");
      setEarlyArrivalRequest(false);
      setSpecialOccassionRequest(false);
      setDietaryRequest(false);

      setIsRequestSubmitted(true);
    } catch (error) {
      console.error("Error submitting special request:", error);
      showToast.error(
        "Submission Failed",
        "Something went wrong while submitting your request. Please try again."
      );
    } finally {
      setIsSubmittingRequest(false);
    }
  };

  const handleLinkGuestInfo = () => {
    try {
      sessionStorage.setItem(BOOKING_DETAILS_OPEN_GUEST_MODAL_KEY, "1");
    } catch {
      // Still navigate; user can open Add Guest Details from booking details.
    }
    const detailsId =
      confirmationDetails?.bookingId != null
        ? String(confirmationDetails.bookingId).trim()
        : resolvedBookingId;
    if (detailsId) {
      router.push(`/account/booking-details/${encodeURIComponent(detailsId)}`);
      return;
    }
    router.push("/account/booking-details");
  };

  return (
    <div className="min-h-screen bg-white defaultFontWrapper">
      <MainNavbarV2
        stickyByDefault
        stickyShowsNavLinks
        hideBookingWidget
        isHomepage={false}
      />
      <div className={`${styles.pagerWrapper} max-md:!mt-30`}>
        <div className={styles.bodyContainer}>
          {!storageReady ? (
            <div className={styles.bookingParentWrapper}>
              <div
                className="mx-auto flex max-w-md flex-col items-center px-4 py-10 text-center sm:py-14"
                aria-live="polite"
                aria-busy="true"
              >
                <LoadingSpinner message="featching Booking Details" />
              </div>
            </div>
          ) : showBookingUnavailableUi ? (
            <div className={styles.bookingParentWrapper}>
              <div className="mx-auto w-full max-w-lg px-3 py-6 sm:px-6 sm:py-8">
                <div className="flex flex-col items-center text-center">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-brand-orange sm:text-sm">
                    {missingBookingReference
                      ? "No booking loaded"
                      : "Link expired or invalid"}
                  </p>
                  <h1 className="text-balance text-2xl font-bold leading-tight text-brand-black sm:text-3xl">
                    {missingBookingReference
                      ? "We can't show a confirmation yet"
                      : "We couldn't open this booking"}
                  </h1>
                </div>

                <div className="mt-6 rounded-3xl border border-brand-orange/30 bg-white p-5 shadow-[0_8px_28px_rgba(0,0,0,0.06)] sm:p-6">
                  <p className="text-center text-sm leading-relaxed text-neutral-333 sm:text-base">
                    {missingBookingReference
                      ? "Complete checkout first, or open the confirmation link we sent to your email."
                      : "This link did not work. Use a fresh link from your latest email, or sign in to see your bookings."}
                  </p>
                </div>

                <div className="mt-8 flex w-full flex-col gap-3 sm:mt-10 sm:flex-row sm:justify-center sm:gap-4">
                  {isLoggedIn ? (
                    <Link
                      href="/account/active-bookings"
                      className={cn(
                        bookingEmptyBtnPrimary,
                        "sm:max-w-[min(100%,20rem)]"
                      )}
                    >
                      My bookings
                    </Link>
                  ) : (
                    <Link
                      href="/account"
                      className={cn(
                        bookingEmptyBtnPrimary,
                        "sm:max-w-[min(100%,20rem)]"
                      )}
                    >
                      Sign in
                    </Link>
                  )}
                  <Link
                    href="/"
                    className={cn(
                      bookingEmptyBtnOutline,
                      "sm:max-w-[min(100%,20rem)]"
                    )}
                  >
                    Home
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.bookingParentWrapper}>
              <div className={styles.bookingHeaderWrapper}>
                {/* Lottie Animation - Checkmark with Starfall */}
                <div className="relative flex items-center justify-center w-[120px] h-[120px] mx-auto mb-4">
                  <Lottie
                    animationData={starfallAnimation}
                    loop={true}
                    className="absolute inset-0 w-full h-full"
                  />
                  <Lottie
                    animationData={checkmarkAnimation}
                    loop={false}
                    className="relative w-[80px] h-[80px]"
                  />
                </div>
                <span className={`${styles.headerText} font-bold`}>
                  Booking Confirmed!
                </span>
                <p className={styles.bookingDescription}>
                  Thank you
                  <span className={`${styles.userDetails} font-bold`}>
                    &nbsp;{guestName},
                  </span>{" "}
                  for booking with us! A confirmation
                  <br /> email has been sent to
                  <span className={`${styles.userDetails} font-bold`}>
                    &nbsp;{guestEmail}
                  </span>
                </p>
                <div className={styles.bookingId}>
                  <span className={styles.bookingLabel}>Booking Code: </span>
                  <span className={`${styles.bookingNo} font-bold`}>
                    {bookingCodeDisplay ? `#${bookingCodeDisplay}` : "—"}
                  </span>
                </div>
                {confirmationFetchId && confirmationLoading ? (
                  <p className={styles.bookingDescription} aria-live="polite">
                    Loading booking details…
                  </p>
                ) : null}
              </div>

              <div className={styles.bookingMainContent}>
                <div className={styles.bookingDetails}>
                  {!isSpecialRequestSubmitted && (
                    <div className={styles.deafultCard}>
                      <h3 className={styles.cardHeader}>Special Requests</h3>
                      <div className={styles.requestWrapper}>
                        <Checkbox
                          checked={earlyArrivalReq}
                          onChange={setEarlyArrivalRequest}
                          label="Early Arrival"
                          labelClassName={styles.loyaltyPointsLabel}
                        />
                        <Checkbox
                          checked={specialOccassionReq}
                          onChange={setSpecialOccassionRequest}
                          label="Special Occasion"
                          labelClassName={styles.loyaltyPointsLabel}
                        />
                        <Checkbox
                          checked={dietaryReq}
                          onChange={setDietaryRequest}
                          label="Dietary Specifications"
                          labelClassName={styles.loyaltyPointsLabel}
                        />
                      </div>

                      <div className={styles.additionalInfo}>
                        <span className={styles.subLabelTxt}>
                          Anything else we should know?
                        </span>

                        <div className={styles.memorableWrapper}>
                          <div className={styles.customMsgWrapper}>
                            <span className={styles.memorableSubLabel}>
                              What would make your stay memorable?
                            </span>
                            <div className={styles.customMsgTextArea}>
                              <textarea
                                id="bookingRequestMessage"
                                name="bookingRequestMessage"
                                value={bookingRequestMessage}
                                onChange={(e) =>
                                  setBookingRequestMessage(e.target.value)
                                }
                                placeholder="Tell us how we can make your stay special..."
                              />
                            </div>
                          </div>
                          <div className={styles.inputWrappers}>
                            <div className={styles.innerWrapper}>
                              <span className={styles.memorableSubLabel}>
                                IATA #
                              </span>
                              <input
                                type="text"
                                className={styles.input}
                                value={iataNumber}
                                onChange={(e) => setIataNumber(e.target.value)}
                                placeholder="Enter IATA number"
                              />
                            </div>
                            <div className={styles.innerWrapper}>
                              <span className={styles.memorableSubLabel}>
                                Estimated Time of Arrival
                              </span>
                              <input
                                type="text"
                                className={styles.input}
                                value={estimatedTimeOfArrival}
                                onChange={(e) =>
                                  setEstimatedTimeOfArrival(e.target.value)
                                }
                                placeholder="e.g., 3:00 PM"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className={styles.btnWrapper}>
                        <CTAButtonV2
                          text={`${isSubmittingRequest ? "Submitting..." : "Submit"}`}
                          onClick={() => handleSubmitSpecialRequest()}
                          iconSrc="/icons/arrow_forward.svg"
                          iconClassName="!size-4"
                          className={`${isSubmittingRequest && "opacity-50 pointer-events-none cursor-not-allowed disabled"}`}
                          showAnimation
                        />
                      </div>
                    </div>
                  )}
                  <div className={styles.deafultCard}>
                    <h3 className={styles.cardHeader}>Take Actions</h3>

                    <div className={styles.actionWrapper}>
                      {isLoggedIn && (
                        <div
                          className={styles.actionButton}
                          role="button"
                          tabIndex={0}
                          onClick={handleLinkGuestInfo}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              handleLinkGuestInfo();
                            }
                          }}
                        >
                          <span
                            className={`${styles.actionBtnIcon} material-symbols-outlined`}
                          >
                            article_person
                          </span>
                          <span className={styles.actionButtonLabel}>
                            update GUEST info
                          </span>
                        </div>
                      )}
                      {/* <div className={styles.actionButton}>
                      <span
                        className={`${styles.actionBtnIcon} material-symbols-outlined`}
                      >
                        upload
                      </span>
                      <span className={styles.actionButtonLabel}>
                        upload documents
                      </span>
                    </div> */}
                      <div
                        className={styles.actionButton}
                        onClick={() =>
                          window.open(
                            WAIVER_URL,
                            "_blank",
                            "noopener,noreferrer"
                          )
                        }
                      >
                        <span
                          className={`${styles.actionBtnIcon} material-symbols-outlined`}
                        >
                          receipt_long
                        </span>
                        <span className={styles.actionButtonLabel}>
                          Sign WAIVER
                        </span>
                      </div>
                      <div className={styles.actionButton}>
                        <span
                          className={`${styles.actionBtnIcon} material-symbols-outlined`}
                        >
                          receipt_long
                        </span>
                        <span
                          className={styles.actionButtonLabel}
                          onClick={() => handleDownloadInvoice()}
                        >
                          print receipt
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className={styles.deafultCard}>
                    <h3 className={styles.cardHeader}>Stay Summary</h3>

                    <div className={styles.stayDetailsWrapper}>
                      <div className={styles.stayDatesWrapper}>
                        <div className={styles.stayDetails}>
                          {checkInDate && checkOutDate
                            ? `${formatShortDate(checkInDate)} - ${formatShortDate(checkOutDate)}`
                            : "—"}
                        </div>
                        <div className={styles.stayDetails}>
                          {stayNights} {stayNights === 1 ? "Night" : "Nights"}
                        </div>
                      </div>
                      <div className={styles.guestCounts}>
                        <div className={styles.countText}>
                          For {totalGuests}{" "}
                          {totalGuests === 1 ? "Guest" : "Guests"}
                        </div>
                      </div>
                    </div>

                    {summaryLineItems.map((item) => (
                      <div
                        key={item.rowKey}
                        className={styles.guestAccomadationWrapper}
                      >
                        <div
                          className={styles.accomadationImage}
                          style={{
                            backgroundImage: item.productImage
                              ? `url(${item.productImage})`
                              : undefined,
                            backgroundSize: "cover",
                            backgroundPosition: "center",
                          }}
                        >
                          <div className={styles.allInclusive}>
                            <div className={styles.inclusiveTxt}>
                              All <br /> Inclusive
                            </div>
                          </div>
                        </div>
                        <div className={styles.accomadationDetails}>
                          <div className={styles.detailHeader}>
                            {item.productName || "Accommodation"}
                          </div>
                          <div className={styles.groupWrapper}>
                            <span
                              className={`${styles.actionBtnIcon} material-symbols-outlined`}
                            >
                              groups_2
                            </span>
                            <span className={styles.guestTxt}>
                              Booked for {item.guestsCount || 0}{" "}
                              {(item.guestsCount || 0) === 1
                                ? "Guest"
                                : "Guests"}
                            </span>
                          </div>
                          <div className={styles.durationWrapper}>
                            <span
                              className={`${styles.calendarIcon} material-symbols-outlined`}
                            >
                              calendar_month
                            </span>
                            <span className={styles.durationText}>
                              {pluralize({
                                length: item.stayNights || 0,
                                singular: "Night",
                                plural: "Nights",
                                showCount: false,
                              })}
                              {pluralize({
                                length: item.stayNights + 1 || 0,
                                singular: "Day",
                                plural: "Days",
                                showCount: false,
                              })}
                            </span>
                          </div>

                          <div className={styles.checkInDetailsWrapper}>
                            <div className={styles.checkInDetails}>
                              <span className={styles.checkInLabel}>
                                Check IN
                              </span>
                              <span className={styles.checkInAppliedText}>
                                {formatFullDate(item.startDate)} |{" "}
                                {item.checkInTimeLabel ?? "4:00 PM"}
                              </span>
                            </div>
                            <div className={styles.checkInDetails}>
                              <span className={styles.checkInLabel}>
                                Check out
                              </span>
                              <span className={styles.checkInAppliedText}>
                                {formatFullDate(item.endDate)} |{" "}
                                {item.checkOutTimeLabel ?? "11:00 AM"}
                              </span>
                            </div>
                            <div className={styles.checkInDetails}>
                              <span className={styles.checkInLabel}>
                                GUESTS
                              </span>
                              <span
                                className={`${styles.checkInAppliedText} ${styles.greyText} `}
                              >
                                <>
                                  {item.adultsCount}{" "}
                                  {pluralize({
                                    length: item.adultsCount || 0,
                                    singular: "Adult",
                                    plural: "Adults",
                                    showCount: false,
                                  })}{" "}
                                  |{item.childrenCount}{" "}
                                  {pluralize({
                                    length: item.childrenCount || 0,
                                    singular: "Child",
                                    plural: "children",
                                    showCount: false,
                                  })}
                                </>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    {isSpecialRequestSubmitted && (
                      <div className="bg-[var(--light-orange-100)] border border-[var(--brand-orange-200)] rounded-xl min-h-50">
                        <div className="flex items-center justify-center gap-2 text-sm p-2 pt-4 ">
                          <Image
                            src="/images/cabin-images/inclusive-star.svg"
                            alt="star"
                            width={100}
                            height={100}
                            className="size-4"
                          />
                          <span className="whitespace-nowrap text-sm md:text-lg">
                            Special Requests
                          </span>
                          <Image
                            src="/images/cabin-images/inclusive-star.svg"
                            alt="star"
                            width={14}
                            height={14}
                            className="size-4"
                          />
                        </div>
                        <div className="flex flex-col gap-4 p-6">
                          <div className="flex gap-2 w-full">
                            {REQUEST_TAGS_CONFIG.map((tag) => {
                              // Only render if the specific boolean in the JSON is true
                              if (
                                !submittedRequests?.[
                                  tag.key as keyof ParsedSpecialRequests
                                ]
                              )
                                return null;
                              return (
                                <span
                                  key={tag.key}
                                  className="bg-[var(--brand-orange)] min-h-0 justify-center items-center rounded-full py-1 px-2 md:px-3 md:py-2 text-[9px] md:text-sm text-white "
                                >
                                  {tag.label}
                                </span>
                              );
                            })}
                          </div>
                          <div>
                            <p className="text-md md:text-lg text-gray-500">
                              What would make your stay memorable?
                            </p>
                            <p className="text-md md:text-lg text-black">
                              {submittedRequests?.memorableStayRequest || "—"}
                            </p>
                          </div>

                          {/* flex continer for IATA number and Estimated time Arrival */}
                          <div className="grid grid-cols-2 ">
                            {/* IATA Number Section */}
                            <div>
                              <p className="text-md md:text-lg text-gray-500">
                                {" "}
                                IATA #
                              </p>{" "}
                              <p className="text-md md:text-lg text-black">
                                {submittedRequests?.iataNumber || "—"}
                              </p>{" "}
                            </div>

                            {/* Estimated Time of Arrival */}

                            <div>
                              <p className="text-md md:text-lg text-gray-500">
                                {" "}
                                Estimated Time of Arrival
                              </p>{" "}
                              <p className="text-md md:text-lg text-black">
                                {submittedRequests?.estimatedArrivalTime || "—"}
                              </p>{" "}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* <div className={styles.noteWrapper}>
                  <span
                    className={`${styles.noteIcon} material-symbols-outlined`}
                  >
                    lightbulb_2
                  </span>
                  <span className={styles.noteText}>Note</span>
                </div>
                <div className={styles.noteDescription}>
                  Lorem ipsum dolor sit amet consectetur. Quis nulla massa enim
                  nibh est magna. Lorem ipsum dolor sit amet consectetur. Quis
                  nulla massa enim nibh est magna.
                </div> */}
                </div>
                {/* <div className={styles.paymentSideBar}> */}
                {/* <div className={styles.deafultCard}>
                  <div className={styles.paidWrapper}>
                    <h3 className={styles.paidHeader}>You have paid</h3>
                  </div>

                  <div className={styles.amountWraper}>
                    <div className={styles.depositeLabel}>Deposit Amount</div>
                    <div className={styles.depositeLabel}>
                      $
                      {totalAmount.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                  </div>
                </div> */}
                {/* <div className={styles.deafultCard}>
                  <div className={styles.paidWrapper}>
                    <h3 className={styles.paidHeader}>Balance to be paid</h3>
                  </div>

                  <div className={styles.amountWraper}>
                    <div className={styles.depositeLabel}>Full Amount</div>
                    <div className={styles.depositeLabel}>
                      $
                      {totalAmount.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                  </div>

                  <div
                    className={`${styles.amountWraper} ${styles.recievedAmountWrapper}`}
                  >
                    <div
                      className={`${styles.depositeLabel} ${styles.recievedAmountTxt}`}
                    >
                      - Deposit Amount
                    </div>
                    <div
                      className={`${styles.depositeLabel} ${styles.recievedAmountTxt}`}
                    >
                      - $
                      {totalAmount.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                  </div>

                  <div
                    className={`${styles.amountWraper} ${styles.balanceAmountWrapper}`}
                  >
                    <div
                      className={`${styles.depositeLabel} ${styles.recievedAmountTxt}`}
                    >
                      Balance Amount
                    </div>
                    <div
                      className={`${styles.depositeLabel} ${styles.recievedAmountTxt}`}
                    >
                      $0.00
                    </div>
                  </div>
                </div>

                <div className={styles.termsWrapper}>
                  <Checkbox
                    checked={allterms}
                    onChange={checkAllTerms}
                    label="I have read and accept the PERSONAL DECLARATION AND AGREEMENT, Cancellation Policy and Terms of Service"
                    labelClassName={styles.allterms}
                  />
                </div>

                <div className={styles.discountTxtWrapper}>
                  <div className={styles.discountTxt}>
                    Pay this amount by Nov 22, 2025 to avail Extra Discount!
                  </div>
                </div>

                <div className={styles.btnWrapper}>
                  <button className="ctaBtn ctaBtnFull">
                    <span className="ctaText">Pay Now</span>
                    <span className="ctaIconWrapper">
                      <span className="material-symbols-outlined ctIcon">
                        arrow_forward
                      </span>
                    </span>
                  </button>
                </div> */}
                {/* </div> */}
              </div>

              {isLoggedIn && (
                <div className={styles.btnWrapper}>
                  <div className={styles.btnWrapper}>
                    <CTAButtonV2
                      // Change text dynamically based on state
                      text={
                        isRedirecting
                          ? "Redirecting..."
                          : "View Booking Details"
                      }
                      disabled={isRedirecting}
                      className={cn(
                        isRedirecting &&
                          "opacity-50 pointer-events-none cursor-not-allowed disabled"
                      )}
                      onClick={() => {
                        setIsRedirecting(true);
                        router.push("/account");
                      }}
                      iconSrc="/icons/arrow_forward.svg"
                      iconClassName="!size-4"
                      showAnimation
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
      <ScenicFooterBlock />
    </div>
  );
};

export default function BookingConfirmation() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white h-screen defaultFontWrapper">
          <div className="flex items-center justify-center h-screen">
            <LoadingSpinner message="Loading...." />
          </div>
        </div>
      }
    >
      <BookingConfirmationContent />
    </Suspense>
  );
}
