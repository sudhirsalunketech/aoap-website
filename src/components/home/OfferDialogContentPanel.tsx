import { cn } from "@/lib/utils";
import Logo from "../ui/Logo";
import { OfferDialogStep } from "@/types/home";
import { OfferDialogStep2 } from "./OfferDialogStep2";
import { OfferDialogStep1 } from "./OfferDialogStep1";
import { OfferDialogStep3 } from "./OfferDialogStep3";
import { useMobile } from "@/hooks/useMobile";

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
  const isMobile = useMobile();

  const renderStep = () => {
    switch (step) {
      case 1:
        return <OfferDialogStep1 onNext={() => setStep(2)} />;
      case 2:
        return (
          <OfferDialogStep2
            onNext={() => setStep(3)}
            onSkip={() => setStep(3)}
          />
        );
      case 3:
        return <OfferDialogStep3 onDone={() => handleOpenChange(false)} />;
      default:
        return null;
    }
  };

  return (
    <div
      className={cn(
        "text-center flex flex-col items-center p-10 gap-5 relative",
        isMobile ? "w-full" : "w-13/20 overflow-hidden"
      )}
    >
      <Logo
        variant="black"
        className={cn(
          isMobile &&
            "absolute top-0 translate-y-[-100%] bg-white w-45 rounded-t-full"
        )}
      />
      {renderStep()}
    </div>
  );
}
