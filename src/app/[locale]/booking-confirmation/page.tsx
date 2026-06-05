"use client";

export const dynamic = "force-dynamic";

import { zodResolver } from "@hookform/resolvers/zod";
import { differenceInCalendarDays } from "date-fns";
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
import { Controller, useForm } from "react-hook-form";

import checkmarkAnimation from "@/assets/lottie/90904-check.json";
import starfallAnimation from "@/assets/lottie/Starfall_Yellow.json";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import Checkbox from "@/components/common/form-fields/Checkbox";
import TimePickerField from "@/components/common/form-fields/FormTimePicker";
import { REQUEST_TAGS_CONFIG } from "@/constants/booking";
import {
  DEFAULT_CHECK_IN_TIME,
  DEFAULT_CHECK_OUT_TIME,
} from "@/constants/bookingDateContent";
import { Link, useRouter } from "@/i18n/navigation";
import { submitBookingRequest } from "@/lib/api/bookingRequests";
import {
  downloadInvoice,
  getBookingConfirmationDetails,
} from "@/lib/api/bookings";
import { resolveSubmittedSpecialRequests } from "@/lib/booking-details/parseSpecialRequests";
import {
  BOOKING_DETAILS_OPEN_GUEST_MODAL_KEY,
  GUEST_ID_KEY,
  POST_STRIPE_BOOKING_ID_KEY,
} from "@/lib/constants";
import { CART_ID, WAIVER_URL } from "@/lib/constants/common";
import { showToast } from "@/lib/toast";
import {
  cn,
  getDateFormat,
  getFromLocalStorage,
  getGuestIdFromToken,
  parseDate,
  pluralize,
  removeFromLocalStorage,
} from "@/lib/utils";
import {
  buildMemorableStayForSubmit,
  specialRequestFormDefaultValues,
  specialRequestFormSchema,
  type SpecialRequestFormValues,
} from "@/schemas/specialRequestSchema";
import { selectIsAuthed } from "@/store/features/authSlice";
import { clearCart } from "@/store/features/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import type {
  BookingConfirmationDetails,
  BookingDetailsResponse,
  BookingRequestPayload,
  ParsedSpecialRequests,
} from "@/types/booking-details";
import { DateFormat } from "@/types/utils";

import styles from "./page.module.scss";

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
      const startDate = parseDate(start, DateFormat.ISO_FORMAT);
      const endDate = parseDate(end, DateFormat.ISO_FORMAT);
      if (startDate && endDate) {
        stayNights = Math.max(0, differenceInCalendarDays(endDate, startDate));
      }
    }
    const checkInT = getDateFormat(
      unit.policySnapshot?.checkInTime ?? "",
      DateFormat.TIME_IN_12_HOURS
    );
    const checkOutT = getDateFormat(
      unit.policySnapshot?.checkOutTime ?? "",
      DateFormat.TIME_IN_12_HOURS
    );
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
      checkInTimeLabel:
        checkInT === "N/A" || !checkInT ? DEFAULT_CHECK_IN_TIME : checkInT,
      checkOutTimeLabel:
        checkOutT === "N/A" || !checkOutT ? DEFAULT_CHECK_OUT_TIME : checkOutT,
    };
  });

type SyncBookingIdInUrlParams = {
  bookingIdFromUrl: string;
  confirmationBookingId: number | string | null | undefined;
  pendingBookingIdFromCheckout: string;
};

/** Keep bookingId in the URL so browser back restores confirmation (not "No booking loaded"). */
const syncBookingIdInUrl = ({
  bookingIdFromUrl,
  confirmationBookingId,
  pendingBookingIdFromCheckout,
}: SyncBookingIdInUrlParams) => {
  if (bookingIdFromUrl) return;

  const id =
    (confirmationBookingId != null
      ? String(confirmationBookingId).trim()
      : "") || pendingBookingIdFromCheckout;
  if (!id) return;

  const url = new URL(window.location.href);
  url.searchParams.set("bookingId", id);
  window.history.replaceState(window.history.state, "", url.toString());
};

