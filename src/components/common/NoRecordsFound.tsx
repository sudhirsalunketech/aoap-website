"use client";

import React from "react";
import Image from "next/image";

type NoRecordsFoundProps = {
  message?: string;
  className?: string;
};

export default function NoRecordsFound({
  message = "No records found",
  className = "",
}: NoRecordsFoundProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center py-12 ${className}`}
    >
      <Image
        src="/images/svg/empty-cart.svg"
        alt="No Content"
        width={80}
        height={80}
        className="mb-4 opacity-50"
      />
      <p className="text-gray-600 font-medium text-lg">{message}</p>
    </div>
  );
}
