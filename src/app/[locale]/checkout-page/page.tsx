// /app/checkout/page.tsx
"use client";

import Amenities from "@/components/checkout/Amenities";
import Policies from "@/components/checkout/checkout-components/Policies";
import Terms from "@/components/checkout/checkout-components/Terms";
import ThingsToKnow from "@/components/checkout/checkout-components/ThingsToKnow";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import BackButton from "@/components/common/BackButton";
import BookingSummary from "@/components/common/BookingSummary";
import Footer from "@/components/common/checkout-footer/page";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import MobileSidebar from "@/components/MobileSidebar";
import { useMobile } from "@/hooks/useMobile";
import { useMobileBodyScroll } from "@/hooks/useMobileBodyScroll";
import { useRouter } from "@/i18n/navigation";
import { CART_ID } from "@/lib/constants/common";
import { cn, getFromLocalStorage } from "@/lib/utils";
import {
  fetchCartItemsThunk,
  selectCartData,
  selectCartId,
  selectCartItems,
} from "@/store/features/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import styles from "@/styles/scss/Checkout.module.scss";
import { CheckoutTab } from "@/types/checkout/checkoutTab";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useRef, useState } from "react";

const CheckoutPageContent: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paymentStatus = searchParams.get("payment");
  const [activeTab, setActiveTab] = useState<CheckoutTab>(
    paymentStatus === "failed" ? CheckoutTab.Payment : CheckoutTab.Info
  );

  const handleBack = () => {
    if (activeTab === CheckoutTab.Payment) {
      setActiveTab(CheckoutTab.Info);
      return;
    }
    router.back();
  };
  const dispatch = useAppDispatch();
  const cartData = useAppSelector(selectCartData);
  const cartId = useAppSelector(selectCartId);
  const cartItems = useAppSelector(selectCartItems);
  const hasCartItems = cartItems.length > 0;
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [guestInfoEditing, setGuestInfoEditing] = useState<boolean>(false);
  const mobilePayNowRef = useRef<(() => void) | null>(null);
  useMobileBodyScroll(isMobileMenuOpen, isMobile);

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
          showSecureBadge
          hideCta
          isHomepage={false}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />

        <main
          className={`${styles.mainLayout} ${styles.mainLayoutBackground} ${styles.checkoutContainer}`}
        >
          <section className={`${styles.leftSection}`}>
            <BackButton onClick={handleBack} />
            <h1 className={styles.sectionTitle}>Checkout</h1>
            <Suspense
              fallback={<LoadingSpinner message="Loading please Wait..." />}
            >
              <CheckoutForm
                activeTab={activeTab}
                onActiveTabChange={setActiveTab}
                onGuestInfoEditingChange={setGuestInfoEditing}
                onRegisterMobilePayNow={(handler) => {
                  mobilePayNowRef.current = handler;
                }}
              />
            </Suspense>
            {/* Lower Sections - Server Components */}
            <div className={styles.checkoutDetailsWrapper}>
              <ThingsToKnow />
              <Amenities />
              <Policies />
              <Terms />
            </div>
          </section>
          <section
            className={cn(styles.rightSection, "mt-12 sticky top-40 h-fit")}
          >
            <Suspense
              fallback={<LoadingSpinner message="Loading please Wait..." />}
            >
              <BookingSummary
                showActions={false}
                showMobileProceedButton={false}
              />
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
          <Suspense
            fallback={<LoadingSpinner message="Loading please Wait..." />}
          >
            <BookingSummary
              showActions={false}
              isMobile
              showMobileProceedButton
              proceedDisabled={guestInfoEditing}
              mobileProceedButtonLabel={
                activeTab === CheckoutTab.Payment
                  ? "Pay Now"
                  : "Proceed to Payment"
              }
              onProceedToPayment={() => {
                if (activeTab === CheckoutTab.Info) {
                  if (guestInfoEditing) return;
                  setActiveTab(CheckoutTab.Payment);
                  return;
                }
                mobilePayNowRef.current?.();
              }}
              proceedOnSamePage
            />
          </Suspense>
        </div>
      )}
    </>
  );
};

export default function CheckoutPage() {
  return (
    <Suspense fallback={<LoadingSpinner message="Loading please Wait..." />}>
      <CheckoutPageContent />
    </Suspense>
  );
}
