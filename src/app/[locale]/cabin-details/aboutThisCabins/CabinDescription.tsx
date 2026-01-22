"use client";
import CommonButton from "@/components/common/CommonButton/page";
import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";
import React, { useRef } from "react";
import backArrow from "../../../../../public/images/svg/back-arrow-icon.svg";
import nextArrow from "../../../../../public/images/svg/next-arrow-icon.svg";
import { CabinData } from "./data";

const CabinDescription = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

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
      <section className={`mt-3 space-y-6 bg-white shadow-sm p-6`}>
        <div>
          <h1 className={`${styles.sectionLabel}`}>About this cabin</h1>
          <p>
            Escape to AOAP&apos;s Rustic Lakeside Cabin — a modern getaway
            designed for comfort and adventure. Enjoy breathtaking lake views,
            morning coffee on your private deck, and direct access to trails and
            recreation. Each cabin is equipped with a cozy living space,
            kitchenette, outdoor firepit, and BBQ grill. Perfect for families,
            couples, or solo explorers seeking nature without compromising
            comfort.
          </p>
          <CommonButton label={"Read more"} className="mt-4 w-[110px]" />
        </div>
        <div>
          {/* cabin Image sction */}
          <div className="w-full">
            {/* Header with Arrows */}
            <div className="flex mb-4 justify-between items-center">
              <h1 className={`${styles.sectionLabel} !text-[18px]`}>
                Where you&apos;ll sleep
              </h1>
              <div className="flex gap-3">
                <button
                  onClick={() => scroll("left")}
                  className="hover:opacity-75 transition"
                >
                  <Image src={backArrow} width={24} height={24} alt="back" />
                </button>
                <button
                  onClick={() => scroll("right")}
                  className="hover:opacity-75 transition"
                >
                  <Image src={nextArrow} width={24} height={24} alt="next" />
                </button>
              </div>
            </div>

            {/* Slider Container */}
            <div
              ref={scrollRef}
              className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth snap-x"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {CabinData.sleeping_arrangements.map((room) => (
                <div key={room.id} className="min-w-[300px] snap-start">
                  {/* 1. Image Container */}
                  <div className="relative rounded-xl overflow-hidden shadow-sm">
                    <Image
                      src={room.image_url}
                      alt={room.room_name || "room Image"}
                      width={300}
                      height={256}
                      className="w-full h-64 object-cover block"
                    />

                    {/* The White Label "Hug" - Positioned inside the image */}
                    {room.room_name && (
                      <div className="absolute bottom-0 left-0 bg-white rounded-tr-xl px-4 py-2 shadow-sm">
                        <h4
                          className={`${styles.labelPoppins} !font-[14px] !font-bold !text-black`}
                        >
                          {room.room_name}
                        </h4>
                      </div>
                    )}
                  </div>

                  {/* 2. Detail Section - Positioned below the image */}
                  {room.bed_type && (
                    <div className="mt-3 px-1">
                      <h5 className={styles.labelPoppins}>{room.bed_type}</h5>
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
