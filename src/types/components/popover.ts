import {
  PopoverContentProps,
  PopoverProps,
  PopoverTriggerProps,
} from "@radix-ui/react-popover";
import { LucideIcon } from "lucide-react";
import { Ref, SVGProps } from "react";

export type PopoverItemProps = {
  icon?: LucideIcon | React.FC<SVGProps<SVGSVGElement>>;
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
  ref?: Ref<HTMLButtonElement>;
};

export type PopoverContentPropsWithoutClassNameAndChildren = Omit<
  PopoverContentProps,
  "className" | "children"
>;
export type PopoverPropsWithoutClassNameAndChildren = Omit<
  PopoverProps,
  "className" | "children"
>;
export type PopoverTriggerPropsWithoutClassNameAndChildren = Omit<
  PopoverTriggerProps,
  "className" | "children"
>;
