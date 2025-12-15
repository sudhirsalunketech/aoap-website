"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type BaseDialogProps = {
  children: ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function BaseDialog({ children, open, onOpenChange }: BaseDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {children}
    </Dialog.Root>
  );
}

/* ---------------- Trigger ---------------- */

BaseDialog.Trigger = function Trigger({ children }: { children: ReactNode }) {
  return <Dialog.Trigger asChild>{children}</Dialog.Trigger>;
};

/* ---------------- Content ---------------- */

BaseDialog.Content = function Content({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-40 bg-black/40" />

      {/* CENTERING LAYER */}
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
        <Dialog.Content
          className={cn(
            `
            relative w-full max-w-[520px]
            max-h-[85vh]
            overflow-hidden
            rounded-2xl
            bg-white shadow-xl
            focus:outline-none
          `,
            className
          )}
        >
          {children}
        </Dialog.Content>
      </div>
    </Dialog.Portal>
  );
};

/* ---------------- Header ---------------- */

BaseDialog.Header = function Header({ title }: { title: string }) {
  return (
    <div className="z-10 flex items-center justify-between border-b px-5 py-4">
      <Dialog.Title className="text-lg font-semibold">{title}</Dialog.Title>
      <Dialog.Close asChild>
        <button className="rounded-md p-1 hover:bg-gray-100">
          <X className="h-5 w-5" />
        </button>
      </Dialog.Close>
    </div>
  );
};

/* ---------------- Body ---------------- */

BaseDialog.Body = function Body({ children }: { children: ReactNode }) {
  return (
    <div className="flex-1 overflow-y-auto px-5 py-4 z-10">{children}</div>
  );
};

/* ---------------- Footer ---------------- */

BaseDialog.Footer = function Footer({ children }: { children: ReactNode }) {
  return <div className="border-t bg-white px-5 py-4 z-10">{children}</div>;
};
