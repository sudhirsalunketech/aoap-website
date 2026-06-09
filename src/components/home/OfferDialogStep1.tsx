import { useState } from "react";
import { CommonInput } from "../common/CommonInput";
import CTAButtonV2 from "../common/CTAButtonV2";
import { OfferDialogHeading } from "./OfferDialogHeading";
import { OfferDialogScenicFooter } from "./OfferDialogScenicFooter";
import { OfferDialogSubHeading } from "./OfferDialogSubHeading";
import z from "zod";

type OfferDialogStep1Props = {
  onNext: () => void;
  email: string;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
};

export function OfferDialogStep1({
  onNext,
  email,
  setEmail,
}: OfferDialogStep1Props) {
  const [emailError, setEmailError] = useState<string>("");

  const validateEmail = () => {
    const invalidEmailMessage = "Please Enter a valid email";
    const emailSchema = z
      .email({ message: invalidEmailMessage })
      .min(1, { message: "Email is required" });
    try {
      emailSchema.parse(email);
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        setEmailError(error.issues[0].message);
      } else {
        setEmailError(invalidEmailMessage);
      }
      return false;
    }
  };

  const handleSubmit = () => {
    if (validateEmail()) {
      setEmailError("");
      onNext();
    }
  };
  return (
    <>
      <OfferDialogHeading title="Get $300 Resort Credit" />

      <OfferDialogSubHeading>
        Claim $300 in resort credit before June 30. Use it on your next visit —
        no rush on when you travel
      </OfferDialogSubHeading>

      <CommonInput
        placeholder="Enter Your Email Address"
        containerClassName="w-full text-left"
        className="w-full p-4"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={emailError}
      />

      <OfferDialogScenicFooter>
        <CTAButtonV2
          variant="dark"
          text="Count me in"
          className="w-full !p-2.5 !bg-(--accent-green)"
          textClassName="text-base"
          iconSrc="/images/svg/arrow-forward-white.svg"
          onClick={handleSubmit}
        />
        <span className="text-sm inline-block w-full">
          Offer expires June 30, 2026. Credit applied at the resort.
        </span>
      </OfferDialogScenicFooter>
    </>
  );
}
