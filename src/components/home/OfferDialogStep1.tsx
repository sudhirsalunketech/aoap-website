import { CommonInput } from "../common/CommonInput";
import CTAButtonV2 from "../common/CTAButtonV2";
import { OfferDialogHeading } from "./OfferDialogHeading";

type OfferDialogStep1Props = {
  onNext: () => void;
};

export function OfferDialogStep1({ onNext }: OfferDialogStep1Props) {
  return (
    <>
      <OfferDialogHeading title="Get $300 Resort Credit" />

      <p className="text-gray-500">
        $300 in resort credit before June 30. Use it on your next visit — no
        rush on when you travel.
      </p>

      <CommonInput
        placeholder="Enter Your Email Address"
        containerClassName="w-full"
        className="w-full p-4"
      />

      <div className="w-full space-y-1">
        <CTAButtonV2
          variant="dark"
          text="Count me in"
          className="w-full !p-2.5"
          textClassName="text-base"
          iconSrc="/images/svg/arrow-forward-white.svg"
          onClick={onNext}
        />
        <span className="text-sm inline-block w-full">
          Offer expires June 30, 2026. Credit applied at the resort.
        </span>
      </div>
    </>
  );
}
