"use client";

import {
  Close,
  Content,
  Overlay,
  Portal,
  Root,
  Title,
} from "@radix-ui/react-dialog";
import React from "react";
import CTAButton from "./CTAButton";
import styles from "./styles/ConfirmationModal.module.scss";

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  icon?: React.ReactNode;
}

export default function ConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmLabel = "Delete",
  cancelLabel = "Cancel",
  icon,
}: ConfirmationModalProps) {
  return (
    <Root
      open={isOpen}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose();
      }}
    >
      <Portal>
        <Overlay className="fixed inset-0 z-100 bg-black/50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Content className="fixed inset-0 z-110 flex items-center justify-center p-4 outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0">
          <div className={styles.modal}>
            <Title className={styles.title}>{title}</Title>
            <p className={styles.message}>{message}</p>

            <div className={styles.actions}>
              <Close asChild>
                <button type="button" className={styles.cancelButton}>
                  {cancelLabel}
                </button>
              </Close>
              <CTAButton
                text={confirmLabel}
                bgColor={styles.errorRed}
                textColor={styles.white}
                isMobile={false}
                onClick={onConfirm}
                className={styles.ctaButtonOverride}
                icon={icon}
                showAnimation={true}
                iconBackgroundColor="white"
              />
            </div>
          </div>
        </Content>
      </Portal>
    </Root>
  );
}
