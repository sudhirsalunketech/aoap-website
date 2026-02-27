"use client";

import React, { useState, useMemo } from "react";
import { amenitiesNameWithIcon } from "../../../data/amenitiesData";
import { SectionChevronIcon } from "@/components/icons/SectionChevronIcon";
import { AmenityIcon } from "@/components/icons/amenities";
import styles from "@/styles/scss/Checkout.module.scss";
import { useAppSelector } from "@/store/hooks";
import { selectCartItems } from "@/store/features/cartSlice";

// Build a lookup: amenityName (lowercase) -> categoryName from the static list
const staticAmenityToCategory: Record<string, string> = {};
for (const category of amenitiesNameWithIcon) {
  for (const amenity of category.amenities) {
    staticAmenityToCategory[amenity.name.toLowerCase()] = category.categoryName;
  }
}

type CartAmenity = {
  amenityId?: number;
  code?: string;
  name?: string;
  description?: string | null;
  categoryId?: string;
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
  const essentials: { name: string; code: string }[] = [];
  const specials: { name: string; code: string }[] = [];

  for (const a of apiAmenities) {
    const name =
      a.amenityName ||
      a.name ||
      a.propertyAmenityDescription ||
      a.description ||
      "";
    const code = a.propertyAmenityCode || a.code || "";
    const category = staticAmenityToCategory[name.toLowerCase()];
    const item = { name, code };

    if (category === "Specials") {
      specials.push(item);
    } else {
      // Essentials or unknown → goes to Essentials
      essentials.push(item);
    }
  }

  const categories: {
    categoryName: string;
    amenities: { name: string; code: string }[];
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
                  return (
                    <div key={i} className={styles.amenityItem}>
                      <AmenityIcon
                        code={amenity.code}
                        className={styles.amenityItemIcon}
                      />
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
