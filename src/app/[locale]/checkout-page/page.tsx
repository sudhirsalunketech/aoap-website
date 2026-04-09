// /app/checkout/page.tsx
"use client";

import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import Footer from "@/components/common/checkout-footer/page";
import React, { useState, useEffect, Suspense } from "react";
import Amenities from "@/components/checkout/Amenities";
import Policies from "@/components/checkout/checkout-components/Policies";
import Terms from "@/components/checkout/checkout-components/Terms";
import ThingsToKnow from "@/components/checkout/checkout-components/ThingsToKnow";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import styles from "../../../styles/scss/Checkout.module.scss";
import BookingSummary from "@/components/common/BookingSummary";
import { useAppSelector, useAppDispatch } from "@/store/hooks";
import {
  selectCartData,
  selectCartId,
  selectCartItems,
  fetchCartItemsThunk,
} from "@/store/features/cartSlice";
import { getFromLocalStorage } from "@/lib/utils";
import MobileSidebar from "@/components/MobileSidebar";
import { CART_ID } from "@/lib/constants/common";
import { useMobile } from "@/hooks/useMobile";
const CheckoutPageContent: React.FC = () => {
  const dispatch = useAppDispatch();
  const cartData = useAppSelector(selectCartData);
  const cartId = useAppSelector(selectCartId);
  const cartItems = useAppSelector(selectCartItems);
  const hasCartItems = cartItems.length > 0;
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (typeof document === "undefined") return;

    if (isMobileMenuOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = "unset";
      }
    };
  }, [isMobileMenuOpen, isMobile]);

  // Hydrate cart from localStorage on mount if Redux doesn't have cart data
  useEffect(() => {
    // Check if Redux doesn't have cart data
    if (!cartData) {
      // Get cartId from localStorage
      const localStorageCartId = getFromLocalStorage<string>(CART_ID);
      // If we have a cartId (either from Redux selector or localStorage), fetch cart items
      const idToUse = cartId || localStorageCartId;
      if (idToUse) {
        dispatch(fetchCartItemsThunk(idToUse));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run on mount

  return (
    <>
      <div className={`min-h-screen bg-white`}>
        {/* Mobile Sidebar - Always render but only show on mobile */}
        <MobileSidebar
          isOpen={isMobile && isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />

        <MainNavbarV2
          stickyByDefault
          stickyShowsNavLinks
          hideBookingWidget
          showBackButton
          showSecureBadge
          hideCta
          isHomepage={false}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        <main
          className={`${styles.mainLayout} ${styles.mainLayoutBackground} ${styles.checkoutContainer}`}
        >
          <section className={`${styles.leftSection}`}>
            <h1 className={styles.sectionTitle}>Checkout</h1>
            <Suspense>
              <CheckoutForm />
            </Suspense>
            {/* Lower Sections - Server Components */}
            <div className={styles.checkoutDetailsWrapper}>
              <ThingsToKnow />
              <Amenities />
              <Policies />
              <Terms />
            </div>
          </section>
          <section className={`${styles.rightSection} mt-12 ml-40 `}>
            <Suspense fallback={null}>
              <BookingSummary showActions={false} />
            </Suspense>
          </section>
        </main>
      </div>

      {/* Footer */}
      <footer>
        <Footer />
      </footer>

      {/* Mobile: Bottom spacer so footer isn't hidden behind sticky bar */}
      {hasCartItems && <div className="block md:hidden h-28" />}

      {/* Mobile: Sticky bottom BookingSummary (only when cart has items) */}
      {hasCartItems && (
        <div className="block md:hidden">
          <Suspense fallback={null}>
            <BookingSummary showActions={false} isMobile />
          </Suspense>
        </div>
      )}
    </>
  );
};

export default function CheckoutPage() {
  return <CheckoutPageContent />;
}
