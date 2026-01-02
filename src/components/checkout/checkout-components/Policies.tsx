import React from "react";
import { policiesData } from "../../../../data/policiesData";
import { SectionChevronIcon } from "@/components/icons/SectionChevronIcon";
import styles from "@/styles/scss/Checkout.module.scss";

const Policies: React.FC = () => {
  const { checkInOut } = policiesData;

  return (
    <>
      <hr className={styles.sectionDivider} />
      <div className={styles.sectionTitleWithIcon}>
        <SectionChevronIcon />
        <span>Check-In and Check-Out Policies</span>
      </div>
      <ul className={styles.checkInOutList}>
        {checkInOut.map((policy, index) => (
          <li key={index} className={styles.checkInOutItem}>
            {policy.label}: {policy.time}
          </li>
        ))}
      </ul>

      <hr className={styles.sectionDivider} />
      <div className={styles.sectionTitleWithIcon}>
        <SectionChevronIcon />
        <span>Property and Cancellation Policies</span>
      </div>
      <div className={styles.cancellationPolicySection}>
        <div className={styles.cancellationPolicyTitle}>
          Cancellation Policies
        </div>
        <div className={styles.cancellationPolicyContent}>
          Policies are rate-dependent:
        </div>
        <div className={styles.cancellationPolicyTitle}>
          Standard Rate (non-refundable):
        </div>
        <div className={styles.cancellationPolicyContent}>
          Cancel greater than 30 days from check-in to receive a credit towards
          a future stay. No credit or refund for cancellations less than or
          equal to 30 days from check-in.
        </div>
        <div className={styles.cancellationPolicyTitle}>
          Flexible Rate (Refundable):
        </div>
        <div className={styles.cancellationPolicyContent}>
          Cancel greater than 14 days before arrival for a full refund. No
          refunds or credits for cancellations within 14 days of arrival.
        </div>
        <div className={styles.cancellationNoteContent}>
          <span className={styles.cancellationPolicyTitle}>Note:</span> For any
          refunds issued, we retain a 3.5% processing fee.
        </div>
      </div>
    </>
  );
};

export default Policies;
