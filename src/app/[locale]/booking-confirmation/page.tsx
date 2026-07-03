"use client";

export const dynamic = "force-dynamic";

import { zodResolver } from "@hookform/resolvers/zod";
import { differenceInCalendarDays } from "date-fns";
import Lottie from "lottie-react";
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

import styles from "@/app/[locale]/booking-details/page.module.scss";
import checkmarkAnimation from "@/assets/lottie/90904-check.json";
import starfallAnimation from "@/assets/lottie/Starfall_Yellow.json";
import BookingDetailsActions from "@/components/booking-details/BookingDetailsActions";
import BookingDetailsPageShell from "@/components/booking-details/BookingDetailsPageShell";
import BookingDetailsPageSkeleton from "@/components/booking-details/BookingDetailsPageSkeleton";
import BookingDetailsStaySummary from "@/components/booking-details/BookingDetailsStaySummary";
import ImportantInformation from "@/components/booking-details/ImportantInformation";
import PricingSummaryCard from "@/components/booking-details/PricingSummaryCard";
import SpecialRequestsSummary from "@/components/booking-details/SpecialRequestsSummary";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import Checkbox from "@/components/common/form-fields/Checkbox";
import TimePickerField from "@/components/common/form-fields/FormTimePicker";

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
import { getBookingCodeFromSearchParams } from "@/lib/booking-details/getBookingCodeFromSearchParams";
import { getBookingDetailsSummary } from "@/lib/booking-details/getBookingDetailsSummary";
import { resolveSubmittedSpecialRequests } from "@/lib/booking-details/parseSpecialRequests";
import {
  BOOKING_DETAILS_OPEN_GUEST_MODAL_KEY,
  GUEST_ID_KEY,
  POST_STRIPE_BOOKING_ID_KEY,
} from "@/lib/constants";
import { CART_ID } from "@/lib/constants/common";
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
  BookingDetailsResponse,
  ParsedSpecialRequests,
} from "@/types/booking-details";
import { BookingDetailsPageVariant } from "@/types/bookingDetailsPage";
import { DateFormat } from "@/types/utils";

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

