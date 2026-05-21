import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";
import React from "react";

interface ContactDetailRowProps {
  Icon: LucideIcon;
  text: string;
  className?: string;
}

export default function ContactDetailRow({
  Icon,
  text,
  className = "",
}: ContactDetailRowProps) {
  if (!text) return null;

  return (
    <div className={cn("flex items-start gap-3 text-sm ", className)}>
      <span className="flex h-5 items-center justify-center shrink-0 text-[var(--brand-color,inherit)]">
        <Icon className="size-4" />
      </span>
      <span className="text-[var(--brand-black)] text-sm font-medium break-words">
        {text}
      </span>
    </div>
  );
}
