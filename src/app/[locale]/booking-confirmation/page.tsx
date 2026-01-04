"use client";

export const dynamic = "force-dynamic";

import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import WhiteHeader from "@/components/common/WhiteHeader";
import Footer from "@/components/ui/Footer";
import styles from "./page.module.scss";
import Checkbox from "@/components/common/form-fields/Checkbox";
import { useState, Suspense, useEffect, useRef } from "react";
import { useAppSelector } from "@/store/hooks";
import { selectGuestInfo } from "@/store/features/guestSlice";
import { getFromLocalStorage, removeFromLocalStorage } from "@/lib/utils";
import axiosAPI from "@/lib/api/axios";

const BookingConfirmationContent = () => {
  const guestInfo = useAppSelector(selectGuestInfo);
  const [earlyArrivalReq, setEarlyArrivalRequest] = useState(true);
  const [specialOccassionReq, setSpecialOccassionRequest] = useState(true);
  const [dietaryReq, setDietaryRequest] = useState(true);
  const isActive = true;
  const [allterms, checkAllTerms] = useState(true);
  const webhookCalledRef = useRef(false);

  // Call payment webhook on page load
  useEffect(() => {
    const callPaymentWebhook = async () => {
      // Prevent duplicate calls
      if (webhookCalledRef.current) return;

      const cartId = getFromLocalStorage<string>("cartId");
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
        await axiosAPI.post("/payment/webhook", payload);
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

  // Get guest name and email from Redux
  const guestName = guestInfo
    ? `${guestInfo.firstName} ${guestInfo.lastName}`.trim()
    : "Guest";
  const guestEmail = guestInfo?.email || "";
  return (
    <div className="min-h-screen bg-white defaultFontWrapper">
      <WhiteHeader showNavigationSearch={false} />
      <div className={styles.pagerWrapper}>
        <div className={styles.bodyContainer}>
          <div className={styles.bookingParentWrapper}>
            <div className={styles.bookingHeaderWrapper}>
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
                  #2145638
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
                      label="Special Occassion"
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
                          <textarea id="w3review" name="w3review" />
                        </div>
                      </div>
                      <div className={styles.inputWrappers}>
                        <div className={styles.innerWrapper}>
                          <span className={styles.memorableSubLabel}>
                            IATA #
                          </span>
                          <input
                            type="text"
                            required
                            className={styles.input}
                          />
                        </div>
                        <div className={styles.innerWrapper}>
                          <span className={styles.memorableSubLabel}>
                            Estimated Time of Arrival
                          </span>
                          <input
                            type="text"
                            required
                            className={styles.input}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className={styles.btnWrapper}>
                    {/* <div className="btnContainer"> */}
                    <button className="ctaBtn">
                      <span className="ctaText">Submit</span>
                      <span className="ctaIconWrapper">
                        <span className="material-symbols-outlined ctIcon">
                          arrow_forward
                        </span>
                      </span>
                    </button>
                    {/* </div> */}
                  </div>
                </div>

                <div className={styles.deafultCard}>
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
                </div>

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
                    <div className={styles.actionButton}>
                      <span
                        className={`${styles.actionBtnIcon} material-symbols-outlined`}
                      >
                        upload
                      </span>
                      <span className={styles.actionButtonLabel}>
                        upload documents
                      </span>
                    </div>
                    <div className={styles.actionButton}>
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
                        Fri, Nov 7 - Tue, Nov 10
                      </div>
                      <div className={styles.stayDetails}>3 Nights</div>
                    </div>
                    <div className={styles.guestCounts}>
                      <div className={styles.countText}>For 16 Guests</div>
                    </div>
                  </div>

                  <div className={styles.guestAccomadationWrapper}>
                    <div className={styles.accomadationImage}>
                      <div className={styles.allInclusive}>
                        <div className={styles.inclusiveTxt}>
                          All <br /> Inclusive
                        </div>
                      </div>
                    </div>
                    <div className={styles.accomadationDetails}>
                      <div className={styles.detailHeader}>
                        Trackside Bunk House
                      </div>
                      <div className={styles.groupWrapper}>
                        <span
                          className={`${styles.actionBtnIcon} material-symbols-outlined`}
                        >
                          groups_2
                        </span>
                        <span className={styles.guestTxt}>
                          Booked for 12 Guests
                        </span>
                      </div>
                      <div className={styles.durationWrapper}>
                        <span
                          className={`${styles.calendarIcon} material-symbols-outlined`}
                        >
                          calendar_month
                        </span>
                        <span className={styles.durationText}>
                          3 Nights 4 Days
                        </span>
                      </div>

                      <div className={styles.checkInDetailsWrapper}>
                        <div className={styles.checkInDetails}>
                          <span className={styles.checkInLabel}>Check IN</span>
                          <span className={styles.checkInAppliedText}>
                            Fri, Nov 7, 2025 | 4:00 PM
                          </span>
                        </div>
                        <div className={styles.checkInDetails}>
                          <span className={styles.checkInLabel}>Check out</span>
                          <span className={styles.checkInAppliedText}>
                            Tue, Nov 10, 2025 | 11:00 AM
                          </span>
                        </div>
                        <div className={styles.checkInDetails}>
                          <span className={styles.checkInLabel}>GUESTS</span>
                          <span
                            className={`${styles.checkInAppliedText} ${styles.greyText} `}
                          >
                            12 Adult(s) | 0 Child
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={styles.guestAccomadationWrapper}>
                    <div className={styles.accomadationImage}>
                      <div className={styles.allInclusive}>
                        <div className={styles.inclusiveTxt}>
                          All <br /> Inclusive
                        </div>
                      </div>
                    </div>
                    <div className={styles.accomadationDetails}>
                      <div className={styles.detailHeader}>
                        Blue Duplex D Cabin - D3
                      </div>
                      <div className={styles.groupWrapper}>
                        <span
                          className={`${styles.actionBtnIcon} material-symbols-outlined`}
                        >
                          groups_2
                        </span>
                        <span className={styles.guestTxt}>
                          Booked for 12 Guests
                        </span>
                      </div>
                      <div className={styles.durationWrapper}>
                        <span
                          className={`${styles.calendarIcon} material-symbols-outlined`}
                        >
                          calendar_month
                        </span>
                        <span className={styles.durationText}>
                          3 Nights 4 Days
                        </span>
                      </div>

                      <div className={styles.checkInDetailsWrapper}>
                        <div className={styles.checkInDetails}>
                          <span className={styles.checkInLabel}>Check IN</span>
                          <span className={styles.checkInAppliedText}>
                            Fri, Nov 7, 2025 | 4:00 PM
                          </span>
                        </div>
                        <div className={styles.checkInDetails}>
                          <span className={styles.checkInLabel}>Check out</span>
                          <span className={styles.checkInAppliedText}>
                            Tue, Nov 10, 2025 | 11:00 AM
                          </span>
                        </div>
                        <div className={styles.checkInDetails}>
                          <span className={styles.checkInLabel}>GUESTS</span>
                          <span
                            className={`${styles.checkInAppliedText} ${styles.greyText} `}
                          >
                            12 Adult(s) | 0 Child
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className={styles.guestAccomadationWrapper}>
                    <div className={styles.accomadationImage}>
                      <div className={styles.allInclusive}>
                        <div className={styles.inclusiveTxt}>
                          All <br /> Inclusive
                        </div>
                      </div>
                    </div>
                    <div className={styles.accomadationDetails}>
                      <div className={styles.detailHeader}>
                        Polaris RZR 4-Seater
                      </div>
                      <div className={styles.checkInDetails}>
                        <span className={styles.qtyText}>QTY : 4</span>
                      </div>
                      <div className={styles.durationWrapper}>
                        <span
                          className={`${styles.calendarIcon} material-symbols-outlined`}
                        >
                          calendar_month
                        </span>
                        <span className={styles.durationText}>
                          3 Nights 4 Days
                        </span>
                      </div>
                    </div>
                  </div>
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
              <div className={styles.paymentSideBar}>
                <div className={styles.deafultCard}>
                  <div className={styles.paidWrapper}>
                    <h3 className={styles.paidHeader}>You have paid</h3>
                  </div>

                  <div className={styles.amountWraper}>
                    <div className={styles.depositeLabel}>Deposit Amount</div>
                    <div className={styles.depositeLabel}>$5,000.00</div>
                  </div>
                </div>
                <div className={styles.deafultCard}>
                  <div className={styles.paidWrapper}>
                    <h3 className={styles.paidHeader}>Balance to be paid</h3>
                  </div>

                  <div className={styles.amountWraper}>
                    <div className={styles.depositeLabel}>Full Amount</div>
                    <div className={styles.depositeLabel}>$15,232.00</div>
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
                      - $5,000.00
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
                      $10,232.00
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
                  {/* <div className="btnContainer"> */}
                  <button className="ctaBtn ctaBtnFull">
                    <span className="ctaText">Pay Now</span>
                    <span className="ctaIconWrapper">
                      <span className="material-symbols-outlined ctIcon">
                        arrow_forward
                      </span>
                    </span>
                  </button>
                  {/* </div> */}
                </div>
              </div>
            </div>
            <div className={styles.btnWrapper}>
              {/* <div className="btnContainer"> */}
              <button className="ctaBtn withOutIcon">
                <span className="ctaText">view booking details</span>
              </button>
              {/* </div> */}
            </div>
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
