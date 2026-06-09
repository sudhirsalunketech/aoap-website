"use client";

import PhoneInput from "@/components/common/form-fields/PhoneInput";
import { normalizePhoneDigits } from "@/data/signUpPopupSchemas";
import { Link } from "@/i18n/navigation";
import { useState } from "react";
import CTAButtonV2 from "../common/CTAButtonV2";
import { OfferDialogHeading } from "./OfferDialogHeading";
import { OfferDialogScenicFooter } from "./OfferDialogScenicFooter";
import { OfferDialogSubHeading } from "./OfferDialogSubHeading";

type OfferDialogStep2Props = {
  onNext: () => void;
  onSkip: () => void;
};

export function OfferDialogStep2({ onNext, onSkip }: OfferDialogStep2Props) {
  const [countryCode, setCountryCode] = useState("+1");
  const [phoneNumber, setPhoneNumber] = useState("");

  return (
    <>
      <OfferDialogHeading title="Stay in the loop" />

      <OfferDialogSubHeading>
        Drop your number and we&apos;ll send you trip-planning tips and
        exclusive offers straight to your phone.
      </OfferDialogSubHeading>

      <PhoneInput
        label="Phone Number"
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
        placeholder="Enter Phone Number ( Optional )"
        value={phoneNumber}
        onChange={(event) =>
          setPhoneNumber(normalizePhoneDigits(event.target.value))
        }
      />

      <OfferDialogScenicFooter className="space-y-6">
        <CTAButtonV2
          variant="dark"
          text="Sign Up"
          className="w-full !p-2.5 !bg-(--accent-green)"
          textClassName="text-base"
          iconSrc="/images/svg/arrow-forward-white.svg"
          onClick={onNext}
        />

        <button
          type="button"
          onClick={onSkip}
          className="text-sm text-(--accent-green) underline underline-offset-2 pr-8"
        >
          Skip for now
        </button>

        <p className="relative z-10 text-sm text-gray-400 text-justify">
          By submitting this form, you consent to receive recurring automated
          marketing and informational text messages from AOAP, including
          promotions, cart reminders, booking updates, and other related
          messages. Consent is not a condition of purchase. Msg & data rates may
          apply. <br /> Msg frequency varies. Text HELP for help. Reply STOP to
          unsubscribe. View our
          <Link href="/privacy-policy" className="!text-blue-600 underline">
            Privacy Policy
          </Link>{" "}
          &{" "}
          <Link
            href="/terms-and-conditions"
            className="!text-blue-600 underline"
          >
            Terms of Service
          </Link>
          .
        </p>
      </OfferDialogScenicFooter>
    </>
  );
}