const BookingConfirmationContent = () => {
  const [confirmationDetails, setConfirmationDetails] =
    useState<BookingDetailsResponse | null>(null);
  const [paymentUrl, setPaymentUrl] = useState<string | undefined>();
  const [paymentMessage, setPaymentMessage] = useState<string | undefined>();
  const [paymentType, setPaymentType] = useState<string | undefined>();
  const [confirmationLoading, setConfirmationLoading] =
    useState<boolean>(false);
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

  const [pendingBookingIdFromCheckout, setPendingBookingIdFromCheckout] =
    useState<string>("");
  const [storageReady, setStorageReady] = useState<boolean>(false);
  const [confirmationRequestFailed, setConfirmationRequestFailed] =
    useState<boolean>(false);
  const unavailableToastShownRef = useRef(false);
  const [isRedirecting, setIsRedirecting] = useState<boolean>(false);

  const summary = useMemo(() => {
    if (!confirmationDetails) return null;
    return getBookingDetailsSummary(confirmationDetails);
  }, [confirmationDetails]);

  useEffect(() => {
    const bookingCode = getBookingCodeFromSearchParams(searchParams);

    if (!bookingCode) {
      const raw = getFromLocalStorage<string>(POST_STRIPE_BOOKING_ID_KEY);
      const s = typeof raw === "string" ? raw.trim() : "";
      if (s) setPendingBookingIdFromCheckout(s);
    }

    setStorageReady(true);

    return () => {
      removeFromLocalStorage(CART_ID);
      removeFromLocalStorage("checkoutSessionToken");
      removeFromLocalStorage("checkoutAmountTotal");
      removeFromLocalStorage(POST_STRIPE_BOOKING_ID_KEY);
      dispatch(clearCart());
    };
  }, [dispatch, searchParams]);

  const bookingCodeFromUrl = useMemo(
    () => getBookingCodeFromSearchParams(searchParams),
    [searchParams]
  );

  const confirmationFetchId = useMemo(() => {
    if (bookingCodeFromUrl) return bookingCodeFromUrl;
    if (pendingBookingIdFromCheckout) return pendingBookingIdFromCheckout;
    return "";
  }, [bookingCodeFromUrl, pendingBookingIdFromCheckout]);

  const resolvedBookingId = useMemo(() => {
    if (
      confirmationDetails?.bookingId != null &&
      String(confirmationDetails.bookingId).trim() !== ""
    ) {
      return String(confirmationDetails.bookingId).trim();
    }
    if (pendingBookingIdFromCheckout) return pendingBookingIdFromCheckout;
    return "";
  }, [confirmationDetails, pendingBookingIdFromCheckout]);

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

  const isLoadingConfirmation = useMemo(
    () =>
      !storageReady ||
      (Boolean(confirmationFetchId) &&
        confirmationLoading &&
        !confirmationDetails),
    [
      storageReady,
      confirmationFetchId,
      confirmationLoading,
      confirmationDetails,
    ]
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

  const run = useCallback(
    async (cancelled: boolean = false) => {
      setConfirmationLoading(true);
      setConfirmationRequestFailed(false);
      try {
        const result = await getBookingConfirmationDetails(confirmationFetchId);
        if (cancelled) return;
        if (!result.booking) {
          setConfirmationDetails(null);
          setPaymentUrl(undefined);
          setPaymentMessage(undefined);
          setPaymentType(undefined);
          setConfirmationRequestFailed(true);
          return;
        }
        setConfirmationDetails(result.booking);
        setPaymentUrl(result.paymentUrl);
        setPaymentMessage(result.paymentMessage);
        setPaymentType(result.paymentType);
        if (result.booking) {
          const parsed = resolveSubmittedSpecialRequests(result.booking);
          if (parsed) {
            setSubmittedRequests(parsed);
            setIsRequestSubmitted(true);
          }
        }
      } catch (error) {
        console.error("Error fetching booking confirmation details:", error);
        if (!cancelled) {
          setConfirmationDetails(null);
          setPaymentUrl(undefined);
          setPaymentMessage(undefined);
          setPaymentType(undefined);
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
      const payload = {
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
      // silent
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
      <div className={cn(styles.pagerWrapper, "max-md:!mt-30")}>
        <div className={styles.bodyContainer}>
          {isLoadingConfirmation ? (
            <BookingDetailsPageSkeleton
              variant={BookingDetailsPageVariant.Confirmation}
            />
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
                      className="inline-flex w-full min-h-12 sm:min-w-44 shrink-0 items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-brand-orange-200 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 sm:text-base"
                    >
                      My bookings
                    </Link>
                  ) : (
                    <Link
                      href="/account"
                      className="inline-flex w-full min-h-12 sm:min-w-44 shrink-0 items-center justify-center rounded-full bg-brand-orange px-6 py-3 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-brand-orange-200 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 sm:text-base"
                    >
                      Sign in
                    </Link>
                  )}
                  <Link
                    href="/"
                    className="inline-flex w-full min-h-12 sm:min-w-40 shrink-0 items-center justify-center rounded-full border-2 border-brand-orange bg-white px-6 py-3 text-center text-sm font-semibold text-brand-black shadow-sm transition hover:bg-light-orange-100 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-offset-2 sm:text-base"
                  >
                    Home
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <div className={styles.bookingParentWrapper}>
              {/* Header with Lottie animations */}
              <div className={styles.bookingHeaderWrapper}>
                <div className="relative flex items-center justify-center w-30 h-30 mx-auto mb-4">
                  <Lottie
                    animationData={starfallAnimation}
                    loop={true}
                    className="absolute inset-0 w-full h-full"
                  />
                  <Lottie
                    animationData={checkmarkAnimation}
                    loop={false}
                    className="relative w-20 h-20"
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
              </div>

              <div className={styles.bookingMainContent}>
                <div className={styles.bookingDetails}>
                  {/* Special Request Form (if not submitted) */}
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
                                    buttonClassName={styles.timePickerButton}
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

                  {/* Stay Summary (reused component) */}
                  <BookingDetailsStaySummary
                    checkInDate={summary?.checkInDate}
                    checkOutDate={summary?.checkOutDate}
                    stayNights={summary?.stayNights || 0}
                    totalGuests={summary?.totalGuests || 0}
                    units={summary?.units || []}
                  />
                  {/* Submitted Special Requests Summary */}
                  {isSpecialRequestSubmitted && submittedRequests && (
                    <div className={styles.deafultCard}>
                      <SpecialRequestsSummary
                        specialRequests={submittedRequests}
                      />
                    </div>
                  )}

                  {/* Pricing Summary Card */}
                  {confirmationDetails && (
                    <PricingSummaryCard
                      booking={confirmationDetails}
                      paymentUrl={paymentUrl}
                      paymentMessage={paymentMessage}
                      paymentType={paymentType}
                    />
                  )}
                  {/* Actions (Update Guest Info, Waiver, Print Receipt) */}
                  <BookingDetailsActions
                    bookingId={resolvedBookingId}
                    onUpdateGuestInfo={handleLinkGuestInfo}
                    checkInDate={checkInDate}
                    checkOutDate={checkOutDate}
                    bookingCode={bookingCodeDisplay}
                  />

                  {/* Important Information */}
                  <ImportantInformation />
                </div>
              </div>

              {/* View Booking Details button for logged-in users */}
              {isLoggedIn && (
                <div className={cn(styles.btnWrapper, "mt-8")}>
                  <CTAButtonV2
                    text={
                      isRedirecting ? "Redirecting..." : "View Booking Details"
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
        <BookingDetailsPageShell
          variant={BookingDetailsPageVariant.Confirmation}
          pagerClassName="max-md:!mt-30"
        />
      }
    >
      <BookingConfirmationContent />
    </Suspense>
  );
}
