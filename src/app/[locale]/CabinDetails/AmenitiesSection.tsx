import { AMENITY_ICON_MAP } from "@/config/amenityIconMap";
import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";
const MAX_HIGHLIGHTS = 4;
const AmenitiesSection = () => {
  const highlights = Object.values(AMENITY_ICON_MAP).filter(
    (a) => a.category === "HIGHLIGHTS"
  );

  const Highlights = highlights.slice(0, MAX_HIGHLIGHTS);

  const allInclusive = Object.values(AMENITY_ICON_MAP).filter(
    (a) => a.category === "ALL_INCLUSIVE"
  );

  return (
    <section className="space-y-16 mt-8">
      {/* Highlights */}
      <div className=" bg-white rounded-lg bg-white shadow-sm p-4">
        <h2 className="text-2xl font-semibold pb-8" id="highlights">
          Highlights
        </h2>

        <div className="space-y-8">
          {Highlights.map(({ code, Icon, label, description }) => (
            <div key={code} className="flex gap-5">
              <Icon className="h-5 w-5 text-neutral-800" />
              <div>
                <p className="font-medium text-sm">{label}</p>
                {description && (
                  <p className="text-neutral-600">{description}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Inclusive */}
      <div className="flex flex-col gap-4 bg-white shadow-sm p-4">
        <h2 className={`text-2xl font-semibold mb-4`} id="all-inclusive">
          All Inclusive
        </h2>
        <div className="flex items-center justify-center mt-4">
          {/* Center badge */}
          <div
            className={`"relative flex gap-3 items-center justify-center pb-10" ${styles.inclusiveBg}`}
          >
            {/* Center pill */}
            <div
              className={`relative z-10 flex items-center gap-2 px-4 py-1 bg-[#FFF5EA] rounded-full text-sm font-medium text-[#8B5E34]`}
            >
              <Image
                src="/images/cabin-images/inclusive-star.svg"
                alt="star"
                width={14}
                height={14}
              />
              <span>YOUR VIP PACKAGE INCLUDES</span>
              <Image
                src="/images/cabin-images/inclusive-star.svg"
                alt="star"
                width={14}
                height={14}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8 mt-4">
          {allInclusive.map(({ code, Icon, label }) => (
            <div key={code} className="flex gap-5">
              <Icon className="h-5 w-5 text-neutral-800" />
              <p className="font-medium text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
