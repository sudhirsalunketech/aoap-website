"use client";

import { useMemo } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import Lottie from "lottie-react";
import { useForm } from "react-hook-form";
import { Link } from "@/i18n/navigation";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { OfferDialogHeading } from "./OfferDialogHeading";
import { OfferDialogScenicFooter } from "./OfferDialogScenicFooter";
import { OfferDialogSubHeading } from "./OfferDialogSubHeading";
import { OfferDialogStepInput } from "./OfferDialogStepInput";
import { OfferPromoCodeBox } from "./OfferPromoCodeBox";

import {
  CampaignStep,
  getOfferDialogStepSchema,
  OfferDialogStepFormValues,
} from "@/schemas/home";
import { CampaignStepType } from "@/types/home";
import confettiLottie from "@/assets/lottie/confetti.json";

type OfferDialogStepProps = {
  step: CampaignStep;
  promoCode?: string;
  isLastStep: boolean;
  onNext: () => Promise<void>;
  onDone: () => Promise<void>;
  countryCode: string;
  values: OfferDialogStepFormValues;
  setValues: React.Dispatch<React.SetStateAction<OfferDialogStepFormValues>>;
  setCountryCode: React.Dispatch<React.SetStateAction<string>>;
};

export function OfferDialogStep({
  step,
  promoCode,
  isLastStep,
  onNext,
  onDone,
  values,
  setValues,
  countryCode,
  setCountryCode,
}: OfferDialogStepProps) {
  const stepSchema = useMemo(() => getOfferDialogStepSchema(step), [step]);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OfferDialogStepFormValues>({
    resolver: zodResolver(stepSchema),
    values,
  });

  const buttonText = step.buttonText?.trim() || "Continue";
  const showPrivacyTerms = step.campaignStepType === CampaignStepType.PHONE;
  const showPromoCode = isLastStep && Boolean(promoCode?.trim());

  const onValid = async () => {
    if (step.buttonUrl) {
      window.open(step.buttonUrl, "_blank", "noopener,noreferrer");
    }

    if (isLastStep) {
      await onDone();
      return;
    }

    await onNext();
  };

  return (
    <>
      <OfferDialogHeading title={step.headline} />

      {step.body && <OfferDialogSubHeading>{step.body}</OfferDialogSubHeading>}

      <OfferDialogStepInput
        step={step}
        control={control}
        errors={errors}
        countryCode={countryCode}
        setCountryCode={setCountryCode}
        setValues={setValues}
      />

      {showPromoCode && <OfferPromoCodeBox promoCode={promoCode!} />}

      {isLastStep && (
        <Lottie
          animationData={confettiLottie}
          loop={false}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full pointer-events-none"
        />
      )}

      <OfferDialogScenicFooter
        className={showPrivacyTerms ? "space-y-6" : undefined}
      >
        <CTAButtonV2
          variant="dark"
          disabled={isSubmitting}
          text={buttonText}
          className="w-full !p-2.5 !bg-(--accent-green)"
          showAnimation
          textClassName="text-base"
          iconSrc="/images/svg/arrow-forward-white.svg"
          onClick={handleSubmit(onValid)}
        />

        {step.description && (
          <span className="text-sm inline-block w-full">
            {step.description}
          </span>
        )}

        {showPrivacyTerms && (
          <p className="relative z-10 text-sm text-gray-400 text-center">
            By submitting this form, you consent to receive recurring automated
            marketing and informational text messages from AOAP, including
            promotions, cart reminders, booking updates, and other related
            messages. Consent is not a condition of purchase. Msg & data rates
            may apply. Msg frequency varies. Text HELP for help. Reply STOP to
            unsubscribe. View our &nbsp;
            <Link href="/privacy-policy" className="!text-blue-600 underline">
              Privacy Policy
            </Link>{" "}
            & &nbsp;
            <Link
              href="/terms-and-conditions"
              className="!text-blue-600 underline"
            >
              Terms of Service
            </Link>
            .
          </p>
        )}
      </OfferDialogScenicFooter>
    </>
  );
}
