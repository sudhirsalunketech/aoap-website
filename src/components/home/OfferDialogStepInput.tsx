"use client";

import { Control, Controller, FieldErrors } from "react-hook-form";

import { CommonInput } from "@/components/common/CommonInput";
import PhoneInput from "@/components/common/form-fields/PhoneInput";

import { CampaignStep, OfferDialogStepFormValues } from "@/schemas/home";
import { CampaignStepType } from "@/types/home";

type OfferDialogStepInputProps = {
  step: CampaignStep;
  control: Control<OfferDialogStepFormValues>;
  errors: FieldErrors<OfferDialogStepFormValues>;
  countryCode: string;
  setCountryCode: React.Dispatch<React.SetStateAction<string>>;
  setValues: React.Dispatch<React.SetStateAction<OfferDialogStepFormValues>>;
};

export function OfferDialogStepInput({
  step,
  control,
  errors,
  countryCode,
  setCountryCode,
  setValues,
}: OfferDialogStepInputProps) {
  switch (step.campaignStepType) {
    case CampaignStepType.EMAIL:
      return (
        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <CommonInput
              placeholder={step.label?.trim() || "Enter Your Email Address"}
              containerClassName="w-full text-left"
              className="w-full p-4"
              value={field.value}
              onChange={(event) => {
                const nextValue = event.currentTarget.value;
                field.onChange(nextValue);
                setValues((prev) => ({ ...prev, email: nextValue }));
              }}
              error={errors.email?.message}
            />
          )}
        />
      );

    case CampaignStepType.PHONE:
      return (
        <Controller
          name="phoneNumber"
          control={control}
          render={({ field }) => (
            <PhoneInput
              label={step.label?.trim() || "Phone Number"}
              labelClassName="hidden"
              countryCode={countryCode}
              onCountryCodeChange={setCountryCode}
              showCountryShortInSelector={false}
              formGroupClassName="w-full"
              inputWrapperClassName="flex w-full items-center rounded-lg border border-gray-300 !h-auto"
              countryWrapperClassName="h-full shrink-0 border-r border-gray-300"
              countrySelectClassName="flex h-full cursor-pointer items-center bg-transparent px-4 py-4 text-gray-600 focus:outline-none !w-auto !border-0 !rounded-none"
              countryTextClassName="text-sm"
              inputClassName="w-full bg-transparent px-4 py-4 text-left outline-none placeholder:text-gray-400 !border-0"
              placeholder={
                step.label?.trim() ||
                (step.isSkippable
                  ? "Enter Phone Number ( Optional )"
                  : "Enter Phone Number")
              }
              value={field.value}
              onChange={(event) => {
                const nextValue = event.currentTarget.value;
                field.onChange(nextValue);
                setValues((prev) => ({ ...prev, phoneNumber: nextValue }));
              }}
              error={errors.phoneNumber?.message}
            />
          )}
        />
      );

    default:
      return <></>;
  }
}
