"use client";

import { CalendarDays, Dot, Moon, Pencil, Trash2, Users } from "lucide-react";
import Image from "next/image";
import { ReactNode } from "react";

import { Button } from "@/components/ui/Button";

import { cn } from "@/lib/utils";

export type BookedItemCardProps = {
  children?: ReactNode;
  name: string;
  price: string;
  dateRange: string;
  nights: string;
  guests: string;
  features: Readonly<string[]>;
  unitId: string;
  imageSrc: string;
  guestBreakdown: string;
  onEdit?: () => void;
  onDelete?: () => void;
  className?: string;
};

export function BookedItemCard({
  children,
  name,
  price,
  dateRange,
  nights,
  guests,
  features,
  unitId,
  guestBreakdown,
  imageSrc,
  onEdit,
  onDelete,
  className,
}: BookedItemCardProps) {
  return (
    <div className="flex flex-col w-full gap-4 rounded-xl border border-[#E8E8E8] bg-white p-4 shadow-sm max-w-4xl">
      <div className={cn("flex gap-4", className)}>
        <div className="w-1/5 overflow-hidden rounded-lg sm:w-44 border-2 border-gray-200">
          <Image
            src={imageSrc}
            alt={name}
            width={0}
            height={0}
            className="object-cover !size-full"
            sizes="100%"
          />
        </div>

        <div className="flex flex-col gap-2.5 w-4/5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-xl font-medium text-brand-black">{name}</h3>

            <div className="flex shrink-0 items-center gap-2">
              <span className="text-lg font-medium text-(--brand-orange-200) underline">
                {price}
              </span>
              <Button
                type="button"
                onClick={onEdit}
                aria-label="Edit booking"
                className="rounded-lg bg-(--light-orange-100) border-0 text-(--dark-gray-1) p-2"
              >
                <Pencil className="size-4" aria-hidden />
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-base text-brand-black">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="size-5 text-brand-orange" aria-hidden />
              {dateRange}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Moon className="size-5 text-brand-orange" aria-hidden />
              {nights}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-5 text-brand-orange" aria-hidden />
              {guests}
            </span>
          </div>

          <div className="text-sm text-brand-black my-2.5 flex items-center">
            {features.map((feature, index) => (
              <span
                key={`${feature}-${index.toString()}`}
                className="flex items-center"
              >
                {index > 0 && <Dot className="text-brand-black" />}
                {feature}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between gap-3 border rounded-xl p-3 text-base">
            <span className="font-medium text-brand-black">{unitId}</span>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-brand-black">
                <Image
                  src="/icons/groups-cart.svg"
                  alt=""
                  width={24}
                  height={24}
                  aria-hidden
                  unoptimized
                />
                {guestBreakdown}
              </span>

              <Button
                type="button"
                onClick={onDelete}
                aria-label="Remove booking"
                className="rounded-lg bg-(--light-orange-100) border-0 text-gray-700 p-2"
              >
                <Trash2 className="size-4" aria-hidden />
              </Button>
            </div>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}
