import Image from "next/image";
import styles from "./TestimonialSection.module.scss";

export interface ReviewCardType {
  name: string;
  profileImage: string;
  rating: number;
  headline: string;
  fullReview: string;
}

export default function ReviewCard({ review }: { review: ReviewCardType }) {
  return (
    <div className="flex flex-col relative w-full">
      {/* Polaroid Container */}
      <div className="absolute -top-24 md:-top-30 left-1/2 -translate-x-1/2 z-10 bg-white p-1.5 pb-2.5 sm:p-2 sm:pb-4 rounded-xl shadow-xl w-[140px] sm:w-[210px] flex flex-col items-center">
        <div className="relative w-full h-[90px] sm:h-[150px] overflow-hidden rounded-lg">
          <Image
            src={review.profileImage}
            alt={review.name}
            fill
            className="object-cover"
          />
        </div>
        <h4
          className="text-lg sm:text-2xl text-black mt-1.5 sm:mt-3"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          {review.name}
        </h4>
        <div className="flex items-center gap-1.5 mt-0.5 sm:mt-1">
          <p className="text-[10px] sm:text-[13px] font-bold text-black">
            5.0 Rating
          </p>
        </div>
      </div>

      {/* Card Body */}
      <div
        className={`${styles.reviewCard} flex flex-col flex-1 px-4 pt-24 pb-4 sm:px-6 sm:pt-40 sm:pb-6 rounded-3xl`}
      >
        <div className="flex-1">
          <p className="text-xs sm:text-sm text-white/90 leading-relaxed line-clamp-6">
            {review.headline}
          </p>
        </div>

        <button
          className={`text-[#F5A039] text-[10px] sm:text-xs font-bold mt-3 sm:mt-4 uppercase tracking-widest text-left ${styles.orange}`}
        >
          READ FULL REVIEW
        </button>
      </div>
    </div>
  );
}
