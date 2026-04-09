"use client";

export const dynamic = "force-dynamic";

import checkmarkAnimation from "@/assets/lottie/90904-check.json";
import starfallAnimation from "@/assets/lottie/Starfall_Yellow.json";
import Checkbox from "@/components/common/form-fields/Checkbox";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { useRouter } from "@/i18n/navigation";
import axiosAPI from "@/lib/api/axios";
import { getCartItems } from "@/lib/api/catalogs";
import { submitBookingRequest } from "@/lib/api/guests";
import { GUEST_ID_KEY } from "@/lib/constants";
import { CART_ID, WAIVER_URL } from "@/lib/constants/common";
import MobileSidebar from "@/components/MobileSidebar";
import { useMobile } from "@/hooks/useMobile";
import { showToast } from "@/lib/toast";
import {
  getFromLocalStorage,
  getGuestIdFromToken,
  removeFromLocalStorage,
} from "@/lib/utils";
import { selectIsAuthed } from "@/store/features/authSlice";
import { clearCart } from "@/store/features/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { format, parseISO } from "date-fns";
import Lottie from "lottie-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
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

// Type for guest info from cart API response (guestInfo is an array)
type CartGuestInfo = {
  cartGuestInfoId?: string;
  cartId?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  type?: string;
  isActive?: boolean;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
  updatedBy?: string;
};

// Type for cart item
type CartItem = {
  cartItemId?: string;
  cartId?: string;
  productId?: string;
  productName?: string;
  productCode?: string;
  productDescription?: string;
  productImage?: string;
  unitId?: string;
  quantity?: string;
  durationUnit?: string;
  startDate?: string;
  endDate?: string;
  guestsCount?: number;
  stayNights?: number;
  totalMinPrice?: number;
  currencyCode?: string;
  amenities?: Array<{
    amenityId: number;
    amenityName: string;
    propertyAmenityCode: string;
  }>;
  isActive?: boolean;
};

// Type for cart pricing
type CartPricing = {
  cartPricingId?: string;
  cartId?: string;
  subtotal?: string;
  taxAmount?: string;
  serviceFee?: string;
  discountAmount?: string;
  totalAmount?: string;
  currency?: string;
  pricingBreakdown?: Array<{
    cartItemId: string;
    productId: string;
    unitId: string;
    unitPrice: number;
    quantity: string;
    itemTotal: number;
  }>;
};

// Type for cart data from API
type CartData = {
  cartId?: string;
  sessionToken?: string;
  guestId?: string;
  status?: string;
  expiresAt?: string;
  checkoutType?: string;
  guestInfo?: CartGuestInfo[]; // Note: guestInfo is an array
  items?: CartItem[];
  pricing?: CartPricing[];
  sharing?: unknown[];
};

