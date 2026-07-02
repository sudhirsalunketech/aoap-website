"use client";

import dynamic from "next/dynamic";
import { Suspense, useEffect, useState } from "react";
import { addDays, startOfDay } from "date-fns";
import { Clock } from "lucide-react";
import { useRouter } from "next/navigation";

import BackButton from "@/components/common/BackButton";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import { CartBookingSummary, CartTrustBar, EmptyCart } from "@/components/cart";
import MobileSidebar from "@/components/MobileSidebar";
import { EditCartItemDialog } from "@/components/common/cart";
import ConfirmationModal from "@/components/common/ConfirmationModal";
import { BookingSummaryMobileSheet } from "@/components/common/BookingSummaryMobileSheet";
import {} from "@/components/cart";
import {
  Disclaimer,
  DisclaimerText,
  DisclaimerTitle,
} from "@/components/common/disclaimer/Disclaimer";
import { CartDeleteIcon } from "@/components/icons/CartDeleteIcon";
import { CartItemCards, CartBookingSummaryHeading } from "@/components/cart";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import GrayLinkWithArrow from "@/components/booking/GrayLinkWithArrow";

const ScenicFooterBlock = dynamic(
  () => import("@/components/common/ScenicFooterBlock"),
  {
    loading: () => <div className="w-full h-50 bg-gray-100 animate-pulse" />,
  }
);

import { useMobile } from "@/hooks/useMobile";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import styles from "./CartPage.module.scss";
import {
  deleteCartItemThunk,
  fetchCartItemsThunk,
  selectCartExpiration,
  selectCartId,
  selectCartItems,
  selectCartLoading,
  selectCartTotalPrice,
} from "@/store/features/cartSlice";
import { CartItem } from "@/types/cart";
import showToast from "@/lib/toast";
import { buildListingLinkUsingSummary, cn } from "@/lib/utils";
import { CONFIG_KEYS } from "@/constants/configKeys";
import { useConfigFlag, useConfigLoaded } from "@/hooks/useConfigFlag";
import { useMounted } from "@/hooks/useMounted";

export default function CartPage() {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const cartItems = useAppSelector(selectCartItems) as CartItem[];
  const cartId = useAppSelector(selectCartId);
  const total = useAppSelector(selectCartTotalPrice);
  const mounted = useMounted();

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const dispatch = useAppDispatch();
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [selectedCartItem, setSelectedCartItem] = useState<CartItem | null>(
    null
  );
  const isCartLoading = useAppSelector(selectCartLoading);
  const expiration = useAppSelector(selectCartExpiration);
  const isMyCartEnabled = useConfigFlag(CONFIG_KEYS.IS_MY_CART_ENABLED);
  const isConfigLoaded = useConfigLoaded();
  const isCartExpiringSoon =
    expiration &&
    startOfDay(new Date(expiration)) < startOfDay(addDays(new Date(), 3));
  const router = useRouter();

  const handleEdit = (cartItem: CartItem) => {
    setSelectedCartItem(cartItem);
    setIsOpen(true);
  };

  const handleDelete = (cartItem: CartItem) => {
    setSelectedCartItem(cartItem);
    setIsDeleteModalOpen(true);
  };

  const onCloseDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setSelectedCartItem(null);
  };

  const onConfirmDelete = async () => {
    if (selectedCartItem?.cartItemId) {
      const response = await dispatch(
        deleteCartItemThunk(selectedCartItem.cartItemId.toString())
      );
      if (response.meta.requestStatus === "fulfilled") {
        onCloseDeleteModal();
      }
    } else {
      showToast.error(
        "Error",
        "Unable to delete item, Please try again after some time."
      );
    }
  };
  const isEmpty = !isCartLoading && cartItems.length === 0;
  const selectedUnitName = selectedCartItem?.unitName || "";
  const selectedProductName = selectedCartItem?.productName || "";

  useEffect(() => {
    if (cartId && !cartItems.length) {
      dispatch(fetchCartItemsThunk(cartId));
    }
  }, [cartId, cartItems.length, dispatch]);

  useEffect(() => {
    if (!isMyCartEnabled && isConfigLoaded && mounted) {
      router.push("/");
    }
  }, [isMyCartEnabled, isConfigLoaded, router]);

  return (
    <>
      <div className={cn(!isEmpty && "min-h-screen", " bg-white")}>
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

        <main className={`w-screen mt-14 md:m-0 px-5 lg:px-35 ${styles.main}`}>
          {isEmpty && mounted ? (
            <EmptyCart />
          ) : (
            <section className={`${styles.myCart} flex flex-col`}>
              <div className="flex items-start justify-between w-full">
                <div>
                  <div className="hidden lg:block">
                    <BackButton />
                  </div>
                  <h1 className={styles.title}>My Cart</h1>
                  <p className={`text-black-400 ${styles.subTitle}`}>
                    Review your selections and proceed to secure your adventure.
                  </p>
                </div>
                <GrayLinkWithArrow
                  href={buildListingLinkUsingSummary()}
                  className="mt-3 lg:mt-0"
                >
                  Explore <span className="hidden lg:inline">Listing</span>
                </GrayLinkWithArrow>
              </div>

              <div className="flex flex-col gap-8 lg:flex-row lg:gap-24">
                <div className="flex w-full flex-col gap-4 lg:w-7/10">
                  {isCartExpiringSoon && (
                    <Disclaimer startIcon={Clock} className="max-w-4xl">
                      <div
                        className={`flex flex-col ${styles.expirationDisclaimer}`}
                      >
                        <DisclaimerTitle>
                          Your cart will expire soon
                        </DisclaimerTitle>
                        <DisclaimerText>
                          We&apos;re holding these accommodations for you.
                          Complete your booking before your cart expires.
                        </DisclaimerText>
                      </div>
                    </Disclaimer>
                  )}
                  <CartItemCards
                    cartItems={cartItems}
                    handleDelete={handleDelete}
                    handleEdit={handleEdit}
                  />
                </div>

                <aside className="w-full lg:sticky lg:top-30 lg:h-fit lg:w-87 hidden lg:block">
                  <CartBookingSummary />
                </aside>

                <Suspense
                  fallback={
                    <LoadingSpinner message="Loading Booking Summary" />
                  }
                >
                  <BookingSummaryMobileSheet
                    showActions={true}
                    heading={<CartBookingSummaryHeading />}
                    summaryTotal={total}
                    showMobileProceedButton={true}
                    isProceeding={false}
                    proceedDisabled={false}
                    mobileProceedButtonLabel="Proceed to Payment"
                  >
                    <CartBookingSummary />
                  </BookingSummaryMobileSheet>
                </Suspense>
              </div>

              <CartTrustBar />
            </section>
          )}
        </main>
      </div>
      <ScenicFooterBlock />
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={onCloseDeleteModal}
        onConfirm={onConfirmDelete}
        title="Remove Cart Item"
        message={`Are you sure you want to remove ${selectedProductName}${selectedUnitName ? `- (${selectedUnitName})` : ""} from your booking? This action cannot be undone.`}
        confirmLabel="Remove"
        cancelLabel="Cancel"
        icon={<CartDeleteIcon size={16} className="text-red-600" />}
      />

      <EditCartItemDialog
        setCartItem={setSelectedCartItem}
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        cartItem={selectedCartItem}
      />
    </>
  );
}
