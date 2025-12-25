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
  PrivateBathroomIcon,
  MicrowaveIcon,
  TVIcon,
  PrivateShowerIcon,
  MiniFridgeIcon,
  CableIcon,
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

      {activeCabin?.categories.map((category, index) => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const categoryIconMap: Record<string, IconComponent> = {
          Essentials: AirConditioningIcon,
          Specials: PrivateBathroomIcon,
        };
        const CategoryIcon = categoryIconMap[category.categoryName] || null;

        return (
          <div key={index} style={{ marginBottom: "1.5rem" }}>
            <div className={styles.amenityCategoryTitle}>
              {CategoryIcon && (
                <CategoryIcon className={styles.amenityCategoryIcon} />
              )}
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
    </>
  );
};

export default Amenities;
