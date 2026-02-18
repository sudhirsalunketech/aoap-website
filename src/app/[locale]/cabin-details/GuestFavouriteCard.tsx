import styles from "@/styles/scss/cabindetails.module.scss";
import { StarIcon } from "lucide-react";
import Image from "next/image";
import { cabinDetailsData } from "../../../data/cabinDetailsData/cabinDetailsData";

const GuestFavouriteCard = () => {
  const { rating } = cabinDetailsData;

  return (
    <>
      {/* Mobile: Centered vertical layout matching Figma */}
      <section className="md:hidden mt-3 mx-0">
        <div className="flex items-center justify-between px-8">
          {/* Star Rating with orange bg pill */}
          <div className="flex items-center rounded-md bg-orange-50 py-1 px-2.5 gap-1">
            <StarIcon width={14} height={14} color="#f97316" fill="#f97316" />
            <span className="text-lg font-bold">{rating.value}</span>
          </div>

          {/* Award Badge */}
          <div className="flex flex-col items-center">
            <Image
              src={rating.badgeIcon}
              alt="award badge"
              width={36}
              height={20}
              className="w-16 h-auto"
            />
          </div>

          {/* Reviews Count with underline */}
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-bold">{rating.totalReviews}</span>
            <span className="text-gray-500 text-base underline">Reviews</span>
          </div>
        </div>

        <p className="font-[Syne] font-semibold text-sm text-gray-900 text-center">
          {rating.badgeText}
        </p>
        <p className="text-[11px] text-gray-500 font-[Poppins] text-center mt-0.5">
          One of the most loved cabins at AOAP
        </p>
      </section>

      {/* Desktop: Original horizontal bar layout */}
      <section className="hidden md:flex bg-white shadow-sm overflow-hidden rounded-md mt-5 flex-row justify-between items-center p-3 mx-0">
        <div className="flex gap-3 p-1 items-center">
          <Image
            src={rating.badgeIcon}
            alt="award badge"
            width={36}
            height={20}
            className="w-9 flex-shrink-0"
          />
          <div>
            <p className="font-[Syne] font-semibold text-base text-gray-900">
              {rating.badgeText}
            </p>
            <p className="text-xs text-gray-500 font-[Poppins]">
              One of the most loved cabins at AOAP
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-1 justify-end">
          <div className="flex items-center rounded-md bg-orange-50 py-1.5 px-3 gap-1">
            <StarIcon width={12} height={12} color="#f97316" fill="#f97316" />
            <span className="text-sm font-semibold">{rating.value}</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-semibold">{rating.totalReviews}</span>
            <span className="text-gray-500 text-sm">Reviews</span>
          </div>
        </div>
      </section>
    </>
  );
};

export default GuestFavouriteCard;
