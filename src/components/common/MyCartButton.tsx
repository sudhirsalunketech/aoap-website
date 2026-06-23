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

type MyCartButtonProps = {
  className?: string;
};

export function MyCartButton({ className }: MyCartButtonProps) {
  const router = useRouter();
  const cartCount = useAppSelector((state) => selectCartCount(state));
  const isLoading = useAppSelector((state) => selectCartLoading(state));

  return (
    <Button
      className={cn(
        "relative bg-white border base-text rounded-full !p-2.5",
        className,
        styles.myCartButton
      )}
      onClick={() => router.push("/cart")}
      disabled={isLoading || !isDev()}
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
