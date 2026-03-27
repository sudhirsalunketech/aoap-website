import styles from "@/styles/scss/cabindetails.module.scss";
import React from "react";
import CabinAmenities from "./CabinAmenities";
import CabinDescription from "./CabinDescription";
const CabinsDetails = () => {
  return (
    <>
      <section id="about" className={styles["cabin-scroll"]}>
        <CabinDescription />
        <div id="amenities" className={styles["cabin-scroll"]}>
          <CabinAmenities />
        </div>
      </section>
    </>
  );
};

export default CabinsDetails;
