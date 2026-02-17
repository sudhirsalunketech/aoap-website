"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./TestimonialSection.module.scss";

export interface ReviewCardType {
  name: string;
  profileImage: string;
  rating: number;
  headline: string;
  fullReview: string;
}

export default function ReviewCard({ review }: { review: ReviewCardType }) {
  const textRef = useRef<HTMLParagraphElement>(null);
  const [isClamped, setIsClamped] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const checkClamp = () => {
      if (textRef.current) {
        const { scrollHeight, clientHeight } = textRef.current;
        setIsClamped(scrollHeight > clientHeight + 1);
      }
    };

    document.fonts.ready.then(() => {
      requestAnimationFrame(checkClamp);
    });

    window.addEventListener("resize", checkClamp);
    return () => window.removeEventListener("resize", checkClamp);
  }, [review.headline]);

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  const handleBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) setIsModalOpen(false);
    },
    []
  );

  return (
    <>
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
            <p
              ref={textRef}
              className="text-xs sm:text-sm text-white/90 leading-relaxed line-clamp-6"
            >
              {review.headline}
            </p>
          </div>

          {isClamped && (
            <button
              onClick={() => setIsModalOpen(true)}
              className={`text-[#F5A039] text-[10px] sm:text-xs font-bold mt-3 sm:mt-4 uppercase tracking-widest text-left ${styles.orange}`}
            >
              READ FULL REVIEW
            </button>
          )}
        </div>
      </div>

      {/* Full Review Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={handleBackdropClick}
        >
          <div className="relative w-full max-w-md flex flex-col items-center mt-20 sm:mt-24">
            {/* Polaroid in Modal — outside scrollable area */}
            <div className="absolute -top-20 sm:-top-24 left-1/2 -translate-x-1/2 z-10 bg-white p-1.5 pb-2.5 sm:p-2 sm:pb-4 rounded-xl shadow-xl w-[140px] sm:w-[180px] flex flex-col items-center">
              <div className="relative w-full h-[90px] sm:h-[120px] overflow-hidden rounded-lg">
                <Image
                  src={review.profileImage}
                  alt={review.name}
                  fill
                  className="object-cover"
                />
              </div>
              <h4
                className="text-lg sm:text-xl text-black mt-1.5 sm:mt-2"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                {review.name}
              </h4>
              <div className="flex items-center gap-1.5 mt-0.5">
                <p className="text-[10px] sm:text-[12px] font-bold text-black">
                  {review.rating.toFixed(1)} Rating
                </p>
              </div>
            </div>

            {/* Card Body */}
            <div
              className={`${styles.reviewCard} relative w-full rounded-3xl px-6 pt-28 pb-6 sm:pt-36 sm:pb-8 sm:px-8 max-h-[70vh] overflow-y-auto`}
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors z-10 text-2xl leading-none"
                aria-label="Close modal"
              >
                &#x2715;
              </button>

              {/* Full Review Text */}
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                {review.fullReview}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
