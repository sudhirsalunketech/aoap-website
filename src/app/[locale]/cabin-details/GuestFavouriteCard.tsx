import styles from "@/styles/scss/cabindetails.module.scss";
import { StarIcon } from "lucide-react";
import Image from "next/image";
import { cabinDetailsData } from "../../../data/cabinDetailsData/cabinDetailsData";

const GuestFavouriteCard = () => {
  const { rating } = cabinDetailsData;

  return (
    <section className="bg-white shadow-sm overflow-hidden rounded-md mt-4 md:mt-8 flex flex-col sm:flex-row justify-between p-2 md:p-3 mx-0 md:ml-2 gap-2 sm:gap-0">
      {/* Left: Badge and text */}
      <div className="flex gap-2 md:gap-4 p-1 md:p-2 items-center">
        <Image
          src={rating.badgeIcon}
          alt="award badge"
          width={44}
          height={24}
          className="w-8 h-5 md:w-11 md:h-6"
        />

        <div className={styles.favLabel}>
          <p className="font-semibold text-base md:text-xl">
            {rating.badgeText}
          </p>
          <p className="text-xs md:text-sm text-gray-500">
            One of the most loved cabins at AOAP
          </p>
        </div>
      </div>

      {/* Right: Rating and reviews count */}
      <div className="flex items-center gap-2 p-1 md:p-2 justify-between sm:justify-end">
        <div className="flex items-center rounded-lg bg-orange-100 py-1.5 md:py-2 px-3 md:px-4 gap-1">
          <StarIcon width={10} height={10} color="#f97316" fill="#f97316" />
          <p className="text-sm md:text-base">{rating.value}</p>
        </div>
        <div>
          <span className="text-lg md:text-xl">{rating.totalReviews} </span>
          <span className="text-gray-500 text-sm md:text-base">Reviews</span>
        </div>
      </div>
    </section>
  );
};

export default GuestFavouriteCard;
