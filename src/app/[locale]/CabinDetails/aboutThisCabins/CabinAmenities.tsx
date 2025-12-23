import { AMENITY_ICON_MAP, AmenityCode } from "@/config/amenityIconMap";
import styles from "@/styles/scss/cabindetails.module.scss";
import { cabinDetailsData } from "../../../../../data/cabinDetailsData/cabinDetailsData";
const AmenitiesSection = () => {
  const { description, essentials, specials } = cabinDetailsData.amenities;

  const renderAmenities = (list: AmenityCode[]) =>
    list.map((code) => {
      const item = AMENITY_ICON_MAP[code];
      if (!item) return null;

      return (
        <div key={code} className="flex items-center gap-3">
          <item.Icon className="h-5 w-5 text-amber-600" />
          <span className="text-sm">{item.label}</span>
        </div>
      );
    });

  return (
    <section
      className={`mt-12 space-y-6 bg-white shadow-sm p-4`}
      id="amenities"
    >
      <h2 className={`${styles.sectionLabel}`}>Amenities in this Cabin</h2>

      <p className="text-sm text-neutral-600 max-w-3xl">{description}</p>
      <section className="flex justify-between p-4 ">
        <div>
          <h3 className={`${styles.amenitiesHeading}`}>Essentials</h3>
          <div className="grid grid-cols-2 mt-3 gap-y-4 gap-x-8">
            {renderAmenities(essentials)}
          </div>
        </div>

        <div>
          <h3 className={`${styles.amenitiesHeading}`}>Specials</h3>
          <div className="grid grid-cols-2 mt-3 gap-y-4 gap-x-8">
            {renderAmenities(specials)}
          </div>
        </div>
      </section>
    </section>
  );
};

export default AmenitiesSection;
