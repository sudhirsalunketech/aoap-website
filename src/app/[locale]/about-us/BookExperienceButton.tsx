"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2";

export default function BookExperienceButton() {
  const campspotUrl =
    process.env.NEXT_PUBLIC_CAMPSPOT_URL ??
    "https://www.campspot.com/book/americas-outdoor-adventure-park";

  return (
    <CTAButtonV2
      text="Book My Experience"
      className="item-center justify-center"
      showAnimation
      onClick={() => {
        if (typeof window !== "undefined") {
          window.open(campspotUrl, "_blank", "noopener,noreferrer");
        }
      }}
    />
  );
}