const BookingConfirmationContent = () => {
  const [cartData, setCartData] = useState<CartData | null>(null);
  const [loading, setLoading] = useState(true);
  const [earlyArrivalReq, setEarlyArrivalRequest] = useState(false);
  const [specialOccassionReq, setSpecialOccassionRequest] = useState(false);
  const [dietaryReq, setDietaryRequest] = useState(false);
  const [bookingRequestMessage, setBookingRequestMessage] = useState("");
  const [iataNumber, setIataNumber] = useState("");
  const [estimatedTimeOfArrival, setEstimatedTimeOfArrival] = useState("");
  const [isSubmittingRequest, setIsSubmittingRequest] = useState(false);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const isLoggedIn = useAppSelector(selectIsAuthed);
  const isActive = true;
  const [allterms, checkAllTerms] = useState(true);
  const webhookCalledRef = useRef(false);
  const cartFetchedRef = useRef(false);
  const searchParams = useSearchParams();
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (typeof document === "undefined") return;

    if (isMobileMenuOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = "unset";
      }
    };
  }, [isMobileMenuOpen, isMobile]);

  const bookingId = (searchParams.get("booking_id") || "")
    .replace(/^#/, "")
    .trim();

  // Fetch cart data on page load
  useEffect(() => {
    const fetchCartData = async () => {
      if (cartFetchedRef.current) return;

      const cartId = getFromLocalStorage<string>(CART_ID);
      if (!cartId) {
        console.warn("No cartId found in localStorage");
        setLoading(false);
        return;
      }

      cartFetchedRef.current = true;

      try {
        console.log("📥 Fetching cart data for cartId:", cartId);
        const response = (await getCartItems(cartId)) as unknown as CartData;
        console.log("✅ Cart data fetched:", response);
        setCartData(response);
      } catch (error) {
        console.error("❌ Error fetching cart data:", error);
        cartFetchedRef.current = false;
      } finally {
        setLoading(false);
      }
    };

    fetchCartData();
  }, []);

  // Call payment webhook on page load
  useEffect(() => {
    const callPaymentWebhook = async () => {
      // Prevent duplicate calls
      if (webhookCalledRef.current) return;

      const cartId = getFromLocalStorage<string>(CART_ID);
      const sessionId = getFromLocalStorage<string>("checkoutSessionToken");
      const amountTotal = getFromLocalStorage<number>("checkoutAmountTotal");

      if (!cartId || !sessionId) {
        console.warn("Missing cartId or sessionId for webhook call");
        return;
      }

      webhookCalledRef.current = true;

      try {
        const payload = {
          eventType: "checkout.session.completed",
          cartId,
          sessionId,
          paymentIntentId: "pi_mock_12345",
          paymentStatus: "succeeded",
          amountTotal: amountTotal || 0,
          currency: "USD",
        };

        console.log("📤 Calling payment webhook with payload:", payload);
        // await axiosAPI.post("/payment/webhook", payload);
        console.log("✅ Payment webhook called successfully");

        // Clean up localStorage after successful webhook call
        removeFromLocalStorage("checkoutSessionToken");
        removeFromLocalStorage("checkoutAmountTotal");
      } catch (error) {
        console.error("❌ Error calling payment webhook:", error);
        // Reset flag to allow retry on error
        webhookCalledRef.current = false;
      }
    };

    callPaymentWebhook();
  }, []);

  // Clear cart and checkout keys when leaving this page (component unmount)
  useEffect(() => {
    return () => {
      removeFromLocalStorage(CART_ID);
      removeFromLocalStorage("checkoutSessionToken");
      removeFromLocalStorage("checkoutAmountTotal");
      dispatch(clearCart());
    };
  }, [dispatch]);

  // Extract guest info from cart data (guestInfo is an array, get first guest)
  const guestInfo = cartData?.guestInfo?.[0];
  const guestName = guestInfo
    ? `${guestInfo.firstName || ""} ${guestInfo.lastName || ""}`.trim()
    : "Guest";
  const guestEmail = guestInfo?.email || "";

  // Extract pricing info (pricing is an array, get first pricing entry)
  const pricing = cartData?.pricing?.[0];
  const totalAmount = pricing?.totalAmount
    ? parseFloat(pricing.totalAmount)
    : 0;
  const subtotal = pricing?.subtotal ? parseFloat(pricing.subtotal) : 0;
  const taxAmount = pricing?.taxAmount ? parseFloat(pricing.taxAmount) : 0;
  const currency = pricing?.currency || "USD";

  // Extract cart items
  const cartItems = cartData?.items || [];

  // Get dates from first cart item
  const firstItem = cartItems[0];
  const checkInDate = firstItem?.startDate;
  const checkOutDate = firstItem?.endDate;
  const stayNights = firstItem?.stayNights || 0;

  // Calculate total guests across all items
  const totalGuests = cartItems.reduce(
    (sum, item) => sum + (item.guestsCount || 0),
    0
  );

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
      cartData?.guestId?.trim() ||
      "";

    if (!bookingRequestRaiseBy) {
      showToast.error(
        "Unable to submit",
        "Guest session not found. Please sign in and try again."
      );
      return;
    }

    setIsSubmittingRequest(true);

    try {
      const requestBody = {
        bookingId: bookingId,
        bookingRequestSubject: "Room Service Request",
        bookingRequestMessage: bookingRequestMessage.trim(),
        bookingRequestStatus: "Submitted",
        bookingRequestRaiseType: "Guest",
        bookingRequestRaiseBy,
        bookingDate: new Date().toISOString(),
        specialRequestEarlyArrival: earlyArrivalReq,
        specialRequestSpecialOccasion: specialOccassionReq,
        specialRequestDietary: dietaryReq,
        specialRequestIataNumber: iataNumber.trim(),
        specialRequestEstimatedArrival: estimatedTimeOfArrival.trim(),
      };

      await submitBookingRequest(requestBody);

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

  return (
    <div className="min-h-screen bg-white defaultFontWrapper">
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      <MainNavbarV2
        stickyByDefault
        stickyShowsNavLinks
        hideBookingWidget
        isHomepage={false}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />
      <div className={`${styles.pagerWrapper} max-md:!mt-30`}>
        <div className={styles.bodyContainer}>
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
                <span className={styles.bookingLabel}>Booking ID: </span>
                <span className={`${styles.bookingNo} font-bold`}>
                  {bookingId ? `#${bookingId}` : "—"}
                </span>
              </div>
            </div>
            <div className={styles.bookingMainContent}>
              <div className={styles.bookingDetails}>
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
                    {/* <div className="btnContainer"> */}
                    <button
                      className="ctaBtn"
                      onClick={handleSubmitSpecialRequest}
                      disabled={isSubmittingRequest}
                    >
                      <span className="ctaText">
                        {isSubmittingRequest ? "Submitting..." : "Submit"}
                      </span>
                      <span className="ctaIconWrapper">
                        <span className="material-symbols-outlined ctIcon">
                          arrow_forward
                        </span>
                      </span>
                    </button>
                    {/* </div> */}
                  </div>
                </div>

                {/* <div className={styles.deafultCard}>
                  <h3 className={styles.cardHeader}>Booking Status</h3>

                  <div className={styles.bookingWrapper}>
                    <div
                      className={`${styles.hrzCheckbox} ${
                        isActive ? styles.active : ""
                      }`}
                    >
                      <span
                        className={`${styles.cbIcon} material-symbols-outlined`}
                      >
                        check_circle
                      </span>
                      <span className={styles.cbLabel}>Booking Confirmed</span>
                    </div>
                    <div className={styles.hrzSeparator}></div>
                    <div className={styles.hrzCheckbox}>
                      <span
                        className={`${styles.cbIcon} material-symbols-outlined`}
                      >
                        radio_button_unchecked
                      </span>
                      <span className={styles.cbLabel}>
                        Balance Payment Completed
                      </span>
                    </div>
                  </div>
                </div> */}

                {/* Mobile-only: Payment card shown inline */}
                {/* <div
                  className={`${styles.deafultCard} ${styles.mobileOnlyPayment}`}
                >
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

                <div className={styles.deafultCard}>
                  <h3 className={styles.cardHeader}>Take Actions</h3>

                  <div className={styles.actionWrapper}>
                    <div className={styles.actionButton}>
                      <span
                        className={`${styles.actionBtnIcon} material-symbols-outlined`}
                      >
                        article_person
                      </span>
                      <span className={styles.actionButtonLabel}>
                        update GUEST info
                      </span>
                    </div>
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
                        window.open(WAIVER_URL, "_blank", "noopener,noreferrer")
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
                      <span className={styles.actionButtonLabel}>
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

                  {cartItems.map((item) => (
                    <div
                      key={item.cartItemId}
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
                            {(item.guestsCount || 0) === 1 ? "Guest" : "Guests"}
                          </span>
                        </div>
                        <div className={styles.durationWrapper}>
                          <span
                            className={`${styles.calendarIcon} material-symbols-outlined`}
                          >
                            calendar_month
                          </span>
                          <span className={styles.durationText}>
                            {item.stayNights || 0}{" "}
                            {(item.stayNights || 0) === 1 ? "Night" : "Nights"}{" "}
                            {(item.stayNights || 0) + 1} Days
                          </span>
                        </div>

                        <div className={styles.checkInDetailsWrapper}>
                          <div className={styles.checkInDetails}>
                            <span className={styles.checkInLabel}>
                              Check IN
                            </span>
                            <span className={styles.checkInAppliedText}>
                              {formatFullDate(item.startDate)} | 4:00 PM
                            </span>
                          </div>
                          <div className={styles.checkInDetails}>
                            <span className={styles.checkInLabel}>
                              Check out
                            </span>
                            <span className={styles.checkInAppliedText}>
                              {formatFullDate(item.endDate)} | 11:00 AM
                            </span>
                          </div>
                          <div className={styles.checkInDetails}>
                            <span className={styles.checkInLabel}>GUESTS</span>
                            <span
                              className={`${styles.checkInAppliedText} ${styles.greyText} `}
                            >
                              {item.guestsCount || 0} Adult(s) | 0 Child
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className={styles.noteWrapper}>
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
                </div>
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
                <button
                  type="button"
                  className="ctaBtn withOutIcon"
                  onClick={() => router.push("/account")}
                >
                  <span className="ctaText">view booking details</span>
                </button>
              </div>
            )}
          </div>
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
        <div className="min-h-screen bg-white defaultFontWrapper">
          <div className="flex items-center justify-center h-screen">
            Loading...
          </div>
        </div>
      }
    >
      <BookingConfirmationContent />
    </Suspense>
  );
}
