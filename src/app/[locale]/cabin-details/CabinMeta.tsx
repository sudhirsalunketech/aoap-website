import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";

type CabinMetaProps = {
  subtitle?: string;
  guests?: number;
  bedrooms?: number;
  bathrooms?: number;
};

const CabinMeta = ({
  subtitle,
  guests,
  bedrooms,
  bathrooms,
}: CabinMetaProps) => {
  if (!subtitle && guests == null && bedrooms == null && bathrooms == null) {
    return null;
  }

  return (
    <section className="px-2 md:pl-4 mt-1 md:mt-4">
      <h2
        className={`${styles.sectionLabel} !mb-1.5 md:!mb-2 !text-base md:!text-xl text-center md:text-left`}
      >
        {subtitle}
      </h2>

      <div className="flex items-center gap-1.5 md:gap-2 justify-center md:justify-start">
        <Image
          src="/icons/groups.svg"
          alt="Group icon"
          width={18}
          height={12}
          className="w-4 h-auto md:w-[18px] flex-shrink-0"
        />

        <p className="flex items-center gap-1 md:gap-1.5 flex-wrap font-[Poppins] font-medium text-xs md:text-sm text-gray-700">
          {guests != null && (
            <span className="whitespace-nowrap">
              Accommodates {guests} Guests
            </span>
          )}
        </p>
      </div>

      <p className="flex items-center gap-1.5 flex-wrap font-[Poppins] font-medium text-xs md:text-sm text-gray-600 mt-1 justify-center md:justify-start">
        {bedrooms != null && (
          <span className="whitespace-nowrap">{bedrooms} Bedrooms</span>
        )}
        {bedrooms != null && bathrooms != null && (
          <span className="text-gray-400">·</span>
        )}
        {bathrooms != null && (
          <span className="whitespace-nowrap">{bathrooms} Bathroom</span>
        )}
      </p>
    </section>
  );
};

export default CabinMeta;
