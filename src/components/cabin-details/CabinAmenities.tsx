"use client";
import { AmenityIcon } from "@/components/icons/amenities";
import type { CabinDetailAmenity } from "@/lib/api/cabinDetails";
import styles from "@/styles/scss/cabindetails.module.scss";
import { amenitiesNameWithIcon } from "data/amenitiesData";
import { useMemo } from "react";

type CabinAmenitiesProps = {
  amenities?: CabinDetailAmenity[];
  description?: string;
};

const MAX_PER_SUBCOLUMN = 3;

// Build a lookup: amenityName (lowercase) -> categoryName from the static list
const staticAmenityToCategory: Record<string, string> = {};
for (const category of amenitiesNameWithIcon) {
  for (const amenity of category.amenities) {
    staticAmenityToCategory[amenity.name.toLowerCase()] = category.categoryName;
  }
}

function buildCategories(apiAmenities: CabinDetailAmenity[]) {
  const essentials: { name: string; code: string }[] = [];
  const specials: { name: string; code: string }[] = [];

  for (const a of apiAmenities) {
    const name = a.amenityName || "";
    const code = a.propertyAmenityCode || "";
    const category = staticAmenityToCategory[name.toLowerCase()];
    const item = { name, code };

    if (category === "Specials") specials.push(item);
    else essentials.push(item);
  }

  return { essentials, specials };
}

const CabinAmenities = ({
  amenities = [],
  description,
}: CabinAmenitiesProps) => {
  const { essentials, specials } = useMemo(
    () => buildCategories(Array.isArray(amenities) ? amenities : []),
    [amenities]
  );

  const renderTwoCols = (items: { name: string; code: string }[]) => {
    const left = items.slice(0, MAX_PER_SUBCOLUMN);
    const right = items.slice(MAX_PER_SUBCOLUMN, MAX_PER_SUBCOLUMN * 2);

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 mt-3 md:mt-3 gap-y-5 md:gap-y-4 gap-x-4 md:gap-x-8">
        <div className="space-y-5 md:space-y-4">
          {left.map((a, idx) => (
            <div key={`${a.code}-${idx}`} className="flex items-center gap-3">
              <AmenityIcon code={a.code} className="h-6 w-6 md:h-5 md:w-5" />
              <span className="text-sm md:text-sm font-medium">{a.name}</span>
            </div>
          ))}
        </div>
        <div className="space-y-5 md:space-y-4">
          {right.map((a, idx) => (
            <div key={`${a.code}-${idx}`} className="flex items-center gap-3">
              <AmenityIcon
                code={a.code}
                className="h-6 w-6 md:h-5 md:w-5 flex-shrink-0"
              />
              <span className="text-sm md:text-sm font-medium">{a.name}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section
      className="mt-6 md:mt-12 space-y-4 md:space-y-6 bg-white rounded-md shadow-sm p-4 md:p-4"
      id="amenities"
    >
      <h2 className={`${styles.sectionLabel} !text-xl md:!text-2xl`}>
        Amenities in this Cabin
      </h2>

      {description && (
        <p className="md:mt-0 mt-4 text-sm md:text-sm text-neutral-600 max-w-3xl">
          {description}
        </p>
      )}

      <section className="flex flex-col md:flex-row md:justify-between gap-6 md:gap-4 p-2 md:p-4">
        <div className="flex-1">
          <h3 className={`${styles.amenitiesHeading} !text-base md:!text-lg`}>
            Essentials
          </h3>
          {renderTwoCols(essentials)}
        </div>

        <div className="flex-1">
          <h3 className={`${styles.amenitiesHeading} !text-base md:!text-lg`}>
            Specials
          </h3>
          {renderTwoCols(specials)}
        </div>
      </section>
    </section>
  );
};

export default CabinAmenities;
