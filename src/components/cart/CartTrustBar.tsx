import { Calendar, Headset, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { PHONE_NUMBER } from "@/lib/constants/common";
import { cn } from "@/lib/utils";

export type CartTrustBarProps = {
  className?: string;
};

type CartTrustBarCellProps = {
  icon: LucideIcon;
  title: string;
  children: ReactNode;
  className?: string;
};

function CartTrustBarCell({
  icon: Icon,
  title,
  children,
  className,
}: CartTrustBarCellProps) {
  return (
    <div className={cn("flex gap-3 items-center justify-center", className)}>
      <Icon className="size-12" />
      <div className="max-w-50">
        <h3 className="text-base font-semibold text-brand-black">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-[var(--color-gray-600)]">
          {children}
        </p>
      </div>
    </div>
  );
}

export function CartTrustBar({ className }: CartTrustBarProps) {
  return (
    <div className={cn("mt-10 rounded-xl border bg-gray-50 p-5", className)}>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
        <CartTrustBarCell
          icon={ShieldCheck}
          title="Secure Booking"
          className="border-r"
        >
          Your information is safe with us.
        </CartTrustBarCell>
        <CartTrustBarCell
          icon={Headset}
          title="Need Help?"
          className="border-r"
        >
          Call us at{" "}
          <a
            href={`tel:${PHONE_NUMBER.replace(/\D/g, "")}`}
            className="underline underline-offset-2 hover:text-(--brand-orange-200)"
          >
            {PHONE_NUMBER}
          </a>{" "}
          for assistance
        </CartTrustBarCell>
        <CartTrustBarCell icon={Calendar} title="Flexible Planning">
          Modify upto 7 days before arrival
        </CartTrustBarCell>
      </div>
    </div>
  );
}
