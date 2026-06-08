"use client";

import { useLayoutEffect, useState } from "react";

import { cn, debugLog } from "@/lib/utils";
import Image from "next/image";
import { Dialog, DialogContent } from "../ui/dialog";
import { OfferDialogContentPanel } from "./OfferDialogContentPanel";
import { useMobile } from "@/hooks/useMobile";
import { OfferDialogStep } from "@/types/home";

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
    const timer = setTimeout(() => {
      debugLog.info("OfferDialog: Opening");
      setOpen(true);
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, []);
  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className={cn(
          "p-0 rounded-lg border-0 outline-none",
          !isMobile && "min-w-4xl"
        )}
      >
        <div
          className={cn("flex items-start", isMobile ? "flex-col" : "flex-row")}
        >
          <div
            className={cn(
              "overflow-hidden max-h-[85vh] grid",
              isMobile
                ? "w-full rounded-t-lg grid-cols-3"
                : "w-9/20 rounded-s-lg grid-rows-3"
            )}
          >
            <Image
              src="/images/activities/animal-encounter.webp"
              alt="Animal encounter at AOAP"
              width={0}
              height={0}
              sizes="100%"
              className="object-cover w-full !h-full"
            />
            <Image
              src="/images/adventure-food-images/sit-down-dinner-7.webp"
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
