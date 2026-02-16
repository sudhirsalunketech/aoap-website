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
    <div className="flex flex-col relative mt-20">
      {/* Polaroid Container (Fixed Height) */}
      <div className="absolute -top-30 left-1/2 -translate-x-1/2 z-10 bg-white p-2 pb-4 rounded-xl shadow-xl w-[210px] flex flex-col items-center">
        <div className="relative w-full h-[150px] overflow-hidden rounded-lg">
          <Image
            src={review.profileImage}
            alt={review.name}
            fill
            className="object-cover"
          />
        </div>
        <h4
          className="text-2xl text-black mt-3"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          {review.name}
        </h4>
        <div className="flex items-center gap-1.5 mt-1">
          {/* ... Star icons ... */}
          <p className="text-[13px] font-bold text-black">5.0 Rating</p>
        </div>
      </div>

      {/* Card Body - Use flex-1 here */}
      <div
        className={`${styles.reviewCard} flex flex-col flex-1 px-6 pt-40 pb-6 rounded-3xl`}
      >
        {/* flex-1 makes the text container grow to match the tallest sibling */}
        <div className="flex-1">
          <p className="text-sm text-white/90 leading-relaxed line-clamp-6">
            {review.headline}
          </p>
        </div>

        <button
          className={`text-[#F5A039] text-xs font-bold mt-4 uppercase tracking-widest text-left ${styles.orange}`}
        >
          READ FULL REVIEW
        </button>
      </div>
    </div>
  );
}
