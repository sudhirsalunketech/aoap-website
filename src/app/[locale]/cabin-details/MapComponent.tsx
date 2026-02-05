import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";
import React from "react";
import mapImage from "../../../../public/images/cabin-images/cabin-map.png";

const MapComponent = () => {
  return (
    <>
      <div className="p-2 md:p-8 mt-4 md:mt-4" id="map">
        <h1
          className={`${styles.sectionLabel} !text-lg md:!text-2xl mb-3 md:mb-4`}
        >
          See this cabin on the Map
        </h1>
        <div className="rounded-lg overflow-hidden">
          <Image
            src={mapImage}
            alt="map image"
            className="w-full h-auto max-h-[300px] md:max-h-[634px] object-cover"
          />
        </div>
      </div>
    </>
  );
};

export default MapComponent;
