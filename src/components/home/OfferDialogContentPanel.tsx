import Logo from "../ui/Logo";
import { OfferDialogStep } from "@/types/home";
import { OfferDialogStep2 } from "./OfferDialogStep2";
import { OfferDialogStep1 } from "./OfferDialogStep1";
import { OfferDialogStep3 } from "./OfferDialogStep3";
import { useState } from "react";
import { CAMPSPOT_URL } from "@/constants/common";

type OfferDialogContentPanelProps = {
  step: OfferDialogStep;
  setStep: React.Dispatch<React.SetStateAction<OfferDialogStep>>;
  handleOpenChange: (nextOpen: boolean) => void;
};

export function OfferDialogContentPanel({
  step,
  setStep,
  handleOpenChange,
}: OfferDialogContentPanelProps) {
  const [email, setEmail] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [countryCode, setCountryCode] = useState<string>("+1");

  const handleCompletion = (isConfirmed?: boolean) => {
    handleOpenChange(false);
    isConfirmed &&
      window.open(
        `${CAMPSPOT_URL}?utm_source=homepage_popup&utm_medium=website&utm_campaign=300credit`,
        "_blank"
      );
  };
  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <OfferDialogStep1
            email={email}
            setEmail={setEmail}
            onNext={() => setStep(2)}
          />
        );
      case 2:
        return (
          <OfferDialogStep2
            onNext={() => setStep(3)}
            phoneNumber={phoneNumber}
            setPhoneNumber={setPhoneNumber}
            countryCode={countryCode}
            setCountryCode={setCountryCode}
          />
        );
      case 3:
        return <OfferDialogStep3 onDone={handleCompletion} />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full text-center flex flex-col items-center p-10 gap-5 relative">
      <Logo
        variant="black-without-text"
        width={180}
        height={48}
        wrapInLink={false}
        className="absolute top-0 left-1/2 z-10 -translate-x-1/2 -translate-y-2/5 bg-white w-45 h-45 rounded-t-full px-4 pt-6"
      />
      {renderStep()}
    </div>
  );
}
