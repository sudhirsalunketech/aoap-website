import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import React from "react";

interface ContactDetailRowProps {
  Icon: LucideIcon;
  text: string;
  className?: string;
  onClick?: () => void;
}

export default function ContactDetailRow({
  Icon,
  text,
  className = "",
  onClick,
}: ContactDetailRowProps) {
  if (!text) return null;

  return (
    <div
      className={cn(
        "flex items-start gap-3 text-sm",
        onClick && "group cursor-pointer",
        className
      )}
      onClick={onClick}
    >
      <span
        className={cn(
          "flex h-5 items-center justify-center shrink-0 text-[var(--brand-color,inherit)]",
          onClick &&
            "transition-colors group-hover:text-[var(--brand-orange-200)]"
        )}
      >
        <Icon className="size-4" />
      </span>
      <span
        className={cn(
          "text-sm font-medium break-words text-[var(--brand-black)]",
          onClick &&
            "transition-colors group-hover:text-[var(--brand-orange-200)]"
        )}
      >
        {text}
      </span>
    </div>
  );
}
