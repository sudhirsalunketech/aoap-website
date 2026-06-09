"use client";

import Lottie from "lottie-react";

import CTAButtonV2 from "../common/CTAButtonV2";
import { OfferDialogHeading } from "./OfferDialogHeading";
import { OfferPromoCodeBox } from "./OfferPromoCodeBox";
import { OfferDialogSubHeading } from "./OfferDialogSubHeading";
import confettiLottie from "@/assets/lottie/confetti.json";

type OfferDialogStep3Props = {
  onDone: (isConfirmed?: boolean) => void;
};

export function OfferDialogStep3({ onDone }: OfferDialogStep3Props) {
  const handleExplore = () => {
    onDone(true);
  };

  return (
    <>
      <OfferDialogHeading title="You're In!" />

      <OfferDialogSubHeading>
        Welcome to the AOAP club. Use JUNE300 at checkout and the credit will be
        applied with your booking.
      </OfferDialogSubHeading>

      <OfferPromoCodeBox />
      <Lottie
        animationData={confettiLottie}
        loop={false}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none"
      />

      <div className="w-full space-y-3">
        <CTAButtonV2
          variant="dark"
          text="Book Now"
          className="w-full !p-2.5 !bg-(--accent-green)"
          textClassName="text-base"
          iconSrc="/images/svg/arrow-forward-white.svg"
          onClick={handleExplore}
        />

        <button
          type="button"
          onClick={() => onDone()}
          className="text-sm text-(--accent-green) underline underline-offset-2 pr-8"
        >
          No thanks, maybe later
        </button>
      </div>
    </>
  );
}
