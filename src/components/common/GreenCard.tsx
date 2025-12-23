"use client";

import Image from "next/image";
import React from "react";

interface GreenCardProps {
  children: React.ReactNode;
  className?: string;
  topBorder?: string;
  bottomBorder?: string;
}

export default function GreenCard({
  children,
  className = "",
  topBorder = "/images/invest-with-us-images/top-bold-grunge.png",
  bottomBorder = "/images/invest-with-us-images/bottom-bold-grunge.png",
}: GreenCardProps) {
  return (
    <div
      className={`
        relative
        max-w-[420px]
        mx-auto
        flex
        flex-col
        ${className}
      `}
    >
      {/* TOP BORDER */}
      <Image
        src={topBorder}
        alt=""
        width={420}
        height={56}
        className="w-full h-auto pointer-events-none select-none"
      />

      {/* CONTENT BOX */}
      <div
        className="
          bg-[#2E4A38]
          px-8
          py-10
          text-white
          shadow-md
          flex
          flex-col
          items-start
          justify-start
          min-h-[170px]
          max-w-[340]
        "
      >
        {children}
      </div>

      {/* BOTTOM BORDER */}
      <Image
        src={bottomBorder}
        alt=""
        width={420}
        height={56}
        className="w-full h-auto pointer-events-none select-none"
      />
    </div>
  );
}
