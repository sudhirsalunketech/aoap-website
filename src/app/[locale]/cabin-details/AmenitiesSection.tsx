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
    <section className="space-y-8 md:space-y-16 mt-6 md:mt-8">
      {/* Highlights - 2 column grid on mobile */}
      <div className="bg-white rounded-lg shadow-sm p-3 md:p-4">
        <h2
          className="text-xl md:text-2xl font-semibold pb-4 md:pb-8"
          id="highlights"
        >
          Highlights
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-1 gap-4 md:gap-0 md:space-y-8">
          {Highlights.map(({ code, Icon, label, description }) => (
            <div
              key={code}
              className="flex flex-col md:flex-row gap-2 md:gap-5"
            >
              <Icon className="h-5 w-5 text-neutral-800 flex-shrink-0" />
              <div>
                <p className="font-medium text-xs md:text-sm">{label}</p>
                {description && (
                  <p className="text-neutral-600 text-xs md:text-base hidden md:block">
                    {description}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* All Inclusive - 2 column grid on mobile */}
      <div className="flex flex-col gap-4 bg-white shadow-sm p-3 md:p-4">
        <h2
          className="text-xl md:text-2xl font-semibold mb-2 md:mb-4"
          id="all-inclusive"
        >
          All Inclusive
        </h2>
        <div className="flex items-center justify-center mt-2 md:mt-4">
          {/* Center badge */}
          <div
            className={`"relative flex gap-3 items-center justify-center pb-6 md:pb-10" ${styles.inclusiveBg}`}
          >
            {/* Center pill */}
            <div className="absolute -bottom-[2px] z-10 flex items-center gap-1 md:gap-2 px-2 md:px-4 py-1 bg-[#FFF5EA] rounded-full text-xs md:text-sm font-medium text-[#8B5E34]">
              <Image
                src="/images/cabin-images/inclusive-star.svg"
                alt="star"
                width={14}
                height={14}
                className="w-3 h-3 md:w-[14px] md:h-[14px]"
              />
              <span className="whitespace-nowrap">
                YOUR VIP PACKAGE INCLUDES
              </span>
              <Image
                src="/images/cabin-images/inclusive-star.svg"
                alt="star"
                width={14}
                height={14}
                className="w-3 h-3 md:w-[14px] md:h-[14px]"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-x-4 md:gap-x-16 gap-y-4 md:gap-y-8 mt-2 md:mt-4">
          {allInclusive.map(({ code, Icon, label }) => (
            <div key={code} className="flex gap-2 md:gap-5 items-start">
              <Icon className="h-4 w-4 md:h-5 md:w-5 text-neutral-800 flex-shrink-0 mt-0.5" />
              <p className="font-medium text-xs md:text-sm">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
