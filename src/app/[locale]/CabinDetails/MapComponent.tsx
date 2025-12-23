import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";
import React from "react";
import mapImage from "../../../../public/images/cabin-images/cabin-map.png";

const MapComponent = () => {
  return (
    <>
      <div className="!p-8 !mt-4" id="map">
        <h1 className={`${styles.sectionLabel}`}>See this cabin on the Map</h1>
        <Image src={mapImage} alt="map image" height={634} />
      </div>
    </>
  );
};

export default MapComponent;
