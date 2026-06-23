"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import BackButton from "@/components/common/BackButton";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import {
  BookedItemCard,
  CartBookingSummary,
  CartTrustBar,
} from "@/components/cart";
import MobileSidebar from "@/components/MobileSidebar";
import { EditCartItemDialog } from "@/components/common/cart";
import LoadingSpinner from "@/components/common/LoadingSpinner";

import { useMobile } from "@/hooks/useMobile";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import styles from "./CartPage.module.scss";
import {
  fetchCartItemsThunk,
  selectCartId,
  selectCartItems,
  selectCartLoading,
} from "@/store/features/cartSlice";
import { CartItem } from "@/types/cart";

const ScenicFooterBlock = dynamic(
  () => import("@/components/common/ScenicFooterBlock"),
  {
    loading: () => <div className="w-full h-50 bg-gray-100 animate-pulse" />,
  }
);

export default function CartPage() {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const cartItems = useAppSelector(selectCartItems) as CartItem[];
  const cartId = useAppSelector(selectCartId);

  const dispatch = useAppDispatch();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedCartItem, setSelectedCartItem] = useState<CartItem | null>(
    null
  );
  const isCartLoading = useAppSelector(selectCartLoading);

  const handleEdit = (cartItem: CartItem) => {
    setSelectedCartItem(cartItem);
    setIsOpen(true);
  };

  useEffect(() => {
    if (cartId) {
      dispatch(fetchCartItemsThunk(cartId));
    }
  }, [cartId]);

  return (
    <>
      <div className="min-h-screen bg-white">
        <MobileSidebar
          isOpen={isMobile && isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />

        <MainNavbarV2
          stickyByDefault
          stickyShowsNavLinks
          hideBookingWidget
          showSecureBadge
          hideCta
          isHomepage={false}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        <main className={`w-screen px-35 ${styles.main}`}>
          <section className={`${styles.myCart} flex flex-col`}>
            <div>
              <BackButton />
              <h1 className={styles.title}>My Cart</h1>
              <p className={`text-black-400 ${styles.subTitle}`}>
                Review your selections and proceed to secure your adventure.
              </p>
            </div>

            <div className="flex flex-col gap-8 lg:flex-row lg:gap-24">
              <div className="flex w-full flex-col gap-4 lg:w-7/10">
                {isCartLoading ? (
                  <LoadingSpinner message="Loading cart items..." />
                ) : (
                  cartItems.map((item) => {
                    return (
                      <BookedItemCard
                        key={item.cartItemId}
                        item={item}
                        onEdit={handleEdit}
                      />
                    );
                  })
                )}
              </div>

              <aside className="w-full lg:sticky lg:top-30 lg:h-fit lg:w-87">
                <CartBookingSummary />
              </aside>
            </div>

            <CartTrustBar />
          </section>
        </main>
      </div>
      <ScenicFooterBlock />
      <EditCartItemDialog
        setCartItem={setSelectedCartItem}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        cartItem={selectedCartItem}
      />
    </>
  );
}
