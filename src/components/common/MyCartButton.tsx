"use client";

import { Button } from "@/components/ui/Button";
import { Badge } from "./Badge";
import { ShoppingCart } from "@/components/icons/ShoppingCart";

import { useRouter } from "@/i18n/navigation";
import { cn, isDev } from "@/lib/utils";
import { selectCartCount, selectCartLoading } from "@/store/features/cartSlice";
import { useAppSelector } from "@/store/hooks";
import { ButtonVariant } from "@/types/common";
import styles from "./styles/MyCart.module.scss";
import { CONFIG_KEYS } from "@/constants/configKeys";
import { useConfigFlag } from "@/hooks/useConfigFlag";

type MyCartButtonProps = {
  className?: string;
  isCartButtonHidden?: boolean;
};

export function MyCartButton({
  className,
  isCartButtonHidden,
}: MyCartButtonProps) {
  const router = useRouter();
  const cartCount = useAppSelector((state) => selectCartCount(state));
  const isLoading = useAppSelector((state) => selectCartLoading(state));
  const isMyCartEnabled = useConfigFlag(CONFIG_KEYS.IS_MY_CART_ENABLED);

  return (
    <Button
      className={cn(
        "relative bg-white border base-text rounded-full",
        className,
        styles.myCartButton,
        isCartButtonHidden && "hidden"
      )}
      onClick={() => router.push("/cart")}
      disabled={isLoading || !isMyCartEnabled}
      variant={ButtonVariant.OUTLINE}
    >
      <ShoppingCart className={styles.cartIcon} />
      {cartCount !== undefined && cartCount > 0 && (
        <Badge className="-right-1 -top-1.5 lg:-top-2.5 lg:-right-0">
          {cartCount}
        </Badge>
      )}

      <span className="hidden lg:inline font-medium">
        My Cart {!isDev() && "(Coming Soon)"}
      </span>
    </Button>
  );
}
