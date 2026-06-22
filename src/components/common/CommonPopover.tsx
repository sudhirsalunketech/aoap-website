import * as React from "react";

import {
  Popover,
  PopoverContent,
  PopoverPortal,
  PopoverTrigger,
} from "@radix-ui/react-popover";

import { cn } from "@/lib/utils";
import { DEFAULT_POPOVER_CONTENT_PROPS } from "@/lib/constants/components";
import {
  PopoverContentPropsWithoutClassNameAndChildren,
  PopoverPropsWithoutClassNameAndChildren,
  PopoverTriggerPropsWithoutClassNameAndChildren,
} from "@/types/components";
import styles from "./styles/CommonPopover.module.scss";

type CommonPopoverProps = {
  trigger: React.ReactNode;
  contentClassName?: string;
  children: React.ReactNode;
  triggerProps?: PopoverTriggerPropsWithoutClassNameAndChildren;
  popOverRootProps?: PopoverPropsWithoutClassNameAndChildren;
  popOverContentProps?: PopoverContentPropsWithoutClassNameAndChildren;
};

export function CommonPopover({
  trigger,
  contentClassName,
  children,
  triggerProps,
  popOverRootProps,
  popOverContentProps,
}: CommonPopoverProps) {
  return (
    <Popover {...popOverRootProps}>
      <PopoverTrigger {...triggerProps}>{trigger}</PopoverTrigger>
      <PopoverPortal>
        <PopoverContent
          className={cn(
            "p-2 border-0 space-y-1 shadow-tooltip bg-white rounded-lg min-w-3xs",
            styles.popoverContent,
            contentClassName
          )}
          {...{ ...DEFAULT_POPOVER_CONTENT_PROPS, ...popOverContentProps }}
        >
          {children}
        </PopoverContent>
      </PopoverPortal>
    </Popover>
  );
}
