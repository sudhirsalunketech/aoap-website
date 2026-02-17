"use client";
import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";
import React, { useRef, useState } from "react";
import backArrow from "../../../../../public/images/svg/back-arrow-icon.svg";
import nextArrow from "../../../../../public/images/svg/next-arrow-icon.svg";
import { CabinData } from "./data";

const cabinDescriptionText = `Escape to AOAP's Rustic Lakeside Cabin — a modern getaway designed for comfort and adventure. Enjoy breathtaking lake views, morning coffee on your private deck, and direct access to trails and recreation. Each cabin is equipped with a cozy living space, kitchenette, outdoor firepit, and BBQ grill. Perfect for families, couples, or solo explorers seeking nature without compromising comfort.`;

const CabinDescription = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 320; // Adjust based on your card width + gap
      if (direction === "left") {
        current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <section className="mt-3 space-y-4 md:space-y-6 bg-white rounded-2xl md:rounded-none shadow-sm p-4 md:p-6">
        <div>
          <h1 className={`${styles.sectionLabel} !text-xl md:!text-2xl`}>
            About this cabin
          </h1>

          {/* Mobile: Clamped text with Read More toggle */}
          <div className="md:hidden">
            <p
              className={`
                text-sm text-gray-700 leading-relaxed mt-4
                ${!isExpanded ? "line-clamp-3" : ""}
              `}
            >
              {cabinDescriptionText}
            </p>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-3 px-5 py-2 text-sm font-medium text-gray-900 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors"
            >
              {isExpanded ? "Show Less" : "Read More"}
            </button>
          </div>

          {/* Desktop: Full text */}
          <div className="hidden md:block">
            <p className="text-base text-gray-700 leading-relaxed">
              {cabinDescriptionText}
            </p>
            <button className="mt-4 px-4 py-2 text-sm font-medium text-gray-900 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors hidden">
              Read more
            </button>
          </div>
        </div>

        <div>
          {/* cabin Image section */}
          <div className="w-full">
            {/* Header with Arrows */}
            <div className="flex mb-3 md:mb-4 justify-between items-center">
              <h1
                className={`${styles.sectionLabel} !text-base md:!text-[18px]`}
              >
                Where you&apos;ll sleep
              </h1>
              <div className="flex gap-2 md:gap-3">
                <button
                  onClick={() => scroll("left")}
                  className="hover:opacity-75 transition p-1"
                  aria-label="Previous room"
                >
                  <Image
                    src={backArrow}
                    width={24}
                    height={24}
                    alt="back"
                    className="w-5 h-5 md:w-6 md:h-6"
                  />
                </button>
                <button
                  onClick={() => scroll("right")}
                  className="hover:opacity-75 transition p-1"
                  aria-label="Next room"
                >
                  <Image
                    src={nextArrow}
                    width={24}
                    height={24}
                    alt="next"
                    className="w-5 h-5 md:w-6 md:h-6"
                  />
                </button>
              </div>
            </div>

            {/* Slider Container */}
            <div
              ref={scrollRef}
              className="flex gap-3 md:gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x -mx-4 px-4 md:mx-0 md:px-0"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {CabinData.sleeping_arrangements.map((room) => (
                <div
                  key={room.id}
                  className="w-[240px] md:min-w-[300px] snap-start flex-shrink-0"
                >
                  {/* 1. Image Container */}
                  <div className="relative rounded-xl overflow-hidden shadow-sm">
                    <Image
                      src={room.image_url}
                      alt={room.room_name || "room Image"}
                      width={300}
                      height={256}
                      className="w-full h-48 md:h-64 object-cover block"
                    />

                    {/* The White Label "Hug" - Positioned inside the image */}
                    {room.room_name && (
                      <div className="absolute bottom-0 left-0 bg-white rounded-tr-xl px-3 md:px-4 py-1.5 md:py-2 shadow-sm">
                        <h4
                          className={`${styles.labelPoppins} !text-xs md:!text-sm !font-bold !text-black`}
                        >
                          {room.room_name}
                        </h4>
                      </div>
                    )}
                  </div>

                  {/* 2. Detail Section - Positioned below the image */}
                  {room.bed_type && (
                    <div className="mt-2 md:mt-3 px-1">
                      <h5
                        className={`${styles.labelPoppins} !text-xs md:!text-sm`}
                      >
                        {room.bed_type}
                      </h5>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CabinDescription;
