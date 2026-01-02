"use client";

import React, { useState } from "react";
import { amenitiesData } from "../../../data/amenitiesData";
import { SectionChevronIcon } from "@/components/icons/SectionChevronIcon";
import {
  AirConditioningIcon,
  HeatIcon,
  CeilingFanIcon,
  ElectricityIcon,
  WifiIcon,
  OneKingBedIcon,
  MicrowaveIcon,
  TVIcon,
  PrivateShowerIcon,
  MiniFridgeIcon,
  CableIcon,
  PrivateBathroomIcon,
} from "@/components/icons/amenities";
import styles from "@/styles/scss/Checkout.module.scss";

// Type for icon components
type IconComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>;

// Icon mapping for amenities
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const amenityIconMap: Record<string, IconComponent> = {
  AirConditioning: AirConditioningIcon,
  Heat: HeatIcon,
  CeilingFan: CeilingFanIcon,
  Electricity: ElectricityIcon,
  Wifi: WifiIcon,
  OneKingBed: OneKingBedIcon,
  PrivateBathroom: PrivateBathroomIcon,
  Microwave: MicrowaveIcon,
  TV: TVIcon,
  PrivateShower: PrivateShowerIcon,
  MiniFridge: MiniFridgeIcon,
  Cable: CableIcon,
};

const Amenities: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const activeCabin = amenitiesData[activeTab] || amenitiesData[0];

  return (
    <>
      <hr className={styles.sectionDivider} />
      <div className={styles.sectionTitleWithIcon}>
        <SectionChevronIcon />
        <span>Amenities at your Cabins</span>
      </div>

      <div className={styles.amenitiesTabsContainer}>
        {amenitiesData.map((cabin, index) => (
          <button
            key={index}
            className={`${styles.amenitiesTab} ${
              index === activeTab ? styles.amenitiesTabActive : ""
            }`}
            onClick={() => setActiveTab(index)}
          >
            {cabin.cabinName}
          </button>
        ))}
      </div>

      <div className={styles.amenitiesCategoriesContainer}>
        {activeCabin?.categories.map((category, index) => {
          return (
            <div key={index} className={styles.amenityCategoryColumn}>
              <div className={styles.amenityCategoryTitle}>
                <span>{category.categoryName}</span>
              </div>
              <div className={styles.amenitiesList}>
                {category.amenities.map((amenity, i) => {
                  const AmenityIcon = amenity.iconKey
                    ? amenityIconMap[amenity.iconKey] || null
                    : null;
                  return (
                    <div key={i} className={styles.amenityItem}>
                      {AmenityIcon ? (
                        <AmenityIcon className={styles.amenityItemIcon} />
                      ) : (
                        <div className={styles.amenityItemIcon}></div>
                      )}
                      <span>{amenity.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Amenities;
