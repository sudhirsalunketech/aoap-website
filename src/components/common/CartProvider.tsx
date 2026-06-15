"use client";
import { useEffect } from "react";

import { getCartCountThunk } from "@/store/features/cartSlice";
import { useAppDispatch } from "@/store/hooks";

type CartProviderProps = {
  children: React.ReactNode;
};

export const CartProvider = ({ children }: CartProviderProps) => {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getCartCountThunk());
  }, [dispatch]);
  return children;
};
