"use client";

import CTAButtonV2 from "./CTAButtonV2";

type BookCallCTAProps = {
  width?: string; // default 300px
};

export default function BookCallCTA({ width = "300px" }: BookCallCTAProps) {
  return (
    <div className="relative w-full h-[48px]" style={{ maxWidth: width }}>
      <CTAButtonV2
        text=""
        variant="orange"
        iconSrc="/icons/orange-circle-arrow.svg"
        onClick={() =>
          window.open(
            "https://www.campspot.com/book/americas-outdoor-adventure-park",
            "_blank"
          )
        }
        className="!w-full !h-[48px] !rounded-full px-6 text-transparent"
      />

      {/* Centered white text */}
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[14px] sm:text-base font-semibold text-white leading-tight">
          Book a Call
        </span>
        <span className="text-[10px] sm:text-xs text-white leading-tight">
          Due Diligence Sent After Booking
        </span>
      </div>
    </div>
  );
}
