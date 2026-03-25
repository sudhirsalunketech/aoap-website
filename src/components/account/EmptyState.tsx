"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import Image from "next/image";

interface EmptyStateProps {
  title: string;
  subtitle: string;
  imageSrc: string;
  ctaText?: string;
  onClick?: () => void;
}

export default function EmptyState({
  title,
  subtitle,
  imageSrc,
  ctaText = "Get Started",
  onClick,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen 2xl:min-h-[70vh] text-center px-4">
      <Image
        src={imageSrc}
        alt="Empty state"
        width={280}
        height={280}
        className="mb-6"
      />

      <h2 className="text-xl md:text-2xl font-normal text-black font-['Poppins']">
        {title}
      </h2>

      <p className="text-sm md:text-base text-gray-500 mt-2">{subtitle}</p>

      {ctaText && (
        <CTAButtonV2
          text={ctaText}
          variant="orange"
          iconSrc="/images/svg/arrow-forward.svg"
          className="mt-4 !text-base !w-[170px]"
          onClick={onClick}
        />
      )}
    </div>
  );
}
