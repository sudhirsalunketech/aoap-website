import { Share } from "@/components/icons/Share";
import { Button } from "@/components/ui/Button";
import styles from "./ShareCart.module.scss";

import { ButtonVariant } from "@/types/common";

export function ShareCart() {
  return (
    <Button
      variant={ButtonVariant.NONE}
      className="w-full base-text flex items-center w-auto gap-2 hover:underline"
    >
      <span>Share this cart</span>
      <span
        className={`rounded-full bg-brand-orange ${styles.shareIconContainer}`}
      >
        <Share className={`${styles.shareIcon} text-white`} />
      </span>
    </Button>
  );
}
