import styles from "@/styles/scss/cabindetails.module.scss";
import { StarIcon } from "lucide-react";
import Image from "next/image";
import { cabinDetailsData } from "../../../../data/cabinDetailsData/cabinDetailsData";

const GuestFavouriteCard = () => {
  const { rating } = cabinDetailsData;

  return (
    <section className="bg-white shadow-sm overflow-hidden rounded-md mt-8 flex justify-between p-2 ml-2">
      <div className="flex gap-4 p-2 items-center">
        <Image
          src={rating.badgeIcon}
          alt="award badge"
          width={44}
          height={24}
        />

        <div className={styles.favLabel}>
          <p className="font-semibold text-xl">{rating.badgeText}</p>
          <p className="text-sm text-gray-500">
            One of the most loved cabins at AOAP
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 p-2">
        <div className="flex items-center rounded-lg bg-orange-100 py-2 px-4 gap-1">
          <StarIcon width={10} height={10} color="#f97316" fill="#f97316" />
          <p>{rating.value}</p>
        </div>
        <div>
          <span className="text-xl">{rating.totalReviews} </span>
          <span className="text-gray-500">Reviews</span>
        </div>
      </div>
    </section>
  );
};

export default GuestFavouriteCard;
