import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";
import { cabinDetailsData } from "../../../data/cabinDetailsData/cabinDetailsData";

const CabinMeta = () => {
  const { subtitle, capacity } = cabinDetailsData;

  return (
    <section className="px-2 md:pl-4 mt-3 md:mt-0">
      <p
        className={`${styles.sectionLabel} !mb-1 md:!mb-2 !text-lg md:!text-2xl`}
      >
        {subtitle}
      </p>

      <div className="flex gap-2 items-start">
        <Image
          src={capacity.icon}
          alt="Group icon"
          width={24}
          height={14}
          className="w-5 h-3 md:w-6 md:h-3.5 mt-1"
        />

        <div
          className={`${styles.amentites} gap-1 md:gap-[8px] flex-wrap !text-sm md:!text-xl !my-0 md:!my-[18px]`}
        >
          <p className="whitespace-nowrap">
            Accommodates {capacity.guests} Guests
            <span className="text-gray-300 text-lg md:text-2xl mx-1 md:mx-0">
              {" "}
              .{" "}
            </span>
          </p>
          <p className="whitespace-nowrap">
            {capacity.bedrooms} Bedrooms
            <span className="text-gray-300 text-lg md:text-2xl mx-1 md:mx-0">
              {" "}
              .{" "}
            </span>
          </p>
          <p className="whitespace-nowrap">{capacity.bathrooms} Bathroom</p>
        </div>
      </div>
    </section>
  );
};

export default CabinMeta;