const now = new Date();
console.log(getDateFormat(now, DateFormat.ISO_FORMAT));
const BookingConfirmationContent = () => {
  const [confirmationDetails, setConfirmationDetails] =
    useState<BookingDetailsResponse | null>(null);
  const [confirmationLoading, setConfirmationLoading] = useState(false);
  const [isSpecialRequestSubmitted, setIsRequestSubmitted] =
    useState<boolean>(false);
  const [submittedRequests, setSubmittedRequests] =
    useState<ParsedSpecialRequests | null>(null);
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { isSubmitting: isSubmittingRequest },
  } = useForm<SpecialRequestFormValues>({
    resolver: zodResolver(specialRequestFormSchema),
    defaultValues: specialRequestFormDefaultValues,
  });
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
      dispatch(clearCart());
    };
  }, [dispatch]);

  const bookingIdFromUrl = useMemo(() => {
    const raw = (searchParams.get("bookingId") || "").replace(/^#/, "").trim();
    return raw;
  }, [searchParams]);

  const bookingCodeFromUrl = useMemo(() => {
    const raw = (
      searchParams.get("bookingCode") ||
      searchParams.get("booking-code") ||
      ""
    )
      .replace(/^#/, "")
      .trim();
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
    const fromApi = confirmationDetails?.bookingCode?.trim();
    if (fromApi) return fromApi;
    if (bookingCodeFromUrl) return bookingCodeFromUrl;
    const fetchKey = confirmationFetchId.trim();
    if (/^[A-Za-z0-9]{4,32}$/.test(fetchKey)) return fetchKey;
    return "";
  }, [confirmationDetails, bookingCodeFromUrl, confirmationFetchId]);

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
    async (cancelled: boolean = false) => {
      setConfirmationLoading(true);
      setConfirmationRequestFailed(false);
      try {
        const data = await getBookingConfirmationDetails(confirmationFetchId);
        if (cancelled) return;
        setConfirmationDetails(data);

        if (data) {
          const parsed = resolveSubmittedSpecialRequests(data);
          if (parsed) {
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
  }, [confirmationFetchId, run]);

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
  const arrivalDateForEta = useMemo(() => {
    if (!checkInDate?.trim()) return undefined;
    try {
      return parseDate(checkInDate.trim(), DateFormat.ISO_FORMAT);
    } catch {
      return undefined;
    }
  }, [checkInDate]);
  let stayNights = firstLine?.stayNights || 0;
  if (
    stayNights <= 0 &&
    confirmationDetails?.checkInDate &&
    confirmationDetails?.checkOutDate
  ) {
    const checkIn = parseDate(
      confirmationDetails.checkInDate,
      DateFormat.ISO_FORMAT
    );
    const checkOut = parseDate(
      confirmationDetails.checkOutDate,
      DateFormat.ISO_FORMAT
    );
    stayNights = Math.max(0, differenceInCalendarDays(checkOut, checkIn));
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

  const onInvalidSpecialRequest = (
    errors: Partial<
      Record<keyof SpecialRequestFormValues, { message?: string }>
    >
  ) => {
    if (errors.estimatedArrivalTime?.message) {
      showToast.error(
        "Invalid arrival time",
        errors.estimatedArrivalTime.message
      );
      return;
    }

    showToast.error(
      "Incomplete Request",
      errors.message?.message ||
        "Please fill in at least one field or select a preference before submitting."
    );
  };

  const onSubmitSpecialRequest = async (values: SpecialRequestFormValues) => {
    const timeLabel = values.estimatedArrivalTime.trim();
    let estimatedArrivalIso: string | undefined;
    if (timeLabel && arrivalDateForEta) {
      try {
        const datePart = getDateFormat(
          arrivalDateForEta,
          DateFormat.DATE_IN_YYYY_MM_DD
        );
        estimatedArrivalIso = parseDate(
          `${datePart} ${timeLabel}`,
          DateFormat.DATE_IN_YYYY_MM_DD_WITH_TIME
        ).toISOString();
      } catch {
        estimatedArrivalIso = undefined;
      }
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

    const memorableStay = buildMemorableStayForSubmit(values);

    const bookingIdValue =
      confirmationDetails?.bookingId != null
        ? String(confirmationDetails.bookingId).trim()
        : resolvedBookingId;
    try {
      const payload: BookingRequestPayload = {
        bookingId: bookingIdValue,
        bookingRequest: {
          specialRequestEarlyArrival: values.earlyArrival,
          specialRequestSpecialOccasion: values.specialOccasion,
          specialRequestDietary: values.dietary,
          specialRequestIataNumber: values.iataNumber.trim() || undefined,
          specialRequestEstimatedArrival: estimatedArrivalIso ?? undefined,
          specialRequestEstimatedArrivalTime: timeLabel || undefined,
          specialRequestMemorableStay: memorableStay,
        },
      };

      await submitBookingRequest(payload);

      setSubmittedRequests({
        earlyArrival: values.earlyArrival,
        specialOccasion: values.specialOccasion,
        dietarySpecifications: values.dietary,
        memorableStayRequest: memorableStay,
        iataNumber: values.iataNumber.trim(),
        estimatedArrivalTime: timeLabel,
      });
      setIsRequestSubmitted(true);

      await run();

      showToast.success(
        "Request Submitted",
        "Your special request has been submitted successfully."
      );

      reset(specialRequestFormDefaultValues);
    } catch (error) {
      console.error("Error submitting special request:", error);
      showToast.error(
        "Submission Failed",
        "Something went wrong while submitting your request. Please try again."
      );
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

  useEffect(() => {
    syncBookingIdInUrl({
      bookingIdFromUrl,
      confirmationBookingId: confirmationDetails?.bookingId,
      pendingBookingIdFromCheckout,
    });
  }, [
    bookingIdFromUrl,
    confirmationDetails?.bookingId,
    pendingBookingIdFromCheckout,
  ]);

  return (
    <div className="min-h-screen bg-white defaultFontWrapper">
      <MainNavbarV2
        stickyByDefault
        stickyShowsNavLinks
        hideBookingWidget
        isHomepage={false}
      />
      <div className={cn(styles.pagerWrapper, "max-md:!mt-30")}>
        <div className={styles.bodyContainer}>
          {!storageReady ? (
            <div className={styles.bookingParentWrapper}>
              <div
                className="mx-auto flex max-w-md flex-col items-center px-4 py-10 text-center sm:py-14"
                aria-live="polite"
                aria-busy="true"
              >
                <LoadingSpinner message="Fetching Booking Details" />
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
                <span className={cn(styles.headerText, "font-bold")}>
                  Booking Confirmed!
                </span>
                <p className={styles.bookingDescription}>
                  Thank you
                  <span className={cn(styles.userDetails, "font-bold")}>
                    &nbsp;{guestName},
                  </span>{" "}
                  for booking with us! A confirmation
                  <br /> email has been sent to
                  <span className={cn(styles.userDetails, "font-bold")}>
                    &nbsp;{guestEmail}
                  </span>
                </p>
                <div className={styles.bookingId}>
                  <span className={styles.bookingLabel}>Booking Code: </span>
                  <span className={cn(styles.bookingNo, "font-bold")}>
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
                    <form
                      className={styles.deafultCard}
                      onSubmit={handleSubmit(
                        onSubmitSpecialRequest,
                        onInvalidSpecialRequest
                      )}
                      noValidate
                    >
                      <h3 className={styles.cardHeader}>Special Requests</h3>
                      <div className={styles.requestWrapper}>
                        <Controller
                          name="earlyArrival"
                          control={control}
                          render={({ field }) => (
                            <Checkbox
                              checked={field.value}
                              onChange={field.onChange}
                              label="Early Arrival"
                              labelClassName={styles.loyaltyPointsLabel}
                            />
                          )}
                        />
                        <Controller
                          name="specialOccasion"
                          control={control}
                          render={({ field }) => (
                            <Checkbox
                              checked={field.value}
                              onChange={field.onChange}
                              label="Special Occasion"
                              labelClassName={styles.loyaltyPointsLabel}
                            />
                          )}
                        />
                        <Controller
                          name="dietary"
                          control={control}
                          render={({ field }) => (
                            <Checkbox
                              checked={field.value}
                              onChange={field.onChange}
                              label="Dietary Specifications"
                              labelClassName={styles.loyaltyPointsLabel}
                            />
                          )}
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
                                placeholder="Tell us how we can make your stay special..."
                                {...register("message")}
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
                                placeholder="Enter IATA number"
                                {...register("iataNumber")}
                              />
                            </div>
                            <div className={styles.innerWrapper}>
                              <span className={styles.memorableSubLabel}>
                                Estimated Time of Arrival
                              </span>
                              <Controller
                                name="estimatedArrivalTime"
                                control={control}
                                render={({ field }) => (
                                  <TimePickerField
                                    value={field.value}
                                    onChange={field.onChange}
                                    placeholder="Select time"
                                  />
                                )}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-center w-full">
                        <CTAButtonV2
                          text={`${isSubmittingRequest ? "Submitting..." : "Submit"}`}
                          type="submit"
                          iconSrc="/icons/arrow_forward.svg"
                          iconClassName="!size-4"
                          className={cn(
                            isSubmittingRequest &&
                              "opacity-50 pointer-events-none cursor-not-allowed disabled",
                            "!w-52"
                          )}
                          showAnimation
                        />
                      </div>
                    </form>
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
                            className={cn(
                              styles.actionBtnIcon,
                              "material-symbols-outlined"
                            )}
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
                        className={cn(
                          styles.actionBtnIcon,
                          "material-symbols-outlined"
                        )}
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
                          className={cn(
                            styles.actionBtnIcon,
                            "material-symbols-outlined"
                          )}
                        >
                          receipt_long
                        </span>
                        <span className={styles.actionButtonLabel}>
                          Sign WAIVER
                        </span>
                      </div>
                      <div className={styles.actionButton}>
                        <span
                          className={cn(
                            styles.actionBtnIcon,
                            "material-symbols-outlined"
                          )}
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
                            ? `${getDateFormat(checkInDate, DateFormat.SHORT_WEEKDAY_MONTH_DAY)} - ${getDateFormat(checkOutDate, DateFormat.SHORT_WEEKDAY_MONTH_DAY)}`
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
                              className={cn(
                                styles.actionBtnIcon,
                                "material-symbols-outlined"
                              )}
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
                              className={cn(
                                styles.calendarIcon,
                                "material-symbols-outlined"
                              )}
                            >
                              calendar_month
                            </span>
                            <span className={styles.durationText}>
                              {pluralize({
                                length: item.stayNights || 0,
                                singular: "Night",
                                plural: "Nights",
                                showCount: true,
                              })}{" "}
                              |{" "}
                              {pluralize({
                                length: item.stayNights + 1 || 0,
                                singular: "Day",
                                plural: "Days",
                                showCount: true,
                              })}
                            </span>
                          </div>

                          <div className={styles.checkInDetailsWrapper}>
                            <div className={styles.checkInDetails}>
                              <span className={styles.checkInLabel}>
                                Check IN
                              </span>
                              <span className={styles.checkInAppliedText}>
                                {getDateFormat(
                                  item.startDate,
                                  DateFormat.SHORT_WEEKDAY_MONTH_DAY_YEAR
                                )}{" "}
                                |{" "}
                                {item.checkInTimeLabel ?? DEFAULT_CHECK_IN_TIME}
                              </span>
                            </div>
                            <div className={styles.checkInDetails}>
                              <span className={styles.checkInLabel}>
                                Check out
                              </span>
                              <span className={styles.checkInAppliedText}>
                                {getDateFormat(
                                  item.endDate,
                                  DateFormat.SHORT_WEEKDAY_MONTH_DAY_YEAR
                                )}{" "}
                                |{" "}
                                {item.checkOutTimeLabel ??
                                  DEFAULT_CHECK_OUT_TIME}
                              </span>
                            </div>
                            <div className={styles.checkInDetails}>
                              <span className={styles.checkInLabel}>
                                GUESTS
                              </span>
                              <span
                                className={cn(
                                  styles.checkInAppliedText,
                                  styles.greyText
                                )}
                              >
                                <>
                                  {pluralize({
                                    length: item.adultsCount || 0,
                                    singular: "Adult",
                                    plural: "Adults",
                                    showCount: true,
                                  })}{" "}
                                  |{" "}
                                  {pluralize({
                                    length: item.childrenCount || 0,
                                    singular: "Child",
                                    plural: "children",
                                    showCount: true,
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
                    className={cn(
                      styles.noteIcon,
                      "material-symbols-outlined"
                    )}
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
                    className={cn(
                      styles.amountWraper,
                      styles.recievedAmountWrapper
                    )}
                  >
                    <div
                      className={cn(
                        styles.depositeLabel,
                        styles.recievedAmountTxt
                      )}
                    >
                      - Deposit Amount
                    </div>
                    <div
                      className={cn(
                        styles.depositeLabel,
                        styles.recievedAmountTxt
                      )}
                    >
                      - $
                      {totalAmount.toLocaleString("en-US", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </div>
                  </div>

                  <div
                    className={cn(
                      styles.amountWraper,
                      styles.balanceAmountWrapper
                    )}
                  >
                    <div
                      className={cn(
                        styles.depositeLabel,
                        styles.recievedAmountTxt
                      )}
                    >
                      Balance Amount
                    </div>
                    <div
                      className={cn(
                        styles.depositeLabel,
                        styles.recievedAmountTxt
                      )}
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
