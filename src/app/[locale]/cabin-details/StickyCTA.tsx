"use client";

import { useEffect, useState } from "react";
import { cabinDetailsData } from "../../../data/cabinDetailsData/cabinDetailsData";

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show CTA after scrolling past the hero section (roughly 400px)
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Only show on mobile
  return (
    <div
      className={`
        fixed bottom-0 left-0 right-0 z-50 
        bg-white border-t border-gray-200 shadow-lg
        transform transition-transform duration-300 ease-in-out
        md:hidden
        ${isVisible ? "translate-y-0" : "translate-y-full"}
      `}
    >
      <div className="flex items-center justify-between px-4 py-3 safe-area-inset-bottom">
        {/* Price Info */}
        <div className="flex flex-col">
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-bold text-gray-900">From $299</span>
            <span className="text-sm text-gray-500">/night</span>
          </div>
          <span className="text-xs text-gray-500">
            {cabinDetailsData.rating.value} rating ·{" "}
            {cabinDetailsData.rating.totalReviews} reviews
          </span>
        </div>

        {/* Book Now Button */}
        <button
          className="
            px-6 py-2.5 
            bg-[#494745] hover:bg-[#3a3937] 
            text-white font-medium text-sm
            rounded-lg
            transition-colors duration-200
            shadow-sm
          "
          onClick={() => {
            // Scroll to booking section or open booking modal
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          Check Availability
        </button>
      </div>
    </div>
  );
};

export default StickyCTA;
