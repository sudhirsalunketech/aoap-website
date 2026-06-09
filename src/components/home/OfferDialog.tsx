"use client";

import { useLayoutEffect, useState } from "react";
import { MoveLeft, X } from "lucide-react";
import Image from "next/image";

import { cn, debugLog, isDev } from "@/lib/utils";
import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { OfferDialogContentPanel } from "./OfferDialogContentPanel";
import { OfferDialogStep } from "@/types/home";
import { useMobile } from "@/hooks/useMobile";

export function OfferDialog() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<OfferDialogStep>(1);
  const isMobile = useMobile();

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setStep(1);
    }
  };

  useLayoutEffect(() => {
    const timer = setTimeout(
      () => {
        debugLog.info("OfferDialog: Opening");
        setOpen(true);
      },
      isDev() ? 1000 : 10000
    );

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className={cn(
          "max-w-none w-137 p-0 rounded-3xl border-0 outline-none overflow-hidden max-h-[95vh] user-select-none",
          isMobile && "w-23/25"
        )}
        style={{ height: "auto" }}
        hideCloseButton
      >
        {step > 1 && (
          <button
            className="absolute top-4 left-4 z-20 rounded-full p-1.5 bg-(--color-black-60) outline-none"
            onClick={() => {
              if (step > 1) {
                setStep((step - 1) as OfferDialogStep);
              }
            }}
          >
            <MoveLeft size={16.8} className="text-white" />
          </button>
        )}

        <DialogClose className="absolute top-4 right-4 z-20 rounded-full p-1.5  bg-(--color-black-60) outline-none">
          <X size={16.8} className="text-white" />
        </DialogClose>
        <div className="flex flex-col items-start overflow-y-auto">
          <div className="w-full shrink-0 rounded-t-lg overflow-hidden grid grid-cols-3 h-50">
            <Image
              src="/images/webp-images/gearhead-toddler/family-focused-8.webp"
              alt="Animal encounter at AOAP"
              width={0}
              height={0}
              sizes="100%"
              className="object-cover w-full !h-full"
            />
            <Image
              src="/images/webp-images/hat-blue.webp"
              alt="Dining at AOAP"
              width={0}
              height={0}
              sizes="100%"
              className="object-cover w-full !h-full"
            />
            <Image
              src="/images/offers/shooting-testimonials-2.webp"
              alt="Shooting experience at AOAP"
              width={0}
              height={0}
              sizes="100%"
              className="object-cover w-full !h-full"
            />
          </div>

          <OfferDialogContentPanel
            step={step}
            setStep={setStep}
            handleOpenChange={handleOpenChange}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
