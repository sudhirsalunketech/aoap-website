import { SectionChevronIcon } from "@/components/icons/SectionChevronIcon";
import styles from "@/styles/scss/Checkout.module.scss";
import React, { useState } from "react";
import { createPortal } from "react-dom";

const Terms: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <hr className={styles.sectionDivider} />
      <div className={styles.sectionTitleWithIcon}>
        <SectionChevronIcon />
        <span>Terms and Conditions</span>
      </div>
      <div className={styles.termsContent}>
        <div style={{ marginBottom: "1rem" }}>
          <strong>AOAP TERMS AND CONDITIONS</strong>
        </div>
        <div style={{ marginBottom: "1rem" }}>
          Please read these terms carefully before booking. Guests may also be
          referred to as &quot;you&quot; or &quot;user&quot; throughout these
          terms. AOAP may be referred to as &quot;us&quot;, &quot;we&quot;,
          &quot;our&quot;.
        </div>
      </div>
      <button
        className={styles.termsReadMoreButton}
        type="button"
        onClick={() => setIsOpen(true)}
      >
        Read More
      </button>

      {isOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className={styles.termsModalOverlay}
            onClick={() => setIsOpen(false)}
          >
            <div
              className={styles.termsModal}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={styles.termsModalHeader}>
                <h2 className={styles.termsModalTitle}>
                  AOAP Terms and Conditions
                </h2>
                <button
                  type="button"
                  className={styles.termsModalClose}
                  onClick={() => setIsOpen(false)}
                  aria-label="Close"
                >
                  ×
                </button>
              </div>

              <div className={styles.termsModalBody}>
                <p>
                  Please read these terms carefully before booking. Guests may
                  also be referred to as &quot;you&quot; or &quot;user&quot;
                  throughout these terms. AOAP may be referred to as
                  &quot;us&quot;, &quot;we&quot;, &quot;our&quot;.
                </p>

                <p>
                  <strong>Our Approach</strong>
                </p>
                <p>
                  Stay Onera emphasizes privacy, comfort, and simplicity. With
                  no front desk or traditional check{"\u2011"}in / check
                  {"\u2011"}out process, our minimal{"\u2011"}staff model
                  enhances your sense of seclusion. If you need anything,
                  we&apos;re just a call away.
                </p>

                <p>
                  <strong>Age Requirement</strong>
                </p>
                <p>
                  You must be at least 21 years old to make a reservation. We
                  are not liable for any problems resulting from age
                  misrepresentation.
                </p>

                <p>
                  <strong>Cancellation Policies</strong>
                </p>
                <p>Policies are rate{"\u2011"}dependent:</p>

                <p>
                  <strong>Standard Rate (non{"\u2011"}refundable):</strong>{" "}
                  Cancel greater than 30 days from check{"\u2011"}in to receive
                  a credit towards a future stay. No credit or refund for
                  cancellations less than or equal to 30 days from check
                  {"\u2011"}in.
                </p>

                <p>
                  <strong>Flexible Rate (refundable):</strong> Cancel greater
                  than 14 days before arrival for a full refund. No refunds or
                  credits for cancellations within 14 days of arrival.
                </p>

                <p>
                  <strong>Refunds</strong>
                </p>
                <p>
                  If any issues arise during your stay and we agree in writing
                  to a refund or discount, you waive the right to file a
                  chargeback. Such an agreement constitutes full resolution of
                  the issue.
                </p>

                <p>
                  For cancellations of experiences or add{"\u2011"}ons booked
                  through us or partners, please contact the experience host
                  directly. We are not responsible for refunds on third
                  {"\u2011"}party experiences.
                </p>

                <p>
                  Stay Onera is not responsible for, and no refunds will be
                  issued due to, events beyond our control, including but not
                  limited to: natural disasters, severe weather, power outages,
                  fire, pandemics, government restrictions, travel bans, war,
                  terrorism, civil unrest, personal emergencies, illness,
                  injury, or death (whether of the guest or related parties).
                  These occurrences do not constitute valid grounds for
                  cancellation or refund under any circumstances.
                </p>

                <p>
                  <strong>Note:</strong> For any refunds issued, we retain a
                  3.5% processing fee.
                </p>

                <p>
                  <strong>Pets</strong>
                </p>
                <p>
                  One dog is allowed per unit for an additional $95 fee per
                  reservation.If you have questions on this policy, please call
                  +1 512{"\u2011"}777{"\u2011"}1455.
                </p>

                <p>
                  <strong>
                    Check{"\u2011"}In/Check{"\u2011"}Out
                  </strong>
                </p>
                <p>
                  Check{"\u2011"}in: After 3:00 PM CST
                  <br />
                  Check{"\u2011"}out: By 11:00 AM CST.
                </p>

                <p>
                  <strong>Facilities</strong>
                </p>
                <p>
                  Events / parties require prior approval. Noise levels must be
                  reduced after 9:00 PM CST per Fredericksburg ordinance.
                  Failure to comply after two warnings may result in eviction or
                  charges.
                </p>

                <p>
                  <strong>Liability &amp; Indemnification</strong>
                </p>
                <p>
                  You agree to indemnify us from claims arising from your use of
                  our services and property. We are not liable for damages
                  resulting from the misuse of our website or services.
                </p>

                <p>
                  <strong>Marketing Communications</strong>
                </p>
                <p>
                  By booking, you consent to receive updates and offers via SMS
                  or email. You may opt out at any time. We do not share opt
                  {"\u2011"}in data with third parties.
                </p>

                <p>
                  <strong>Lost or Damaged Items</strong>
                </p>
                <p>
                  We are not responsible for accidents, injuries, or lost items.
                  Found items may be returned at your expense. We are not liable
                  for damage to guest property due to misuse, wildlife, weather,
                  or other causes.
                </p>

                <p>
                  <strong>Pricing</strong>
                </p>
                <p>
                  Rates vary by season and demand. Prices are fixed at the time
                  of booking and are not subject to adjustment.
                </p>

                <p>
                  <strong>Damage &amp; Smoking</strong>
                </p>
                <p>
                  Guests are liable for any property damage they may directly or
                  indirectly cause. Affixing items to surfaces is prohibited
                  without prior approval. A $500 fee applies for smoking
                  indoors.
                </p>

                <p>
                  <strong>Wildlife</strong>
                </p>
                <p>
                  Do not feed wildlife. We are not responsible for injury,
                  illness, or allergies resulting from animal interactions.
                </p>

                <p>
                  <strong>Illegal Substances</strong>
                </p>
                <p>
                  Use or possession of illegal substances is prohibited.
                  Violations result in immediate eviction and law enforcement
                  notification.
                </p>

                <p>
                  <strong>Governing Law</strong>
                </p>
                <p>
                  By using this website, you agree that all terms and any
                  disputes are governed by the laws of Gillespie County, the
                  State of Texas, and the United States, without regard to
                  conflict of law principles.
                </p>
              </div>

              <div className={styles.termsModalFooter}>
                <button
                  type="button"
                  className={styles.termsModalConfirmButton}
                  onClick={() => setIsOpen(false)}
                >
                  I understand
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default Terms;
