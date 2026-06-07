"use client";

import { useRouter } from "@/i18n/navigation";
import CTAButtonV2 from "../common/CTAButtonV2";
import { OfferDialogHeading } from "./OfferDialogHeading";
import { OfferDialogScenicFooter } from "./OfferDialogScenicFooter";
import { OfferPromoCodeBox } from "./OfferPromoCodeBox";

type OfferDialogStep3Props = {
  onDone: () => void;
};

export function OfferDialogStep3({ onDone }: OfferDialogStep3Props) {
  const router = useRouter();

  const handleExplore = () => {
    onDone();
    router.push("/");
  };

  return (
    <>
      <OfferDialogHeading title="You're In!" />

      <p className="text-gray-500">
        Welcome to the AOAP club. Use JUNE300 at checkout and the credit will be
        applied with your booking.
      </p>

      <OfferPromoCodeBox />

      <div className="w-full space-y-3">
        <CTAButtonV2
          variant="dark"
          text="Explore Experiences"
          className="w-full !p-2.5"
          textClassName="text-base"
          iconSrc="/images/svg/arrow-forward-white.svg"
          onClick={handleExplore}
        />

        <button
          type="button"
          onClick={onDone}
          className="text-sm text-(--accent-green) underline underline-offset-2 pr-8"
        >
          No thanks, maybe later
        </button>
      </div>

      <OfferDialogScenicFooter />
    </>
  );
}
