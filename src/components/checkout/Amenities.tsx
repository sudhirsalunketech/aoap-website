"use client";

import React, { useState, useMemo } from "react";
import { amenitiesNameWithIcon } from "../../../data/amenitiesData";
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
import { useAppSelector } from "@/store/hooks";
import { selectCartItems } from "@/store/features/cartSlice";

// Type for icon components
type IconComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>;

// Icon mapping for amenities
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

// Map from API amenityName to static iconKey
// This handles naming differences (e.g. "Wi-Fi" from API vs "Wifi" in static data)
const amenityNameToIconKey: Record<string, string> = {
  "Air Conditioning": "AirConditioning",
  Heat: "Heat",
  "Ceiling Fan": "CeilingFan",
  Electricity: "Electricity",
  "Wi-Fi": "Wifi",
  Wifi: "Wifi",
  "One king bed": "OneKingBed",
  "Private Bathroom": "PrivateBathroom",
  "Private Shower": "PrivateShower",
  Microwave: "Microwave",
  "Mini Fridge": "MiniFridge",
  TV: "TV",
  Cable: "Cable",
};

// Build a lookup: amenityName (lowercase) -> categoryName from the static list
const staticAmenityToCategory: Record<string, string> = {};
for (const category of amenitiesNameWithIcon) {
  for (const amenity of category.amenities) {
    staticAmenityToCategory[amenity.name.toLowerCase()] = category.categoryName;
  }
}

type CartAmenity = {
  amenityId?: number;
  amenityName?: string;
  propertyAmenityCode?: string;
  propertyAmenityDescription?: string | null;
};

/**
 * Given the amenities array from a cart item, categorize them into
 * Essentials / Specials based on the static amenitiesNameWithIcon list.
 * Any amenity not in the static list goes into Essentials with a default icon.
 */
function buildCategories(apiAmenities: CartAmenity[]) {
  const essentials: { name: string; iconKey: string | undefined }[] = [];
  const specials: { name: string; iconKey: string | undefined }[] = [];

  for (const a of apiAmenities) {
    const name = a.amenityName || "";
    const category = staticAmenityToCategory[name.toLowerCase()];
    const iconKey = amenityNameToIconKey[name];

    const item = { name, iconKey };

    if (category === "Specials") {
      specials.push(item);
    } else {
      // Essentials or unknown → goes to Essentials
      essentials.push(item);
    }
  }

  const categories: {
    categoryName: string;
    amenities: { name: string; iconKey: string | undefined }[];
  }[] = [];

  if (essentials.length > 0) {
    categories.push({ categoryName: "Essentials", amenities: essentials });
  }
  if (specials.length > 0) {
    categories.push({ categoryName: "Specials", amenities: specials });
  }

  return categories;
}

const Amenities: React.FC = () => {
  const cartItems = useAppSelector(selectCartItems);
  const [activeTab, setActiveTab] = useState(0);

  // Use cart items if available
  const itemsToDisplay = cartItems.length > 0 ? cartItems : [];

  // Build categorized amenities per tab from API data
  const categorizedAmenities = useMemo(() => {
    return itemsToDisplay.map((item) => {
      const amenities = (item.amenities as CartAmenity[]) || [];
      return buildCategories(amenities);
    });
  }, [itemsToDisplay]);

  // Don't render if there are no cart items
  if (itemsToDisplay.length === 0) {
    return null;
  }

  const activeCategories = categorizedAmenities[activeTab] || [];

  return (
    <>
      <hr className={styles.sectionDivider} />
      <div className={styles.sectionTitleWithIcon}>
        <SectionChevronIcon />
        <span>Amenities at your Cabins</span>
      </div>

      <div
        className={`${styles.amenitiesTabsContainer} ${
          itemsToDisplay.length === 1 ? styles.amenitiesTabsContainerSingle : ""
        }`}
      >
        {itemsToDisplay.map((item, index) => {
          const productName = (item.productName as string) || "";
          const cartItemId = (item.cartItemId as string) || `item-${index}`;
          return (
            <button
              key={cartItemId}
              className={`${styles.amenitiesTab} ${
                index === activeTab ? styles.amenitiesTabActive : ""
              } ${itemsToDisplay.length === 1 ? styles.amenitiesTabSingle : ""}`}
              onClick={() => setActiveTab(index)}
            >
              {productName}
            </button>
          );
        })}
      </div>

      <div className={styles.amenitiesCategoriesContainer}>
        {activeCategories.map((category, index) => {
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
                        // Default icon for amenities not in the static list
                        <span
                          className={`material-symbols-outlined ${styles.amenityItemIcon}`}
                          style={{ fontSize: "20px" }}
                        >
                          check_circle
                        </span>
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
