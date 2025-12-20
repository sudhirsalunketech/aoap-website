"use client";

import Image from "next/image";
import React from "react";

export default function GreenCard({
  children,
  className = "",
  topBorder = "/images/invest-with-us-images/top-bold-grunge.png",
  bottomBorder = "/images/invest-with-us-images/bottom-bold-grunge.png",
}) {
  return (
    <div
      className={`relative bg-[#2E4A38] rounded-[18px] text-white px-8 py-12 shadow-lg overflow-hidden ${className}`}
    >
      {/* Top border */}
      <Image
        src={topBorder}
        alt=""
        width={500}
        height={40}
        className="absolute top-0 left-0 w-full object-cover pointer-events-none"
      />

      {/* Bottom border */}
      <Image
        src={bottomBorder}
        alt=""
        width={500}
        height={40}
        className="absolute bottom-0 left-0 w-full object-cover pointer-events-none"
      />

      {/* content container */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
