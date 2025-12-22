"use client";

import { useEffect, useState } from "react";
import CTAButton from "./CTAButton";
import { COLORS } from "@/constants/colors";

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
}

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
}: ConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 flex items-center justify-center animate-[fadeIn_0.3s_ease-out]"
        style={{ zIndex: 9999999 }}
        onClick={onClose}
      >
        <div
          className="bg-white rounded-lg p-6 max-w-sm w-full shadow-xl animate-[zoomIn_0.2s_ease-out]"
          onClick={(e) => e.stopPropagation()}
        >
          <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
          <p className="text-sm text-gray-600 mb-6">{message}</p>

          <div className="flex gap-3 justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {cancelLabel}
            </button>
            <CTAButton
              text={confirmLabel}
              bgColor={COLORS.errorRed}
              textColor={COLORS.white}
              isMobile={false}
              onClick={onConfirm}
              style={{
                padding: "0.5rem 1rem",
                fontSize: "0.875rem",
              }}
            />
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        @keyframes zoomIn {
          from {
            transform: scale(0.95);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </>
  );
}
