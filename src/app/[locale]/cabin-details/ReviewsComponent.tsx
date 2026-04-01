import CommonButton from "@/components/common/CommonButton/page";
import ReviewCard from "@/components/common/ReviewCard/page";
import styles from "@/styles/scss/cabindetails.module.scss";
import { StarIcon } from "lucide-react";
import Image from "next/image";
import React from "react";
import AwardIcon from "../../../../public/images/award-badge-heart.jpg";
import {
  default as UserImage1,
  default as UserImage3,
} from "../../../../public/images/cabin-images/user-image-1.png";
import UserImage2 from "../../../../public/images/cabin-images/user-image-2.png";

const ReviewsComponent = () => {
  const reviews = [
    {
      id: 1,
      name: "Sharla Thirkill",
      image: UserImage1,
      rating: 5.0,
      date: "Oct 26, 2025",
      text: "Our trip to America's Outdoor Adventure Park was amazing! My husband and I went for the all inclusive weekend trip. The staff was so friendly and helpful. Our cabin was cozy and clean. We can't wait to come back next year!",
    },
    {
      id: 3,
      name: "Jerome Bell",
      image: UserImage2,
      rating: 5.0,
      date: "Aug 05, 2025",
      text: "The best camping experience I've had in years. The facilities are top-notch and the equipment rentals were brand new. Definitely try the kayaking at sunrise if you get the chance!",
    },
    {
      id: 2,
      name: "Arlene McCoy",
      rating: 4.8,
      date: "Sep 12, 2025",
      text: "Beautiful location and very peaceful. The hiking trails are well-marked and the views from the summit are breathtaking. Only downside was the Wi-Fi was a bit spotty in the evenings, but it's a great place to unplug.",
    },
    {
      id: 4,
      name: "Kristin Watson",
      rating: 4.5,
      date: "July 20, 2025",
      text: "Great for families! My kids loved the evening bonfire and the outdoor movie night. The staff went above and beyond to make sure we were comfortable throughout our stay. Highly recommended for weekend getaways.",
    },
    {
      id: 5,
      name: "Ralph Edwards",
      image: UserImage3,
      rating: 4.9,
      date: "June 15, 2025",
      text: "A hidden gem! If you're looking for luxury mixed with nature, this is it. The attention to detail in the cabin decor was impressive. We particularly enjoyed the private deck and the high-quality coffee provided.",
    },
  ];

  // Calculate the average rating
  const totalRating = reviews.reduce((acc, review) => acc + review.rating, 0);
  const averageRating = reviews.length > 0 ? totalRating / reviews.length : 0;
  const AverageRating = averageRating.toFixed(1);

  return (
    <>
      <div
        className="hidden md:block mt-4 md:mt-6 md:ml-2 bg-white rounded-md shadow-sm p-4 md:p-6"
        id="reviews"
      >
        <div className="w-full">
          <h1 className={`${styles.sectionLabel} !text-lg md:!text-2xl`}>
            Reviews
          </h1>
          <div className="flex flex-col items-center mb-3 mt-0">
            {/* rating star */}
            <div className="flex items-center py-2 px-4 gap-1">
              <StarIcon
                width={18}
                height={18}
                color="#302f2fff"
                fill="#302f2fff"
              />
              <span className="text-xl md:text-[24px]">{AverageRating}</span>
            </div>
            <div className="flex items-center gap-1">
              <Image
                src={AwardIcon}
                alt="award Icon"
                width={44}
                height={24}
                className="w-8 h-5 md:w-11 md:h-6"
              />
              <h3 className={`${styles.favLabel} !text-sm md:!text-base`}>
                Guest Favourite
              </h3>
            </div>
            {/* line png */}
            <Image
              src="/images/cabin-images/review-line.png"
              alt="star"
              width={1000}
              height={2}
              className="my-3 md:my-4 w-full max-w-full"
            />
          </div>
        </div>

        {/* Reviews Grid - 1 column on mobile, 2 on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {reviews.map((review) => (
            <div key={review.id} className="w-full max-w-full">
              <ReviewCard
                name={review.name}
                image={review.image}
                rating={review.rating}
                date={review.date}
                text={review.text}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-4 md:mt-6 hidden">
          <CommonButton label={"Show All Reviews"} />
        </div>
      </div>
    </>
  );
};

export default ReviewsComponent;
