"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import CTAButtonV2 from "../common/CTAButtonV2/CTAButtonV2";
import ReadMoreLink from "../news-listing/ReadMoreLink";
import { Dialog, DialogContent } from "./dialog";
import { reviews, type Review } from "../../lib/constants/reviewsData";
import styles from "./styles/ReviewsSection.module.scss";
import { useMobile } from "@/hooks/useMobile";
import { dancingScript } from "@/lib/fonts/dancing-script";

export default function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const centerRef = useRef<HTMLDivElement>(null);
  const parentColRef = useRef<HTMLDivElement>(null);
  const isMobile = useMobile();
  const [showAllMobileReviews, setShowAllMobileReviews] = useState(false);

  // FIX: Initialize with sticky properties so it's visible on refresh
  const [stickyStyle, setStickyStyle] = useState<React.CSSProperties>({
    position: "sticky",
    top: "150px",
    width: "100%",
  });

  const leftColumnReviews = reviews.filter((_, i) => i % 2 === 0);
  const rightColumnReviews = reviews.filter((_, i) => i % 2 !== 0);

  // For mobile view: combine all reviews and show only 2 initially
  const allReviews = reviews;
  const mobileReviewsToShow = showAllMobileReviews
    ? allReviews
    : allReviews.slice(0, 2);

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
      className={`${dancingScript.variable} bg-white pb-14 lg:pb-24 relative overflow-visible`}
    >
      <div className={`mx-auto max-w-[1400px] px-6 ${isMobile ? "" : "pl-90"}`}>
        <div className="flex flex-col md:grid md:grid-cols-[1fr_200px_1fr] lg:grid-cols-[1fr_380px_1fr] md:gap-4 lg:gap-10 items-start">
          <div
            ref={parentColRef}
            className="order-first md:order-2 w-full h-auto md:h-full md:min-h-[500px] flex justify-center relative mb-16 md:mb-0"
          >
            <div
              ref={centerRef}
              style={stickyStyle}
              className="flex flex-col gap-3 items-center justify-center text-center px-4"
            >
              <h2 className="text-3xl md:text-2xl lg:text-4xl font-semibold text-[var(--brand-black)]">
                Hear From the
                <br />
                Trailblazers
              </h2>
              <p className="text-sm leading-relaxed mb-6 max-w-[450px] md:max-w-[350px]">
                We didn&apos;t just build a resort; we built a community of
                explorers. Discover why our guests return season after season
                for the perfect mix of high-octane racing and luxury relaxation.
              </p>
              {/* <CTAButton text="Load More Reviews" isMobile={false} /> */}
            </div>
          </div>

          <div className="w-full order-last md:contents">
            {/* Mobile View - Single column with 2 cards initially */}
            <div className="block min-[426px]:hidden flex flex-col gap-20 items-center">
              {mobileReviewsToShow.map((review) => (
                <div key={review.id} className="w-full">
                  <ReviewCard review={review} />
                </div>
              ))}
              {!showAllMobileReviews && allReviews.length > 2 && (
                <div className="w-full flex justify-center -mt-12">
                  <CTAButtonV2
                    text="Load More Reviews"
                    variant="orange"
                    onClick={() => setShowAllMobileReviews(true)}
                  />
                </div>
              )}
            </div>

            {/* Desktop View - Two columns */}
            <div className="hidden min-[426px]:contents">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:contents gap-y-12 gap-x-6">
                <div className="flex flex-col gap-12 items-center md:order-1">
                  {leftColumnReviews.map((review) => (
                    <div
                      key={review.id}
                      className={review.id === "3" ? "xl:translate-x-23" : ""}
                    >
                      <ReviewCard review={review} />
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-12 items-center md:order-3">
                  {rightColumnReviews.map((review) => (
                    <div
                      key={review.id}
                      className={review.id === "4" ? "xl:-translate-x-23" : ""}
                    >
                      <ReviewCard review={review} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewCard({ review }: { review: Review }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [needsTruncation, setNeedsTruncation] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const hiddenRef = useRef<HTMLDivElement>(null);
  const isMobile = useMobile();

  const headline = review.headline || "";
  const fullText = review.placeholder || "";
  const combinedText = `${headline} ${fullText}`.trim();

  useEffect(() => {
    const checkTruncation = () => {
      if (contentRef.current && hiddenRef.current && combinedText) {
        const visibleElement = contentRef.current;
        const hiddenElement = hiddenRef.current;

        // Get computed styles from visible element
        const computedStyle = window.getComputedStyle(visibleElement);
        const parentElement = visibleElement.parentElement;
        const parentWidth = parentElement
          ? parentElement.clientWidth - 40
          : 256;

        // Set up hidden element with same styles (including font-medium for bold)
        hiddenElement.style.position = "absolute";
        hiddenElement.style.visibility = "hidden";
        hiddenElement.style.width = `${parentWidth}px`;
        hiddenElement.style.fontSize = computedStyle.fontSize;
        hiddenElement.style.lineHeight = computedStyle.lineHeight;
        hiddenElement.style.fontFamily = computedStyle.fontFamily;
        hiddenElement.style.fontWeight = "500"; // font-medium equivalent
        hiddenElement.style.letterSpacing = computedStyle.letterSpacing;
        hiddenElement.style.padding = "0";
        hiddenElement.style.margin = "0";
        hiddenElement.style.whiteSpace = "normal";
        hiddenElement.style.wordWrap = "break-word";

        // Force reflow
        void hiddenElement.offsetHeight;

        // Measure full height (without line-clamp)
        const fullHeight = hiddenElement.scrollHeight;

        // Measure clamped height (with line-clamp-3)
        const lineHeight = parseFloat(computedStyle.lineHeight) || 16;
        const maxClampedHeight = lineHeight * 3;

        // Also check character count as a fallback
        const charCountCheck = combinedText.length > 150;

        setNeedsTruncation(fullHeight > maxClampedHeight || charCountCheck);
      }
    };

    // Check after a delay to ensure layout is complete
    const timeoutId = setTimeout(checkTruncation, 250);
    window.addEventListener("resize", checkTruncation);

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener("resize", checkTruncation);
    };
  }, [combinedText]);

  const handleReadMore = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsModalOpen(true);
  };

  return (
    <>
      {/* Mobile View - Side by side layout */}
      <div
        className={`block min-[426px]:hidden ${styles.reviewCardGroup} relative w-full flex items-start gap-0`}
      >
        {/* White card with photo - Left side */}
        <div className="relative z-10 flex-shrink-0">
          <div className="mt-[-60px] bg-white pt-2 pb-4 px-2 rounded-md shadow-lg w-[100px]">
            <Image
              src={review.profileImage}
              alt={review.name}
              width={160}
              height={115}
              className="rounded-md relative object-cover w-full !h-[80px] object-top"
              unoptimized
            />
            <h4
              className="text-center md:text-2xl text-[#1F1F1F] pt-2"
              style={{ fontFamily: "var(--font-dancing-script), cursive" }}
            >
              {review.name}
            </h4>
          </div>
        </div>

        {/* Dark gray card with testimonial - Overlaps from right */}
        <div
          className={`${styles.reviewCardBg} bg-brand-black transition-colors duration-300 rounded-[12px] pt-4 pb-6 px-4 text-white flex-1 ml-[-48px] pl-[60px]`}
        >
          {combinedText && (
            <>
              {/* Hidden element for measurement */}
              <div
                ref={hiddenRef}
                className="text-xs font-medium text-white/75"
                style={{
                  position: "absolute",
                  visibility: "hidden",
                  opacity: 0,
                  pointerEvents: "none",
                  top: 0,
                  left: "1.25rem",
                  width: "calc(100% - 2.5rem)",
                  maxWidth: "256px",
                  zIndex: -1,
                }}
              >
                {combinedText}
              </div>
              {/* Visible content with conditional truncation */}
              <div
                ref={contentRef}
                className={`text-xs mb-4 text-white ${
                  needsTruncation ? "line-clamp-3 font-medium" : "font-medium"
                }`}
              >
                <span className="font-medium">
                  {headline} {fullText}
                </span>
              </div>
              <ReadMoreLink
                href="#"
                onClick={handleReadMore}
                label="READ FULL REVIEW"
                className={`${styles.reviewCardCtaLink} transition-colors duration-300`}
                labelClassName="no-underline group-hover:!text-[var(--brand-orange)]"
                arrowWrapperClassName="group-hover:!border-[var(--brand-orange)] group-hover:!bg-[var(--brand-orange)]"
              />
            </>
          )}
        </div>
      </div>

      {/* Desktop View - Original layout */}
      <div
        className={`hidden min-[426px]:block ${styles.reviewCardGroup} relative pt-28 w-full flex justify-center`}
        style={{ maxWidth: "286px" }}
      >
        <div
          className={`${styles.reviewCardBg} bg-brand-black transition-colors duration-300 rounded-[12px] pt-30 pb-6 px-4 lg:px-5 text-white w-full`}
        >
          {combinedText && (
            <>
              {/* Hidden element for measurement */}
              <div
                ref={hiddenRef}
                className="text-xs md:text-sm font-medium text-white/75"
                style={{
                  position: "absolute",
                  visibility: "hidden",
                  opacity: 0,
                  pointerEvents: "none",
                  top: 0,
                  left: "1.25rem",
                  width: "calc(100% - 2.5rem)",
                  maxWidth: "256px",
                  zIndex: -1,
                }}
              >
                {combinedText}
              </div>
              {/* Visible content with conditional truncation */}
              <div
                ref={contentRef}
                className={`text-xs md:text-sm mb-4 text-white ${
                  needsTruncation ? "line-clamp-3 font-medium" : "font-medium"
                }`}
              >
                <span className="font-medium">
                  {headline} {fullText}
                </span>
              </div>
              <ReadMoreLink
                href="#"
                onClick={handleReadMore}
                label="READ FULL REVIEW"
                className={`${styles.reviewCardCtaLink} transition-colors duration-300`}
                labelClassName="no-underline group-hover:!text-[var(--brand-orange)]"
                arrowWrapperClassName="hidden"
              />
            </>
          )}
        </div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[160px] pointer-events-none">
          <div className="bg-white pt-2 pb-4 px-2 rounded-md shadow-lg">
            <Image
              src={review.profileImage}
              alt={review.name}
              width={160}
              height={115}
              className="rounded-md relative object-cover w-full !h-[115px] object-top"
              unoptimized
            />
            <h4
              className="text-center text-2xl text-[#1F1F1F] pt-2"
              style={{ fontFamily: "var(--font-dancing-script), cursive" }}
            >
              {review.name}
            </h4>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent
          className={`max-w-[310px] md:max-w-[520px] bg-white p-0 rounded-lg overflow-hidden shadow-2xl max-h-[85vh] flex flex-col ${styles.reviewModal}`}
        >
          <div
            className={`p-6 md:p-8 overflow-y-auto max-h-[75vh] ${styles.reviewModalContent}`}
          >
            {/* Profile Section */}
            <div className="flex flex-col items-center mb-8">
              <div className="bg-white pt-2 pb-4 px-2 rounded-md shadow-lg w-[160px] relative">
                <Image
                  src={review.profileImage}
                  alt={review.name}
                  width={160}
                  height={115}
                  className="rounded-md relative object-cover w-full !h-[115px] object-top"
                  unoptimized
                />
                <h4
                  className="text-center text-xl md:text-xxl pt-2"
                  style={{ fontFamily: "var(--font-dancing-script), cursive" }}
                >
                  {review.name}
                </h4>
                {/* <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#F7A840] text-white text-xs px-4 py-1 rounded-full w-fit whitespace-nowrap">
                  {review.date}
                </span> */}
              </div>
            </div>

            {/* Review Content */}
            <div className="text-[#1F1F1F] space-y-4">
              {headline && (
                <p className="text-md font-medium leading-relaxed">
                  {headline}
                </p>
              )}
              {fullText && (
                <p className="font-normal text-sm md:text-base text-gray-700 leading-relaxed">
                  {fullText}
                </p>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
