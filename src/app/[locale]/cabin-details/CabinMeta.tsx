import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";
import { cabinDetailsData } from "../../../data/cabinDetailsData/cabinDetailsData";

const CabinMeta = () => {
  const { subtitle, capacity } = cabinDetailsData;

  return (
    <section className="px-2 md:pl-4 mt-1 md:mt-4">
      <h2
        className={`${styles.sectionLabel} !mb-1.5 md:!mb-2 !text-base md:!text-xl text-center md:text-left`}
      >
        {subtitle}
      </h2>

      <div className="flex items-center gap-1.5 md:gap-2 justify-center md:justify-start">
        <Image
          src={capacity.icon}
          alt="Group icon"
          width={18}
          height={12}
          className="w-4 h-auto md:w-[18px] flex-shrink-0"
        />

        <p className="flex items-center gap-1 md:gap-1.5 flex-wrap font-[Poppins] font-medium text-xs md:text-sm text-gray-700">
          <span className="whitespace-nowrap">
            Accommodates {capacity.guests} Guests
          </span>
        </p>
      </div>

      {/* Secondary capacity line - centered on mobile */}
      <p className="flex items-center gap-1 flex-wrap font-[Poppins] font-medium text-xs text-gray-500 mt-1 justify-center md:justify-start md:hidden">
        <span className="whitespace-nowrap">{capacity.bedrooms} Bedrooms</span>
        <span className="text-gray-400">·</span>
        <span className="whitespace-nowrap">{capacity.bathrooms} Bathroom</span>
        <span className="text-gray-400">·</span>
        <span className="whitespace-nowrap">10+ Amenities</span>
      </p>

      {/* Desktop capacity line - all in one row */}
      <div className="hidden md:block">
        <p className="flex items-center gap-1.5 flex-wrap font-[Poppins] font-medium text-sm text-gray-700 mt-0.5">
          <span className="whitespace-nowrap">
            {capacity.bedrooms} Bedrooms
          </span>
          <span className="text-gray-400">·</span>
          <span className="whitespace-nowrap">
            {capacity.bathrooms} Bathroom
          </span>
        </p>
      </div>
    </section>
  );
};

export default CabinMeta;
