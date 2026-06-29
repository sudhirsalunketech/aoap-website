import { cn } from "@/lib/utils";

type DividerProps = {
  className?: string;
  isHorizontal?: boolean;
};

export function Divider({ className, isHorizontal }: DividerProps) {
  return (
    <div
      className={cn(
        "border-gray-300",
        isHorizontal ? "h-full border-l" : "w-full border-t",
        className
      )}
    />
  );
}
