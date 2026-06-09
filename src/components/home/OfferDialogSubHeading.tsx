import { cn } from "@/lib/utils";

type OfferDialogSubHeadingProps = {
  children: React.ReactNode;
  className?: string;
};
export function OfferDialogSubHeading({
  children,
  className,
}: OfferDialogSubHeadingProps) {
  return <p className={cn("text-gray-500 z-20", className)}>{children}</p>;
}
