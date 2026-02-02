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
        h-full
        max-w-[380px]
        mx-auto
        flex
        flex-col
        ${className}
      `}
    >
      <Image
        src={topBorder}
        alt=""
        width={380}
        height={42}
        className="w-full h-auto"
      />

      <div className="bg-[#2E4A38] px-5 py-6 text-white flex flex-col flex-1">
        {children}
      </div>

      <Image
        src={bottomBorder}
        alt=""
        width={380}
        height={42}
        className="w-full h-auto"
      />
    </div>
  );
}
