"use client";
import type { CabinDetailAmenity } from "@/lib/api/cabinDetails";
import styles from "@/styles/scss/cabindetails.module.scss";
import CabinAmenities from "@/components/cabin-details/CabinAmenities";
import CabinDescription from "@/components/cabin-details/CabinDescription";

type AboutCabinProps = {
  overview?: string;
  description?: string;
  imageUrls?: string[];
  amenities?: CabinDetailAmenity[];
};

const AboutCabin = ({
  overview,
  description,
  imageUrls,
  amenities,
}: AboutCabinProps) => {
  return (
    <section id="about" className={styles["cabin-scroll"]}>
      <CabinDescription
        overview={overview}
        description={description}
        imageUrls={imageUrls}
      />
      <div id="amenities" className={styles["cabin-scroll"]}>
        <CabinAmenities amenities={amenities} description={description} />
      </div>
    </section>
  );
};

export default AboutCabin;
