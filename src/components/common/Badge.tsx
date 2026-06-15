import { cn } from "@/lib/utils";

type BadgeProps = {
  className?: string;
  children?: React.ReactNode;
};
export function Badge({ className, children }: BadgeProps) {
  return (
    <div
      className={cn(
        className,
        "absolute -top-2.5 right-0 flext size-5  text-sm text-white bg-(--brand-orange) rounded-full"
      )}
    >
      {children}
    </div>
  );
}
