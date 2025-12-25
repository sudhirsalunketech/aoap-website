import React from "react";
import { SectionChevronIcon } from "@/components/icons/SectionChevronIcon";
import styles from "@/styles/scss/Checkout.module.scss";

const Terms: React.FC = () => {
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
        <div>
          Lorem ipsum dolor sit amet consectetur. Sed sem lacus adipiscing at
          placerat. Neque mauris proin morbi in bibendum ac. Commodo enim leo
          eget enim vivamus. Tempus eu at rhoncus nullam sed. Lorem pharetra
          pulvinar iaculis amet scelerisque sed eu. Volutpat aliquet etiam
          gravida tellus nisi. Hac id tortor lectus viverra. Massa pulvinar
          pharetra vitae quis aliquam justo in odio. Dui penatibus morbi aliquet
          aenean.
        </div>
      </div>
      <button className={styles.termsReadMoreButton}>Read More</button>
    </>
  );
};

export default Terms;
