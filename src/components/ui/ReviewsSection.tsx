"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import CTAButton from "../common/CTAButton";
import ReadMoreLink from "../news-listing/ReadMoreLink";
import styles from "./styles/ReviewsSection.module.scss";

type Review = {
  id: string;
  name: string;
  date: string;
  headline: string;
  placeholder: string;
  profileImage: string;
};

const reviews: Review[] = [
  {
    id: "1",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh..",
    profileImage: "/images/testimonial.png",
  },
  {
    id: "2",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh..",
    profileImage: "/images/testimonial.png",
  },
  {
    id: "3",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh..",
    profileImage: "/images/testimonial.png",
  },
  {
    id: "4",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh..",
    profileImage: "/images/testimonial.png",
  },
  {
    id: "5",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh..",
    profileImage: "/images/testimonial.png",
  },
  {
    id: "6",
    name: "Mylene Biddle",
    date: "October 2025",
    headline:
      "Cannot say enough good things about this place. The facilities are top notch and every year they expand and build it even bigger and better.",
    placeholder:
      "Lorem ipsum dolor sit amet consectetur. Cursus fermentum non tincidunt urna. Eget mi est scelerisque mattis id varius nibh..",
    profileImage: "/images/testimonial.png",
  },
];

export default function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const parentColRef = useRef<HTMLDivElement>(null);

  // FIX: Initialize with sticky properties so it's visible on refresh
  const [stickyStyle, setStickyStyle] = useState<React.CSSProperties>({
    position: "sticky",
    top: "150px",
    width: "100%",
  });

  const leftColumnReviews = reviews.filter((_, i) => i % 2 === 0);
  const rightColumnReviews = reviews.filter((_, i) => i % 2 !== 0);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth < 768) {
        setStickyStyle({ position: "relative", width: "100%", top: "0" });
        return;
      }

      if (!sectionRef.current || !centerRef.current || !parentColRef.current)
        return;

      const section = sectionRef.current;
      const center = centerRef.current;
      const parentCol = parentColRef.current;

      const scrollY = window.scrollY;
      const stickyOffset = 150;
      const padding = 40;

      const sectionRect = section.getBoundingClientRect();
      const parentRect = parentCol.getBoundingClientRect();

      const sectionTop = sectionRect.top + scrollY;
      const sectionHeight = section.offsetHeight;
      const sectionBottom = sectionTop + sectionHeight;
      const centerHeight = center.offsetHeight;

      if (scrollY + stickyOffset < sectionTop + padding) {
        setStickyStyle({
          position: "absolute",
          top: `${padding}px`,
          width: `${parentRect.width}px`,
        });
      } else if (
        scrollY + stickyOffset + centerHeight >
        sectionBottom - padding
      ) {
        setStickyStyle({
          position: "absolute",
          bottom: `${padding}px`,
          top: "auto",
          width: `${parentRect.width}px`,
        });
      } else {
        setStickyStyle({
          position: "fixed",
          top: `${stickyOffset}px`,
          left: `${parentRect.left}px`,
          width: `${parentRect.width}px`,
          zIndex: 10,
        });
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-white py-24 relative overflow-visible"
    >
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="flex flex-col md:grid md:grid-cols-[1fr_300px_1fr] lg:grid-cols-[1fr_350px_1fr] gap-8 xl:gap-12 items-start">
          <div
            ref={parentColRef}
            className="order-first md:order-2 w-full h-auto md:h-full md:min-h-[500px] flex justify-center relative mb-16 md:mb-0"
          >
            <div
              ref={centerRef}
              style={stickyStyle}
              className="flex flex-col items-center justify-center text-center px-4"
            >
              <h2 className="text-3xl lg:text-3xl font-semibold text-[#2E2E2E] mb-4">
                Real Stories.
                <br />
                Happy Adventures!
              </h2>
              <p className="text-base md:text-xs text-gray-500 leading-relaxed mb-6 max-w-[450px] md:max-w-[280px]">
                Every adventure tells a story — and our guests tell the best
                ones. From first-time explorers to returning adventurers, hear
                what people love most about their all-inclusive escape.
              </p>
              <CTAButton text="Load More Reviews" isMobile={false} />
            </div>
          </div>

          <div className="w-full order-last md:contents">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:contents gap-y-12 gap-x-6">
              <div className="flex flex-col gap-12 items-center md:order-1">
                {leftColumnReviews.map((review) => (
                  <div
                    key={review.id}
                    className={review.id === "3" ? "xl:translate-x-24" : ""}
                  >
                    <ReviewCard review={review} />
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-12 items-center md:order-3">
                {rightColumnReviews.map((review) => (
                  <div
                    key={review.id}
                    className={review.id === "4" ? "xl:-translate-x-24" : ""}
                  >
                    <ReviewCard review={review} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div
      className={`${styles.reviewCardGroup} relative pt-28 w-full flex justify-center`}
      style={{ maxWidth: "286px" }}
    >
      <div
        className={`${styles.reviewCardBg} bg-brand-black transition-colors duration-300 rounded-[12px] pt-30 pb-6 px-5 text-white shadow-[0_16px_36px_rgba(0,0,0,0.18)] w-full`}
      >
        <p className="text-xs md:text-sm font-medium mb-2">{review.headline}</p>
        <p className="text-xs text-white/75 mb-4">{review.placeholder}</p>
        {/* <ReadMoreLink
          label="READ FULL STORY"
          className={`${styles.reviewCardCtaLink} transition-colors duration-300`}
          labelClassName="no-underline"
          arrowWrapperClassName={`${styles.reviewCardCtaArrow} transition-colors duration-300`}
        /> */}
      </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[160px] pointer-events-none">
        <div className="bg-white p-2 rounded-md shadow-lg">
          <Image
            src={review.profileImage}
            alt={review.name}
            width={160}
            height={115}
            className="rounded-md object-cover"
            unoptimized
          />
          <h4
            className="text-center text-2xl text-[#1F1F1F]"
            style={{ fontFamily: "cursive" }}
          >
            {review.name}
          </h4>
          <span className="block mx-auto mt-1 bg-[#F7A840] text-white text-xs px-4 py-1 rounded-full w-fit">
            {review.date}
          </span>
        </div>
      </div>
    </div>
  );
}
