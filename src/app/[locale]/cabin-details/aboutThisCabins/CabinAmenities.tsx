import { AMENITY_ICON_MAP, AmenityCode } from "@/config/amenityIconMap";
import styles from "@/styles/scss/cabindetails.module.scss";
import { cabinDetailsData } from "../../../../data/cabinDetailsData/cabinDetailsData";

const AmenitiesSection = () => {
  const { description, essentials, specials } = cabinDetailsData.amenities;

  const renderAmenities = (list: AmenityCode[]) =>
    list.map((code) => {
      const item = AMENITY_ICON_MAP[code];
      if (!item) return null;

      return (
        <div key={code} className="flex items-center gap-2 md:gap-3">
          <item.Icon className="h-4 w-4 md:h-5 md:w-5 text-amber-600 flex-shrink-0" />
          <span className="text-xs md:text-sm">{item.label}</span>
        </div>
      );
    });

  return (
    <section
      className="mt-6 md:mt-12 space-y-4 md:space-y-6 bg-white shadow-sm p-3 md:p-4"
      id="amenities"
    >
      <h2 className={`${styles.sectionLabel} !text-lg md:!text-2xl`}>
        Amenities in this Cabin
      </h2>

      <p className="text-xs md:text-sm text-neutral-600 max-w-3xl">
        {description}
      </p>

      {/* 
        Mobile: Stack sections vertically 
        Desktop: Side by side
      */}
      <section className="flex flex-col md:flex-row md:justify-between gap-6 md:gap-4 p-2 md:p-4">
        <div className="flex-1">
          <h3 className={`${styles.amenitiesHeading} !text-base md:!text-lg`}>
            Essentials
          </h3>
          <div className="grid grid-cols-2 mt-2 md:mt-3 gap-y-3 md:gap-y-4 gap-x-4 md:gap-x-8">
            {renderAmenities(essentials)}
          </div>
        </div>

        <div className="flex-1">
          <h3 className={`${styles.amenitiesHeading} !text-base md:!text-lg`}>
            Specials
          </h3>
          <div className="grid grid-cols-2 mt-2 md:mt-3 gap-y-3 md:gap-y-4 gap-x-4 md:gap-x-8">
            {renderAmenities(specials)}
          </div>
        </div>
      </section>
    </section>
  );
};

export default AmenitiesSection;
