"use client";

import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";

import AddonAddToCartPopup from "@/components/addons/AddonAddToCartPopup";
import AddonDetailsPopup from "@/components/addons/AddonDetailsPopup";
import AddonGrid from "@/components/addons/AddonGrid";
import BookingSummary from "@/components/common/BookingSummary";
import Checkbox from "@/components/common/form-fields/Checkbox";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import WhatsIncludedSection from "@/components/common/WhatsIncludedSection";
import MobileSidebar from "@/components/MobileSidebar";

import { whatsIncludedData } from "@/data/whatsIncludedData";
import { useMobile } from "@/hooks/useMobile";
import { useMobileBodyScroll } from "@/hooks/useMobileBodyScroll";
import { useRouter } from "@/i18n/navigation";
import { fetchActivitiesAddonsList } from "@/lib/api/activitiesAddons";
import { showToast } from "@/lib/toast";
import { cn } from "@/lib/utils";

import {
  addAddonToCartThunk,
  fetchCartItemsThunk,
  selectCartId,
  selectCartItems,
  selectCartLoading,
} from "@/store/features/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

import type { AddonItem } from "@/types/addon";

function AddonsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const cartId = useAppSelector(selectCartId);
  const cartItems = useAppSelector(selectCartItems);
  const cartLoading = useAppSelector(selectCartLoading);
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  useMobileBodyScroll(isMobileMenuOpen, isMobile);

  const [showAllInclusive, setShowAllInclusive] = useState<boolean>(true);
  const [addons, setAddons] = useState<AddonItem[]>([]);
  const [premiumExperiences, setPremiumExperiences] = useState<AddonItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [premiumLoading, setPremiumLoading] = useState<boolean>(true);
  const [detailsAddon, setDetailsAddon] = useState<AddonItem | null>(null);
  const [cartAddon, setCartAddon] = useState<AddonItem | null>(null);

  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const queryString = searchParams.toString();
  const checkoutHref = queryString
    ? `/checkout-page?${queryString}`
    : "/checkout-page";
  const hasAddonsInCart = cartItems.some((item) => !item.unitId);
  const proceedButtonLabel = hasAddonsInCart
    ? "Proceed to Payment"
    : "Skip & Proceed to Payment";

  const loadAddons = async () => {
    setLoading(true);
    const response = await fetchActivitiesAddonsList({
      activityDate: checkIn || undefined,
      subCategoryCodes: ["ADD_ON"],
    });
    setAddons(response.data);
    setLoading(false);
  };

  const loadPremiumExperiences = async () => {
    setPremiumLoading(true);
    const response = await fetchActivitiesAddonsList({
      activityDate: checkIn || undefined,
      subCategoryCodes: ["EXTERNAL_ACTIVITIES"],
    });
    setPremiumExperiences(response.data);
    setPremiumLoading(false);
  };

  const loadCartItems = () => {
    if (cartId) dispatch(fetchCartItemsThunk(cartId));
  };

  const handleDetailsPopupOpenChange = (open: boolean) => {
    if (!open) setDetailsAddon(null);
  };

  const handleCartPopupOpenChange = (open: boolean) => {
    if (!open) setCartAddon(null);
  };

  const openAddToCartPopup = (addon: AddonItem) => {
    if (!cartId) {
      showToast.error("Error", "No cart found. Please add a cabin first.");
      return;
    }
    setCartAddon(addon);
  };

  const handleAddAddonToCart = async (payload: {
    addonId: number;
    quantity: number;
    date: string;
    guestsCount?: number;
  }) => {
    if (!cartId) return;

    const result = await dispatch(
      addAddonToCartThunk({
        cartId,
        addonId: payload.addonId,
        quantity: payload.quantity,
        date: payload.date,
        guestsCount: payload.guestsCount ?? payload.quantity,
      })
    );

    if (addAddonToCartThunk.fulfilled.match(result)) {
      showToast.success("Success", "Addon added to cart.");
      setCartAddon(null);
    }
  };

  useEffect(() => {
    loadAddons();
    loadPremiumExperiences();
  }, [checkIn]);

  useEffect(() => {
    loadCartItems();
  }, [dispatch, cartId]);

  return (
    <div className="min-h-screen bg-white">
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <div className="bg-white shadow-sm">
        <MainNavbarV2
          stickyShowsNavLinks={false}
          stickyByDefault={true}
          showFiltersButton={true}
          hideCta
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />
      </div>

      <main className="relative w-full">
        <section className="absolute inset-0 min-h-full">
          <Image
            src="/images/background-texture.png"
            alt="Background"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </section>

        <div
          className={cn(
            "listings-main-container relative",
            isMobile && "listings-main-container--mobile"
          )}
        >
          <div
            className={cn(
              "listings-left-section",
              isMobile && "listings-left-section--mobile"
            )}
          >
            <div
              className={cn(
                "listings-scroll-container",
                isMobile ? "mt-4 px-4" : "mt-12"
              )}
            >
              <button
                type="button"
                onClick={() => router.back()}
                className="mb-4 flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
              >
                <ChevronLeft className="size-4" aria-hidden />
                <span className="text-sm font-medium">Back</span>
              </button>

              <div
                className={cn(
                  "mb-6 flex",
                  isMobile
                    ? "flex-col gap-1"
                    : "items-center justify-between gap-4"
                )}
              >
                <p className="mb-0 text-search-results">
                  Enhance your stay with these <span>Addons</span>
                </p>

                <Checkbox
                  checked={showAllInclusive}
                  onChange={setShowAllInclusive}
                  normalText="Showing with "
                  boldText="All Inclusive Package"
                />
              </div>

              {(loading || addons.length > 0) && (
                <div className="mb-8">
                  {!loading && (
                    <div className="mb-4 w-full rounded-lg bg-[var(--light-peach)] px-4 py-2.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-black">
                        Addons
                      </p>
                    </div>
                  )}

                  {loading ? (
                    <LoadingSpinner message="Loading addons..." />
                  ) : (
                    <AddonGrid
                      items={addons}
                      isMobile={isMobile}
                      onViewDetails={(addon) => setDetailsAddon(addon)}
                      onAddToCart={openAddToCartPopup}
                    />
                  )}
                </div>
              )}

              {(premiumLoading || premiumExperiences.length > 0) && (
                <div className="mb-8">
                  {!premiumLoading && (
                    <div className="mb-4 w-full rounded-lg bg-[var(--light-peach)] px-4 py-2.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-black">
                        Premium Experiences
                      </p>
                    </div>
                  )}

                  {premiumLoading ? (
                    <LoadingSpinner message="Loading premium experiences..." />
                  ) : (
                    <AddonGrid
                      items={premiumExperiences}
                      isMobile={isMobile}
                      onViewDetails={(addon) => setDetailsAddon(addon)}
                      onAddToCart={openAddToCartPopup}
                    />
                  )}
                </div>
              )}
            </div>
          </div>

          {!isMobile && (
            <div className="listings-right-section ml-50 mt-12">
              <div className="sticky top-40 space-y-6">
                <BookingSummary
                  checkIn={checkIn}
                  checkOut={checkOut}
                  proceedButtonLabel={proceedButtonLabel}
                  proceedHref={checkoutHref}
                  bypassRemainingGuestsCheck
                />

                {showAllInclusive && (
                  <WhatsIncludedSection items={whatsIncludedData} />
                )}
              </div>
            </div>
          )}
        </div>

        <ScenicFooterBlock />
      </main>

      <BookingSummary
        mobileSticky
        checkIn={checkIn}
        checkOut={checkOut}
        proceedButtonLabel={proceedButtonLabel}
        proceedHref={checkoutHref}
        bypassRemainingGuestsCheck
      />

      {isMobile && cartItems.length === 0 && showAllInclusive && (
        <WhatsIncludedSection items={whatsIncludedData} isMobile />
      )}

      <AddonDetailsPopup
        open={detailsAddon != null}
        onOpenChange={handleDetailsPopupOpenChange}
        addon={detailsAddon}
        defaultDate={checkIn}
        checkIn={checkIn}
        checkOut={checkOut}
        isSubmitting={cartLoading}
        onAddToCart={async (payload) => {
          await handleAddAddonToCart(payload);
          setDetailsAddon(null);
        }}
      />

      <AddonAddToCartPopup
        open={cartAddon != null}
        onOpenChange={handleCartPopupOpenChange}
        addon={cartAddon}
        defaultDate={checkIn}
        checkIn={checkIn}
        checkOut={checkOut}
        isSubmitting={cartLoading}
        onAddToCart={handleAddAddonToCart}
      />
    </div>
  );
}

export default function AddonsPage() {
  return (
    <Suspense
      fallback={
        <div className="h-screen bg-white">
          <LoadingSpinner message="Loading addons..." />
        </div>
      }
    >
      <AddonsPageContent />
    </Suspense>
  );
}
