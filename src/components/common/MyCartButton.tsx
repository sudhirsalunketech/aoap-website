"use client";

import { Button } from "@/components/ui/Button";
import { Badge } from "./Badge";
import { ShoppingCart } from "@/components/icons/ShoppingCart";

import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { selectCartCount, selectCartLoading } from "@/store/features/cartSlice";
import { useAppSelector } from "@/store/hooks";
import { ButtonVariant } from "@/types/common";

type MyCartButtonProps = {
  className?: string;
};

export function MyCartButton({ className }: MyCartButtonProps) {
  const router = useRouter();
  const cartCount = useAppSelector((state) => selectCartCount(state));
  const isLoading = useAppSelector((state) => selectCartLoading(state));

  return (
    <Button
      className={cn("relative bg-white border", className)}
      onClick={() => router.push("/cart")}
      disabled={isLoading}
      variant={ButtonVariant.OUTLINE}
    >
      <ShoppingCart />
      {cartCount !== undefined && cartCount > 0 && <Badge>{cartCount}</Badge>}

      <span className="font-medium">My Cart</span>
    </Button>
  );
}
