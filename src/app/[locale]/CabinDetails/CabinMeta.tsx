import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";
import { cabinDetailsData } from "../../../../data/cabinDetailsData/cabinDetailsData";

const CabinMeta = () => {
  const { subtitle, capacity } = cabinDetailsData;

  return (
    <section className="pl-4">
      <p className={`${styles.sectionLabel} !mb-2`}>{subtitle}</p>

      <div className="flex gap-2">
        <Image src={capacity.icon} alt="Group icon" width={24} height={14} />

        <div className={`${styles.amentites} gap-[8px]`}>
          <p>
            Accommodates {capacity.guests} Guests{" "}
            <span className="text-gray-300 text-2xl">.</span>
          </p>
          <p>
            {capacity.bedrooms} Bedrooms{" "}
            <span className="text-gray-300 text-2xl">.</span>
          </p>
          <p>
            {capacity.bathrooms} Bathroom{" "}
            <span className="text-gray-300 text-2xl">.</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default CabinMeta;
