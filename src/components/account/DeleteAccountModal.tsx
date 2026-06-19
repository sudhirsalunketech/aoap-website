"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Info, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Controller, useForm } from "react-hook-form";

import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import { CommonInput } from "@/components/common/CommonInput";
import styles from "./styles/YourDetailsView.module.scss";

import { cn } from "@/lib/utils";

import {
  guestDeleteAccountSchema,
  type GuestDeleteAccountFormInput,
} from "@/schemas/guestDeleteAccount";

type DeleteAccountModalProps = {
  isOpen: boolean;
  isLoading?: boolean;
  onConfirm: (reason: string) => void;
  onClose: () => void;
};

export default function DeleteAccountModal({
  isOpen,
  isLoading = false,
  onConfirm,
  onClose,
}: DeleteAccountModalProps) {
  const [mounted, setMounted] = useState<boolean>(false);
  const { control, reset, handleSubmit } = useForm<GuestDeleteAccountFormInput>(
    {
      resolver: zodResolver(guestDeleteAccountSchema),
      defaultValues: { reason: "" },
    }
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen) {
      reset({ reason: "" });
    }
  }, [isOpen, reset]);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !isLoading) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, isLoading, onClose]);

  const onSubmit = useCallback(
    (data: GuestDeleteAccountFormInput) => {
      onConfirm(data.reason.trim());
    },
    [onConfirm]
  );

  if (!isOpen || !mounted) {
    return null;
  }

  return createPortal(
    <div
      className={styles.deleteModalOverlay}
      onClick={onClose}
      role="presentation"
    >
      <div
        className={styles.deleteModalCard}
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-account-heading"
      >
        <button
          type="button"
          onClick={onClose}
          className={styles.deleteModalClose}
          aria-label="Close delete account confirmation"
          disabled={isLoading}
        >
          <X size={20} aria-hidden="true" />
        </button>

        <div className={styles.deleteGifWrapper} aria-hidden="true">
          <Image
            src="/images/deleteAccount.gif"
            alt="deleteAccountGif"
            width={220}
            height={220}
            className={styles.deleteGifImage}
            unoptimized
          />
        </div>

        <h3 id="delete-account-heading" className={styles.deleteModalHeading}>
          Delete your account
        </h3>
        <p className={cn(styles.deleteModalMessage, "pb-2")}>
          We&apos;re sorry to see you go. Before deleting your account, please
          let us know why you&apos;re leaving.
        </p>

        <div className={styles.deleteModalDivider} aria-hidden="true" />

        <div className="flex w-full flex-col items-start justify-between gap-2">
          <h3 id="reason-for-deletion" className="pt-4 text-left text-sm">
            Reason for deletion
          </h3>
          <div className="w-full">
            <Controller
              name="reason"
              control={control}
              render={({ field, fieldState }) => (
                <CommonInput
                  {...field}
                  placeholder="Enter reason for deletion"
                  containerClassName="text-left"
                  autoComplete="off"
                  className={cn(
                    "w-full p-4 focus:outline-none focus:ring-1 focus:ring-(--brand-orange)",
                    fieldState.error &&
                      "border-(--error-red) focus:outline-none focus:ring-0.5 focus:ring-(--error-red)"
                  )}
                  error={fieldState.error?.message}
                  disabled={isLoading}
                  id="reason-for-deletion-input"
                />
              )}
            />
          </div>
        </div>

        <div className="mt-4 flex items-start justify-sart gap-2 rounded-xl bg-(--gray-50) p-4">
          <Info className="size-7 text-(--brand-black)" aria-hidden="true" />
          <p className="text-xs text-(--brand-black)">
            Your account, profile information, saved preferences, and associated
            data will be permanently removed. This action cannot be undone.
          </p>
        </div>

        <div className={styles.deleteModalActions}>
          <CTAButtonV2
            type="button"
            text={isLoading ? "Deleting..." : "Delete Account"}
            iconSrc="/images/svg/arrow-forward.svg"
            iconClassName="!size-3"
            variant="white"
            className={styles.deleteConfirmButton}
            onClick={() => {
              if (isLoading) return;
              void handleSubmit(onSubmit)();
            }}
            disabled={isLoading}
          />
          <CTAButtonV2
            type="button"
            text="Keep Account"
            iconSrc="/images/svg/arrow-forward.svg"
            iconClassName="!size-3"
            variant="white"
            className={styles.keepAccountButton}
            onClick={onClose}
            disabled={isLoading}
          />
        </div>
      </div>
    </div>,
    document.body
  );
}
