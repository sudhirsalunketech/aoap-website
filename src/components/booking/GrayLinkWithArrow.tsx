"use client";

import { Link } from "@/i18n/navigation";

import { CtaArrow } from "@/components/common/CtaArrow";

import { cn } from "@/lib/utils";

type GrayLinkWithArrowProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};
export default function GrayLinkWithArrow({
  href,
  children,
  className,
}: GrayLinkWithArrowProps) {
  return (
    <Link
      href={href}
      className={cn(
        "flex gap-2 items-center group p-2 bg-gray-200 hover:bg-gray-300 rounded-full !text-(--brand-black) justify-between min-w-35 lg:min-w-50",
        className
      )}
    >
      <div />
      <span className="text-sm font-medium">{children}</span>
      <CtaArrow
        containerClassName="bg-transparent border border-(--brand-orange) text-(--brand-orange)"
        className="group-hover:animate-drive"
      />
    </Link>
  );
}
