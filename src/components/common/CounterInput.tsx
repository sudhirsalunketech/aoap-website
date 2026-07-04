import { Minus, Plus } from "lucide-react";

import { Button } from "@/components/ui/Button";

import { cn } from "@/lib/utils";
import { ButtonVariant } from "@/types/common";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../ui/tooltip";

interface CounterProps {
  label: string;
  count: number;
  setCount: (count: number) => void;
  canIncrement?: boolean;
  incrementTitle?: string;
  decrementTitle?: string;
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
  incrementTitle,
  decrementTitle,
}: CounterProps) {
  return (
    <TooltipProvider>
      <div className="flex flex-wrap items-center gap-1 justify-between py-1">
        <span className="text-sm font-medium">{label}</span>

        <div className="flex items-center gap-3">
          <Tooltip>
            <TooltipTrigger>
              <Button
                type="button"
                variant={ButtonVariant.NONE}
                className={cn(
                  "size-7 bg-white rounded-full border border-border flex items-center justify-center p-2",
                  "disabled:pointer-events-auto disabled:bg-gray-50 disabled:cursor-not-allowed disabled:border-border disabled:!text-gray-400",
                  "hover:!text-(--brand-orange) hover:border-(--brand-orange) hover:bg-(--light-orange-100)",
                  buttonClassName
                )}
                onClick={() => setCount(Math.max(minValue, count - 1))}
                disabled={count === minValue}
              >
                <Minus className="size-4" />
              </Button>
            </TooltipTrigger>

            <TooltipContent
              className={cn("base-text z-102", !decrementTitle && "hidden")}
            >
              {decrementTitle || "decrement"}
            </TooltipContent>
          </Tooltip>

          <span className="w-4 text-center">{count}</span>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant={ButtonVariant.NONE}
                className={cn(
                  "size-7 bg-white rounded-full border border-border flex items-center justify-center p-2",
                  "hover:!text-(--brand-orange) hover:border-(--brand-orange) hover:bg-(--light-orange-100)",
                  "disabled:pointer-events-auto disabled:bg-gray-50 disabled:cursor-not-allowed disabled:border-border disabled:!text-gray-400",
                  buttonClassName
                )}
                onClick={() => setCount(count + 1)}
                disabled={!canIncrement}
              >
                <Plus className="size-4" />
              </Button>
            </TooltipTrigger>

            <TooltipContent
              className={cn("z-102 base-text", !incrementTitle && "hidden")}
            >
              {incrementTitle || "increment"}
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </TooltipProvider>
  );
}
