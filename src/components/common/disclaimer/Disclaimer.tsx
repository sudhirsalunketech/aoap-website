import { LucideIcon } from "lucide-react";

import styles from "./Disclaimer.module.scss";
import { cn } from "@/lib/utils";
import { DisclaimerVariant } from "@/types/common";

type DisclaimerProps = {
  startIcon?: LucideIcon;
  className?: string;
  variant?: DisclaimerVariant;
  children: React.ReactNode;
};

export function Disclaimer({
  className,
  variant,
  startIcon,
  children,
}: DisclaimerProps) {
  const StartIcon = startIcon;
  return (
    <div
      className={cn(
        "flex items-start gap-2.5 rounded-2xl bg-brand-orange-600 base-text",
        styles.disclaimer,
        variant === DisclaimerVariant.DANGER && "bg-(--alert-soft)",
        className
      )}
    >
      {StartIcon && (
        <StartIcon
          className={cn(
            "text-(--brand-orange)",
            styles.startIcon,
            variant === DisclaimerVariant.DANGER && "text-(--alert-dark)"
          )}
        />
      )}
      {children}
    </div>
  );
}
type DisclaimerTextProps = {
  children: React.ReactNode;
  className?: string;
};

export function DisclaimerTitle({ children, className }: DisclaimerTextProps) {
  return (
    <h4
      className={cn(`text-lg font-medium ${styles.disclaimerTitle}`, className)}
    >
      {children}
    </h4>
  );
}

export function DisclaimerText({ children, className }: DisclaimerTextProps) {
  return <p className={cn(`text-black-500`, className)}>{children}</p>;
}
