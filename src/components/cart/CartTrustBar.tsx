import { Calendar, Headset, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import Link from "next/link";

import { PHONE_NUMBER } from "@/lib/constants/common";
import { cn } from "@/lib/utils";

type CartTrustBarProps = {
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
    <div
      className={cn(
        "flex flex-col lg:flex-row gap-3 items-center justify-center",
        className
      )}
    >
      <Icon className="size-6 lg:size-12" />
      <div className="max-w-70 lg:max-w-50 text-center lg:text-left">
        <h3 className="text-base font-semibold text-brand-black">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-gray-600">{children}</p>
      </div>
    </div>
  );
}

export function CartTrustBar({ className }: CartTrustBarProps) {
  return (
    <div className={cn("rounded-xl border bg-gray-50 p-5", className)}>
      <div className="grid grid-cols-2 lg:gap-6 items-center lg:grid-cols-3 lg:gap-8">
        <CartTrustBarCell
          icon={ShieldCheck}
          title="Secure Booking"
          className="border-r lg:pr-5"
        >
          Your information is safe with us.
        </CartTrustBarCell>
        <CartTrustBarCell
          icon={Headset}
          title="Need Help?"
          className="lg:border-r lg:pr-5"
        >
          Call us at{" "}
          <Link
            href={`tel:${PHONE_NUMBER.replace(/\D/g, "")}`}
            className="underline underline-offset-2 hover:text-(--brand-orange-200)"
          >
            {PHONE_NUMBER}
          </Link>{" "}
          for assistance
        </CartTrustBarCell>
        <CartTrustBarCell
          icon={Calendar}
          title="Flexible Planning"
          className="col-span-2 lg:col-span-1 border-t pt-5 mt-5 md:p-0 md:m-0 md:border-0"
        >
          Modify upto 7 days before arrival
        </CartTrustBarCell>
      </div>
    </div>
  );
}
