import { AMENITY_ICON_MAP, AmenityCode } from "@/config/amenityIconMap";
import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";
import { cabinDetailsData } from "../../../../data/cabinDetailsData/cabinDetailsData";

const AmenitiesSection = () => {
  const { description, essentials, specials } = cabinDetailsData.amenities;

  const renderAmenities = (list: AmenityCode[]) =>
    list.map((code) => {
      const item = AMENITY_ICON_MAP[code];
      if (!item) return null;

      return (
        <div key={code} className="flex items-center gap-3 md:gap-3">
          <Image
            src={item.iconSrc}
            alt={item.label}
            width={24}
            height={24}
            className="h-6 w-6 md:h-5 md:w-5 flex-shrink-0"
          />
          <span className="text-sm md:text-sm font-medium">{item.label}</span>
        </div>
      );
    });

  return (
    <section
      className="mt-6 md:mt-12 space-y-4 md:space-y-6 bg-white rounded-2xl md:rounded-none shadow-sm p-4 md:p-4"
      id="amenities"
    >
      <h2 className={`${styles.sectionLabel} !text-xl md:!text-2xl`}>
        Amenities in this Cabin
      </h2>

      <p className="md:mt-0 mt-4 text-sm md:text-sm text-neutral-600 max-w-3xl">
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
          <div className="grid grid-cols-1 md:grid-cols-2 mt-3 md:mt-3 gap-y-5 md:gap-y-4 gap-x-4 md:gap-x-8">
            {renderAmenities(essentials)}
          </div>
        </div>

        <div className="flex-1">
          <h3 className={`${styles.amenitiesHeading} !text-base md:!text-lg`}>
            Specials
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 mt-3 md:mt-3 gap-y-5 md:gap-y-4 gap-x-4 md:gap-x-8">
            {renderAmenities(specials)}
          </div>
        </div>
      </section>
    </section>
  );
};

export default AmenitiesSection;
