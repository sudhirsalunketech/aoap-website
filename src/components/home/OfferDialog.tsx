"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import { MoveLeft, X } from "lucide-react";
import Image from "next/image";

import { Dialog, DialogClose, DialogContent } from "@/components/ui/dialog";
import { OfferDialogContentPanel } from "./OfferDialogContentPanel";

import { cn, debugLog, isDev } from "@/lib/utils";
import { useMobile } from "@/hooks/useMobile";
import { requests } from "@/lib/api/home";
import { Campaign } from "@/schemas/home";

function findHomescreenCampaign(campaigns: Campaign[]): Campaign | null {
  const match = campaigns.find((campaign) =>
    campaign.campaignPageUrls.some((url) => url.includes("/"))
  );

  if (!match || !match.isVisible || match.steps.length === 0) {
    return null;
  }

  return match;
}

function getImageGridCols(count: number): string {
  if (count <= 1) return "grid-cols-1";
  if (count === 2) return "grid-cols-2";
  return "grid-cols-3";
}

export function OfferDialog() {
  const [open, setOpen] = useState<boolean>(false);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const isMobile = useMobile();

  const sortedSteps = useMemo(() => {
    if (!campaign) return [];
    return [...campaign.steps].sort((a, b) => a.sortOrder - b.sortOrder);
  }, [campaign]);

  const currentStep = sortedSteps[stepIndex];
  const images = (currentStep?.images ?? []).slice(0, 3);

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    if (!nextOpen) {
      setStepIndex(0);
    }
  };

  const loadCampaign = useCallback(async () => {
    try {
      const response = await requests.campaigns;
      const campaigns = Array.isArray(response.data) ? response.data : [];
      const homeCampaign = findHomescreenCampaign(campaigns);
      if (homeCampaign) {
        setCampaign(homeCampaign);
      }
    } catch (e) {
      debugLog.error(e);
    }
  }, []);

  useEffect(() => {
    loadCampaign();
  }, [loadCampaign]);

  useLayoutEffect(() => {
    if (!campaign) return;

    const delayMs = isDev() ? 1000 : campaign.delaySeconds * 1000;
    const timer = setTimeout(async () => {
      const isAvaialable = await requests.isOfferModalAvailable(
        campaign.campaignId
      );
      if (isAvaialable) setOpen(true);
    }, delayMs);

    return () => {
      clearTimeout(timer);
    };
  }, [campaign]);

  if (!campaign) {
    return <></>;
  }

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
        {stepIndex > 0 && (
          <button
            className="absolute top-4 left-4 z-20 rounded-full p-1.5 bg-(--color-black-60) outline-none"
            onClick={() => {
              setStepIndex((prev) => Math.max(0, prev - 1));
            }}
          >
            <MoveLeft size={16.8} className="text-white" />
          </button>
        )}

        <DialogClose className="absolute top-4 right-4 z-20 rounded-full p-1.5  bg-(--color-black-60) outline-none">
          <X size={16.8} className="text-white" />
        </DialogClose>
        <div className="flex flex-col items-start overflow-y-auto">
          {images.length > 0 ? (
            <div
              className={cn(
                "w-full shrink-0 rounded-t-lg overflow-hidden grid h-50",
                getImageGridCols(images.length)
              )}
            >
              {images.map((imageUrl, index) => (
                <Image
                  key={`${imageUrl}-${index}`}
                  src={imageUrl}
                  alt={campaign.campaignName}
                  width={0}
                  height={0}
                  sizes="100%"
                  unoptimized
                  className="object-cover w-full !h-full"
                />
              ))}
            </div>
          ) : null}

          <OfferDialogContentPanel
            campaign={campaign}
            steps={sortedSteps}
            stepIndex={stepIndex}
            setStepIndex={setStepIndex}
            handleOpenChange={handleOpenChange}
          />
        </div>
      </DialogContent>
    </Dialog>
  );
}
