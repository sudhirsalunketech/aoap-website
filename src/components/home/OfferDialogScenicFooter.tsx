import { cn } from "@/lib/utils";
import Image from "next/image";

type OfferDialogScenicFooterProps = {
  children: React.ReactNode;
  className?: string;
};
export function OfferDialogScenicFooter({
  children,
  className,
}: OfferDialogScenicFooterProps) {
  return (
    <>
      <div className={cn("w-full space-y-1 z-20", className)}>{children}</div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
      >
        <Image
          src="/images/home/tree-popup.webp"
          alt="background trees"
          fill
          sizes="100%"
          className="object-bottom"
        />
      </div>
    </>
  );
}
