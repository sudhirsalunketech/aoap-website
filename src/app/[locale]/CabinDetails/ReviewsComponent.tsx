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
      image: UserImage1, // Has image
      rating: 5.0,
      date: "Oct 26, 2025",
      text: "Our trip to America's Outdoor Adventure Park was amazing! My husband and I went for the all inclusive weekend trip. The staff was so friendly and helpful. Our cabin was cozy and clean. We can't wait to come back next year!",
    },
    {
      id: 3,
      name: "Jerome Bell",
      image: UserImage2, // Has image
      rating: 5.0,
      date: "Aug 05, 2025",
      text: "The best camping experience I've had in years. The facilities are top-notch and the equipment rentals were brand new. Definitely try the kayaking at sunrise if you get the chance!",
    },
    {
      id: 2,
      name: "Arlene McCoy",
      // No image - will show "AM" initials
      rating: 4.8,
      date: "Sep 12, 2025",
      text: "Beautiful location and very peaceful. The hiking trails are well-marked and the views from the summit are breathtaking. Only downside was the Wi-Fi was a bit spotty in the evenings, but it's a great place to unplug.",
    },
    {
      id: 4,
      name: "Kristin Watson",
      // No image - will show "KW" initials
      rating: 4.5,
      date: "July 20, 2025",
      text: "Great for families! My kids loved the evening bonfire and the outdoor movie night. The staff went above and beyond to make sure we were comfortable throughout our stay. Highly recommended for weekend getaways.",
    },
    {
      id: 5,
      name: "Ralph Edwards",
      image: UserImage3, // Has image
      rating: 4.9,
      date: "June 15, 2025",
      text: "A hidden gem! If you're looking for luxury mixed with nature, this is it. The attention to detail in the cabin decor was impressive. We particularly enjoyed the private deck and the high-quality coffee provided.",
    },
  ];
  // Calculate the average rating
  const totalRating = reviews.reduce((acc, review) => acc + review.rating, 0);
  const averageRating = reviews.length > 0 ? totalRating / reviews.length : 0;

  // To round it to 1 decimal place (e.g., 4.8)
  const AverageRating = averageRating.toFixed(1);
  return (
    <>
      <div className="mt-6" id="reviews">
        <div className="pl-[40px] pt-[30px] w-full">
          <h1 className={`${styles.sectionLabel}`}>Reviews</h1>
          <div className="flex flex-col items-center mb-3 mt-0">
            {/* rating star */}
            <div className="flex items-center py-2 px-4 gap-1">
              <StarIcon
                width={18}
                height={18}
                color="#302f2fff"
                fill="#302f2fff"
              />
              <span className="text-[24px]">{AverageRating}</span>
            </div>
            <div className="flex items-center">
              <Image src={AwardIcon} alt="award Icon" width={44} height={24} />
              <h3 className={`${styles.favLabel} !font-[14px]`}>
                Guest Favourite
              </h3>
            </div>
            {/* line png  */}
            <Image
              src="/images/cabin-images/review-line.png"
              alt="star"
              width={1000}
              height={2}
              className="my-4"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              name={review.name}
              image={review.image}
              rating={review.rating}
              date={review.date}
              text={review.text}
            />
          ))}
        </div>
        <div className="flex justify-center">
          <CommonButton label={"Show All Reviews"} />
        </div>
      </div>
    </>
  );
};

export default ReviewsComponent;
