"use client";

import { Check, Dot } from "lucide-react";

import styles from "./PasswordValidationList.module.scss";

import { PASSWORD_VALIDATION_RULES } from "@/lib/constants/password";
import { cn } from "@/lib/utils";

import type { PasswordValidationStatus } from "@/types/password";

type PasswordValidationListProps = {
  status: PasswordValidationStatus;
  className?: string;
  headingClassName?: string;
  listClassName?: string;
};

const PasswordValidationList = ({
  status,
  className,
  headingClassName,
  listClassName,
}: PasswordValidationListProps) => {
  return (
    <div className={className ?? styles.container}>
      <p className={headingClassName ?? styles.heading}>
        Your password must contain:
      </p>
      <ul className={listClassName ?? styles.list}>
        {PASSWORD_VALIDATION_RULES.map((rule) => {
          const isValid = status[rule.key];

          return (
            <li
              key={rule.key}
              className={cn(
                styles.item,
                isValid ? styles.itemValid : styles.itemInvalid
              )}
            >
              {isValid ? (
                <Check className={styles.icon} aria-hidden="true" />
              ) : (
                <Dot className={styles.icon} aria-hidden="true" />
              )}
              {rule.label}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default PasswordValidationList;
