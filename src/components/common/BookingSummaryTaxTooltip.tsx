import { Info } from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider,
} from "@/components/ui/tooltip";

import { useAppSelector } from "@/store/hooks";
import { selectCartSummary } from "@/store/features/cartSlice";
import { selectConfigValue } from "@/store/features/configSlice";
import { CONFIG_KEYS } from "@/constants/configKeys";

export function BookingSummaryTaxTooltip() {
  const summary = useAppSelector(selectCartSummary);
  const taxAmount = summary?.taxAmount || 0;
  const totalAmount = summary?.totalAmount || 0;

  let calculatedTaxPercentage = (taxAmount / totalAmount) * 100;
  const taxPercentage = useAppSelector(
    (state) =>
      selectConfigValue(state, CONFIG_KEYS.BOOKING_TAX_PERCENTAGE) ||
      `${calculatedTaxPercentage.toFixed(2)}%`
  );

  if (!Number.isFinite(calculatedTaxPercentage)) calculatedTaxPercentage = 0;

  return (
    <div className="flex items-center gap-1">
      Tax
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger className="flex items-center gap-1 base-text">
            <Info className="size-4" />
          </TooltipTrigger>
          <TooltipContent
            className="max-w-xs items-start gap-2 base-text"
            side="right"
          >
            <h3 className="base-text">Tax Rate: {taxPercentage}</h3>

            <p className="text-(--brand-black)">
              The tax amount is calculated as {taxPercentage} of the taxable
              booking charges.
            </p>
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  );
}
