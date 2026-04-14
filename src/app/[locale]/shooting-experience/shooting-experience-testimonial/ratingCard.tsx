"use client";

import { dancingScript } from "@/lib/fonts/dancing-script";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./ShootingTestimonial.module.scss";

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
    <div className={dancingScript.variable} style={{ display: "contents" }}>
      <div className="flex flex-col relative w-full">
        {/* Polaroid Container */}
        <div className="absolute -top-24 md:-top-30 left-1/2 -translate-x-1/2 z-10 bg-white p-1.5 pb-2.5 sm:p-2 sm:pb-4 rounded-xl shadow-xl w-[140px] sm:w-[210px] flex flex-col items-center">
          <div className="relative w-full h-[90px] sm:h-[150px] overflow-hidden rounded-lg">
            <Image
              src={review.profileImage}
              alt={review.name}
              fill
              className="object-cover object-top"
            />
          </div>
          <h4
            className="text-lg sm:text-2xl text-black mt-1.5 sm:mt-3"
            style={{ fontFamily: "var(--font-dancing-script), cursive" }}
          >
            {review.name}
          </h4>
          <div className="flex items-center gap-0.5 mt-0.5 sm:mt-1">
            {Array.from({ length: 5 }).map((_, idx) => (
              <svg
                key={idx}
                className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
              </svg>
            ))}
          </div>
        </div>

        {/* Card Body */}
        <div
          className={`${styles.reviewCard} flex flex-col flex-1 px-4 pt-24 pb-4 sm:px-6 sm:pt-40 sm:pb-6 rounded-3xl`}
        >
          <div className="flex-1">
            <p
              ref={textRef}
              className="text-md sm:text-sm text-white/90 leading-relaxed line-clamp-6"
            >
              {review.headline}
            </p>
          </div>

          {isClamped && (
            <button
              onClick={() => setIsModalOpen(true)}
              className={`text-white text-[10px] sm:text-xs font-bold mt-3 sm:mt-4 uppercase tracking-widest text-left !text-white`}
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
                  className="object-cover object-top"
                />
              </div>
              <h4
                className="text-lg sm:text-xl text-black mt-1.5 sm:mt-2"
                style={{ fontFamily: "var(--font-dancing-script), cursive" }}
              >
                {review.name}
              </h4>
              <div className="flex items-center gap-0.5 mt-0.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <svg
                    key={idx}
                    className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.176 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
                  </svg>
                ))}
              </div>
            </div>

            {/* Card Body */}
            <div
              className={`${styles.reviewCard} relative w-full rounded-3xl px-6 pt-28 pb-6 sm:pt-36 sm:pb-8 sm:px-8 max-h-[70vh] overflow-y-auto`}
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 sm:w-9 sm:h-9 flex items-center justify-center rounded-full bg-black/70 border border-white text-white hover:bg-black transition-all duration-300 z-20"
                aria-label="Close modal"
              >
                <span className="text-white text-lg font-bold leading-none">
                  ✕
                </span>
              </button>

              {/* Full Review Text */}
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                {review.fullReview}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
