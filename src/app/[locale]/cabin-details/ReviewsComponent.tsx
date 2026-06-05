import CommonButton from "@/components/common/CommonButton/page";
import ReviewCard from "@/components/common/ReviewCard/page";
import {
  getReviewDisplayText,
  getReviewRating,
  reviews,
} from "@/lib/constants/reviewsData";
import { cn } from "@/lib/utils";
import styles from "@/styles/scss/cabindetails.module.scss";
import { StarIcon } from "lucide-react";
import Image from "next/image";
import React from "react";

const ReviewsComponent = () => {
  const totalRating = reviews.reduce(
    (acc, review) => acc + getReviewRating(review),
    0
  );
  const averageRating = reviews.length > 0 ? totalRating / reviews.length : 0;
  const averageRatingLabel = averageRating.toFixed(1);

  return (
    <>
      <div
        className="mt-4 hidden rounded-md bg-white p-4 shadow-sm md:block md:mt-6 md:p-6"
        id="reviews"
      >
        <div className="w-full">
          <h1 className={cn(styles.sectionLabel, "!text-lg md:!text-2xl")}>
            Reviews
          </h1>
          <div className="mb-3 mt-0 flex flex-col items-center">
            <div className="flex items-center gap-1 px-4 py-2">
              <StarIcon
                width={18}
                height={18}
                color="#302f2fff"
                fill="#302f2fff"
              />
              <span className="text-xl md:text-[24px]">
                {averageRatingLabel}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Image
                src="/images/award-badge-heart.jpg"
                alt="award Icon"
                width={44}
                height={24}
                className="h-5 w-8 md:h-6 md:w-11"
              />
              <h3 className={cn(styles.favLabel, "!text-sm md:!text-base")}>
                Guest Favourite
              </h3>
            </div>
            <Image
              src="/images/cabin-images/review-line.png"
              alt="star"
              width={1000}
              height={2}
              className="my-3 w-full max-w-full md:my-4"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="w-full max-w-full">
              <ReviewCard
                name={review.name}
                image={review.profileImage}
                rating={getReviewRating(review)}
                date={review.date}
                text={getReviewDisplayText(review)}
              />
            </div>
          ))}
        </div>

        <div className="mt-4 hidden justify-center md:mt-6">
          <CommonButton label={"Show All Reviews"} />
        </div>
      </div>
    </>
  );
};

export default ReviewsComponent;
