import { Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/Button";

import { cn } from "@/lib/utils";
import { ButtonVariant } from "@/types/common";

interface CounterProps {
  label: string;
  count: number;
  setCount: (count: number) => void;
  canIncrement?: boolean;
  minValue?: number;
  buttonClassName?: string;
}

export function CounterInput({
  label,
  count,
  setCount,
  canIncrement = true,
  minValue = 0,
  buttonClassName,
}: CounterProps) {
  return (
    <div className="flex flex-wrap items-center gap-1 justify-between py-1">
      <span className="text-sm font-medium">{label}</span>

      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant={ButtonVariant.NONE}
          className={cn(
            "size-7 bg-white rounded-full border border-border flex items-center justify-center p-2",
            "disabled:bg-gray-50 disabled:cursor-not-allowed disabled:border-border disabled:!text-gray-400",
            "hover:!text-(--brand-orange) hover:border-(--brand-orange) hover:bg-(--light-orange-100)",
            buttonClassName
          )}
          onClick={() => setCount(Math.max(minValue, count - 1))}
          disabled={count === minValue}
        >
          <Minus className="size-4" />
        </Button>

        <span className="w-4 text-center">{count}</span>

        <Button
          type="button"
          variant={ButtonVariant.NONE}
          className={cn(
            "size-7 bg-white rounded-full border border-border flex items-center justify-center p-2",
            "hover:!text-(--brand-orange) hover:border-(--brand-orange) hover:bg-(--light-orange-100)",
            "disabled:bg-gray-50 disabled:cursor-not-allowed disabled:border-border disabled:!text-gray-400",
            buttonClassName
          )}
          onClick={() => setCount(count + 1)}
          disabled={!canIncrement}
        >
          <Plus className="size-4" />
        </Button>
      </div>
    </div>
  );
}
