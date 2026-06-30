"use client";

import { useState } from "react";

import LoadingSpinner from "@/components/common/LoadingSpinner";
import { BookedItemCard } from "./BookedItemCard";
import { CartItemUnavailable } from "./CartItemUnavailable";

import { useMounted } from "@/hooks/useMounted";
import { selectCartLoading } from "@/store/features/cartSlice";
import { useAppSelector } from "@/store/hooks";
import { CartItem } from "@/types/cart";
import { cn } from "@/lib/utils";

type CartItemCardsProps = {
  cartItems: CartItem[];
  handleEdit: (cartItem: CartItem) => void;
  handleDelete: (cartItem: CartItem) => void;
};
export function CartItemCards({
  cartItems,
  handleEdit,
  handleDelete,
}: CartItemCardsProps) {
  const [isEmpty, setIsEmpty] = useState<boolean>(false);

  const isCartLoading = useAppSelector(selectCartLoading);
  const mounted = useMounted();
  return isCartLoading || !mounted ? (
    <LoadingSpinner message="Loading cart items..." />
  ) : (
    cartItems.map((item) => {
      const isBooked = item?.booked;
      return (
        <BookedItemCard
          key={item.cartItemId}
          item={item}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isEditable={!isBooked}
          containerClassName={cn(isEmpty && "border-(--alert-dark)")}
        >
          <CartItemUnavailable
            item={item}
            handleDelete={handleDelete}
            isEmpty={isEmpty}
            setIsEmpty={setIsEmpty}
          />
        </BookedItemCard>
      );
    })
  );
}
