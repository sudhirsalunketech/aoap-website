"use client";

import { useState } from "react";
import { isAxiosError } from "axios";

import Logo from "@/components/ui/Logo";
import { OfferDialogStep } from "./OfferDialogStep";

import { requests } from "@/lib/api/home";
import {
  Campaign,
  CampaignStep,
  defaultOfferDialogValues,
  OfferDialogStepFormValues,
} from "@/schemas/home";
import { CampaignStepType } from "@/types/home";
import showToast from "@/lib/toast";
import { DEFAULT_ERROR_MESSAGE } from "@/constants/common";

type OfferDialogContentPanelProps = {
  campaign: Campaign;
  steps: CampaignStep[];
  stepIndex: number;
  setStepIndex: React.Dispatch<React.SetStateAction<number>>;
  handleOpenChange: (nextOpen: boolean) => void;
};

export function OfferDialogContentPanel({
  campaign,
  steps,
  stepIndex,
  setStepIndex,
  handleOpenChange,
}: OfferDialogContentPanelProps) {
  const currentStep = steps[stepIndex];
  const isLastStep = stepIndex >= steps.length - 1;
  const [countryCode, setCountryCode] = useState<string>("+1");
  const [values, setValues] = useState<OfferDialogStepFormValues>(
    defaultOfferDialogValues
  );

  const submitCampaignProgress = async () => {
    if (
      (currentStep.campaignStepType === CampaignStepType.PHONE ||
        currentStep.campaignStepType === CampaignStepType.EMAIL) &&
      stepIndex === steps.length - 2
    ) {
      await requests.postCampaign({
        campaignId: Number(campaign.campaignId),
        email: values.email,
        phoneNo: values.phoneNumber
          ? `${countryCode}${values.phoneNumber}`
          : undefined,
        currentStepId: currentStep.campaignStepId,
      });
    }
  };

  const handleNext = async () => {
    try {
      await submitCampaignProgress();
      setStepIndex((prev) => prev + 1);
    } catch (e) {
      if (isAxiosError(e)) {
        showToast.error(
          "Error",
          e.response?.data?.message ?? DEFAULT_ERROR_MESSAGE
        );
      }
    }
  };

  const handleDone = async () => {
    try {
      await submitCampaignProgress();
      handleOpenChange(false);
    } catch (e) {
      if (isAxiosError(e)) {
        showToast.error(
          "Error",
          e.response?.data?.message ?? DEFAULT_ERROR_MESSAGE
        );
      }
    }
  };

  if (!currentStep) {
    return <></>;
  }

  return (
    <div className="w-full text-center flex flex-col items-center p-10 gap-5 relative">
      <Logo
        variant="black-without-text"
        width={180}
        height={48}
        wrapInLink={false}
        className="absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-2/5 bg-white w-45 h-45 rounded-t-full px-4 pt-6"
      />
      <OfferDialogStep
        key={currentStep.campaignStepId}
        step={currentStep}
        promoCode={campaign.promoCode}
        isLastStep={isLastStep}
        onNext={handleNext}
        onDone={handleDone}
        countryCode={countryCode}
        setCountryCode={setCountryCode}
        values={values}
        setValues={setValues}
      />
    </div>
  );
}
