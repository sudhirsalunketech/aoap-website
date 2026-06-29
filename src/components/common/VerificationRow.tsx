"use client";

import { ChevronRight } from "lucide-react";
import React from "react";

import { cn } from "@/lib/utils";

export type CustomizableIcon = React.ComponentType<{
  className?: string;
  fillColor?: string;
}>;

interface VerificationRowProps {
  icon: CustomizableIcon;
  title: string;
  value: string;
  iconBgClass?: string;
  iconClassName?: string;
  onClick?: () => void;
}

export const VerificationRow: React.FC<VerificationRowProps> = ({
  icon: Icon,
  title,
  value,
  iconBgClass,
  iconClassName,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        "w-full p-4 border border-gray-300 rounded-xl transition-all",
        onClick &&
          "cursor-pointer hover:border-(--brand-orange) hover:bg-(--light-orange-100)"
      )}
    >
      <div className="flex gap-4 items-center">
        <div className="flex items-center justify-center bg-(--blue-soft) size-10 p-2 rounded-lg shrink-0">
          <div className={iconBgClass}>
            <Icon
              className={cn("size-8", iconClassName)}
              fillColor="var(--dark-blue)"
            />
          </div>
        </div>

        <div className="w-full flex justify-between items-center">
          <div>
            <p className="text-base font-[syne] font-semibold text-gray-900">
              {title}
            </p>
            <p className="text-sm text-gray-500">{value}</p>
          </div>
          <div className="flex items-center text-gray-400">
            <ChevronRight className="size-6" />
          </div>
        </div>
      </div>
    </div>
  );
};
