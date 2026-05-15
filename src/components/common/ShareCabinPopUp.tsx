"use client";

import { CatalogProductAttributes } from "@/lib/api/catalogs";
import { SHARE_TARGETS } from "@/lib/constants/lisitngData";
import { pluralize } from "@/lib/utils";
import {
  Close,
  Content,
  Overlay,
  Portal,
  Root,
  Title,
} from "@radix-ui/react-dialog";
import { Dot, StarIcon, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";

interface ShareCabinProps {
  open: boolean;
  onClose: () => void;
  title: string;
  shareUrl: string;
  imageUrl: string;
  attributes?: CatalogProductAttributes;
}
const ShareCabinPopUp = ({
  open,
  onClose,
  title,
  shareUrl,
  imageUrl,
  attributes,
}: ShareCabinProps) => {
  return (
    <Root
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <Portal>
        <Overlay className="fixed inset-0 z-[100] bg-black/30 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Content className="fixed inset-0 z-[101] flex items-center justify-center p-4 outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0">
          <div className="relative w-full max-w-md rounded-xl bg-white p-4 shadow-lg">
            <div className="flex justify-between">
              <Title className="font-[syne] text-lg font-semibold 2xl:text-2xl">
                Share this stay
              </Title>
              <Close asChild>
                <button
                  type="button"
                  aria-label="Close share dialog"
                  className="absolute right-4 top-4 rounded-full p-1 hover:bg-[var(--brand-orange)] group"
                >
                  <X size="16" className="group-hover:!text-white" />
                </button>
              </Close>
            </div>
            <div className="my-4 h-px bg-gray-200" />

            <div className="flex w-full gap-2 rounded-lg border p-2">
              <div>
                <Image
                  src={imageUrl}
                  alt="Cabin Image"
                  height={100}
                  width={100}
                  className="!size-28 rounded-xl object-cover"
                />
              </div>
              <div className="relative flex flex-col items-left gap-2">
                <div className="text-xl font-medium">{title}</div>
                <div className="flex flex-col justify-between">
                  <div className="flex text-sm text-gray-600">
                    {attributes?.no_of_bedrooms ? (
                      <span>
                        {attributes.no_of_bedrooms}{" "}
                        {pluralize({
                          length: attributes.no_of_bedrooms || 0,
                          singular: "Bedroom",
                          plural: "Bedrooms",
                          showCount: false,
                        })}
                      </span>
                    ) : null}

                    {attributes?.no_of_bedrooms &&
                    attributes?.no_of_bathrooms ? (
                      <Dot className="size-4" />
                    ) : null}

                    {attributes?.no_of_bathrooms ? (
                      <span>
                        {attributes.no_of_bathrooms}{" "}
                        {pluralize({
                          length: attributes.no_of_bathrooms || 0,
                          singular: "Bathroom",
                          plural: "Bathrooms",
                          showCount: false,
                        })}
                      </span>
                    ) : null}
                  </div>
                  <div className="absolute bottom-0 flex gap-1">
                    <StarIcon
                      width={14}
                      height={14}
                      className="fill-[var(--brand-orange)] text-[var(--brand-orange)]"
                    />
                    <span className="text-lg font-medium">4.9/5</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {SHARE_TARGETS.map((target) => {
                const icon = target.inlineIcon ?? (
                  <Image
                    src={target.icon ?? ""}
                    alt={target.label}
                    width={28}
                    height={28}
                    unoptimized
                  />
                );

                if (target.href) {
                  return (
                    <Link
                      key={target.label}
                      href={target.href(shareUrl, title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Share via ${target.label}`}
                      className={
                        "flex flex-col items-center justify-center gap-1 rounded-xl border border-gray-200 px-2 py-3 text-sm text-gray-800 transition-colors duration-30 ease-in-out hover:border-[var(--brand-orange-200)] hover:bg-[var(--light-orange-100)]"
                      }
                    >
                      <div className="flex h-8 w-8 items-center justify-center">
                        {icon}
                      </div>
                      <span>{target.label}</span>
                    </Link>
                  );
                }

                return (
                  <button
                    key={target.label}
                    type="button"
                    aria-label={`Share via ${target.label}`}
                    onClick={() => target.onClick?.(shareUrl, title)}
                    className={
                      "flex flex-col items-center justify-center gap-1 rounded-xl border border-gray-200 px-2 py-3 text-sm text-gray-800 transition-colors duration-30 ease-in-out hover:border-[var(--brand-orange-200)] hover:bg-[var(--light-orange-100)]"
                    }
                  >
                    <div className="flex h-8 w-8 items-center justify-center">
                      {icon}
                    </div>
                    <span>{target.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </Content>
      </Portal>
    </Root>
  );
};

export default ShareCabinPopUp;
