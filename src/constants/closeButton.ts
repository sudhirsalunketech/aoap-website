import { CloseButtonVariant } from "@/types/closeButton";

export const variantClasses: Record<CloseButtonVariant, string> = {
  [CloseButtonVariant.Default]:
    "bg-transparent p-0 text-white hover:text-(--brand-orange) transition-colors duration-200",
  [CloseButtonVariant.Filled]:
    "group flex items-center justify-center rounded-full bg-white p-1.5 text-black hover:bg-(--brand-orange) hover:text-white transition-all duration-200 shadow-sm",
};
