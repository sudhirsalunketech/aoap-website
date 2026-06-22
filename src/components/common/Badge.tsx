import { cn } from "@/lib/utils";
import styles from "./styles/Badge.module.scss";

type BadgeProps = {
  className?: string;
  children?: React.ReactNode;
};
export function Badge({ className, children }: BadgeProps) {
  return (
    <div
      className={cn(
        className,
        styles.badge,
        "absolute -top-2.5 right-0 flext text-sm text-white bg-(--brand-orange) rounded-full flex justify-center items-center"
      )}
    >
      {children}
    </div>
  );
}
