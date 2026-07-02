// /app/checkout/page.tsx
"use client";
import React, { Suspense, useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { isAxiosError } from "axios";
import { useSearchParams } from "next/navigation";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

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
import {
  cn,
  getFromLocalStorage,
  debugLog,
  getBaseUrl,
  setToLocalStorage,
} from "@/lib/utils";
import {
  fetchCartItemsThunk,
  selectCartData,
  selectCartId,
  selectCartItems,
  selectCartSessionToken,
  selectCartSummaryTotalAmount,
  selectDepositAmount,
} from "@/store/features/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import styles from "@/styles/scss/Checkout.module.scss";
import { CheckoutTab } from "@/types/checkout/checkoutTab";
import {
  createCheckoutSession,
  CreateCheckoutSessionPayload,
} from "@/lib/api/catalogs";
import { setPartialPayment } from "@/lib/api/checkout";
import { POST_STRIPE_BOOKING_ID_KEY } from "@/lib/constants";
import {
  CheckoutPaymentOption,
  PartialPaymentRequestResponse,
  SendPartialPaymentRequestPaymentType,
} from "@/types/checkout";
import showToast from "@/lib/toast";
import { DEFAULT_ERROR_MESSAGE } from "@/constants/common";
import {
  getPaymentFormSchema,
  PaymentFormInput,
} from "@/schemas/paymentFormSchema";

const CheckoutPageContent: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const paymentStatus = searchParams.get("payment");
  const [activeTab, setActiveTab] = useState<CheckoutTab>(
    paymentStatus === "failed" ? CheckoutTab.Payment : CheckoutTab.Info
  );
  const depositAmount = useAppSelector(selectDepositAmount);
  const dispatch = useAppDispatch();
  const cartData = useAppSelector(selectCartData);
  const cartId = useAppSelector(selectCartId);
  const cartItems = useAppSelector(selectCartItems);
  const hasCartItems = cartItems.length > 0;
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [guestInfoEditing, setGuestInfoEditing] = useState<boolean>(false);
  useMobileBodyScroll(isMobileMenuOpen, isMobile);
  const cartSessionToken = useAppSelector(selectCartSessionToken);
  const totalPrice = useAppSelector(selectCartSummaryTotalAmount);
  const locale = useLocale();

  const { handleSubmit, ...formMethods } = useForm<PaymentFormInput>({
    resolver: zodResolver(getPaymentFormSchema(depositAmount, totalPrice)),
    defaultValues: {
      agreeToTerms: true,
      emailUpdates: true,
      selectedPaymentOption: CheckoutPaymentOption.Full,
      customAmount: depositAmount?.toFixed(2),
    },
    mode: "onChange",
  });

  const handleBack = () => {
    if (activeTab === CheckoutTab.Payment) {
      setActiveTab(CheckoutTab.Info);
      return;
    }
    router.back();
  };

  const validateCartSession = () => {
    if (!cartId) {
      return "Cart ID is not available";
    }
    if (!cartSessionToken) {
      return "Session token is not available";
    }
    return null;
  };

  const onSubmit = async (data: PaymentFormInput) => {
    const error = validateCartSession();

    if (error) {
      showToast.error("Error", error);
      return;
    }

    try {
      const partialRequestResponse = await sendPartialPaymentRequest(data);

      const success = partialRequestResponse?.status;

      if (partialRequestResponse && !success) {
        showToast.error(
          "Error",
          partialRequestResponse?.message.toString() ||
            "Failed to send partial payment request"
        );
        return;
      }

      const baseUrl = getBaseUrl();
      const successUrl = `${baseUrl}/${locale}/booking-confirmation`;
      const cancelUrl = `${baseUrl}/${locale}/checkout-page?payment=failed`;

      const payload: CreateCheckoutSessionPayload = {
        cartId: cartId!,
        sessionToken: cartSessionToken!,
        successUrl,
        cancelUrl,
      };
      if (partialRequestResponse?.data?.paymentQuoteId) {
        payload.paymentQuoteId = partialRequestResponse?.data?.paymentQuoteId;
      }

      setToLocalStorage("checkoutSessionToken", cartSessionToken);
      setToLocalStorage("checkoutAmountTotal", totalPrice);

      const response = await createCheckoutSession(payload);
      const responseBookingId = String(response.bookingId).trim();

      if (responseBookingId) {
        setToLocalStorage(POST_STRIPE_BOOKING_ID_KEY, responseBookingId);
      }

      if (response?.checkoutUrl) {
        window.location.replace(response.checkoutUrl);
        return;
      } else {
        showToast.error("Error", "No checkoutUrl found in response:");
      }
    } catch (error) {
      let message = "Failed to initiate payment. Please try again.";
      if (isAxiosError(error)) {
        message = error.response?.data?.message ?? DEFAULT_ERROR_MESSAGE;
      }
      debugLog.error(error);
      showToast.error("Payment Error", message);
    }
  };

  const sendPartialPaymentRequest = async (
    data: PaymentFormInput
  ): Promise<PartialPaymentRequestResponse | null> => {
    const error = validateCartSession();
    if (error) {
      showToast.error("Error", error);
      return null;
    }

    const payload = {
      cartId: cartId!,
      paymentOption: data?.customAmount
        ? SendPartialPaymentRequestPaymentType.CUSTOM_AMOUNT
        : SendPartialPaymentRequestPaymentType.FULL_AMOUNT,
      amount: data.customAmount,
    };

    const response = (await setPartialPayment(
      payload
    )) as unknown as PartialPaymentRequestResponse;
    debugLog.info(response);
    return response;
  };

  const getMobileProceedToPaymentLabel = () => {
    if (activeTab === CheckoutTab.Payment) {
      return "Pay Now";
    } else {
      return "Proceed to Payment";
    }
  };

  const submitPayment = handleSubmit(onSubmit);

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
              <FormProvider handleSubmit={handleSubmit} {...formMethods}>
                <CheckoutForm
                  activeTab={activeTab}
                  onActiveTabChange={setActiveTab}
                  onPaymentSubmit={onSubmit}
                  onGuestInfoEditingChange={setGuestInfoEditing}
                />
              </FormProvider>
            </Suspense>
            {/* Lower Sections - Server Components */}
            <div className={styles.checkoutDetailsWrapper}>
              <ThingsToKnow />
              <Amenities />
              <Policies />
              <Terms />
            </div>
          </section>
          <section className={cn(styles.rightSection, "sticky top-25 h-fit")}>
            <Suspense
              fallback={<LoadingSpinner message="Loading please Wait..." />}
            >
              <BookingSummary
                showActions={false}
                showMobileProceedButton={false}
                isContentProceedHidden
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
              proceedDisabled={guestInfoEditing}
              mobileProceedButtonLabel={getMobileProceedToPaymentLabel()}
              onProceedToPayment={async () => {
                if (activeTab === CheckoutTab.Info) {
                  if (guestInfoEditing) return;
                  setActiveTab(CheckoutTab.Payment);
                  return;
                }
                await submitPayment();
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
