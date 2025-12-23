import React from "react";
import CabinAmenities from "./CabinAmenities";
import CabinDescription from "./CabinDescription";
const CabinsDetails = () => {
  return (
    <>
      <section id="about">
        <CabinDescription />
        <CabinAmenities />
      </section>
    </>
  );
};

export default CabinsDetails;
