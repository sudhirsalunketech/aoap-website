"use client";

import BookingSummary from "@/components/common/BookingSummary";
import Checkbox from "@/components/common/form-fields/Checkbox";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import WhatsIncludedSection from "@/components/common/WhatsIncludedSection";
import MobileSidebar from "@/components/MobileSidebar";
import AddonGrid from "@/components/ui/AddonGrid";
import { whatsIncludedData } from "@/data/whatsIncludedData";
import { useMobile } from "@/hooks/useMobile";
import { useMobileBodyScroll } from "@/hooks/useMobileBodyScroll";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import {
  fetchCartItemsThunk,
  selectCartId,
  selectCartItems,
} from "@/store/features/cartSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import type { AddonItem } from "@/types/addon";
import { Suspense, useEffect, useMemo, useState } from "react";

function AddonsSectionLabel({ children }: { children: string }) {
  return (
    <p className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] bg-[var(--light-orange-100)] px-4 py-2 rounded-md">
      {children}
    </p>
  );
}

function AddonsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const cartId = useAppSelector(selectCartId);
  const cartItems = useAppSelector(selectCartItems);
  const isMobile = useMobile();
  const hasCartItems = cartItems.length > 0;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  useMobileBodyScroll(isMobileMenuOpen, isMobile);

  const [showAllInclusive, setShowAllInclusive] = useState<boolean>(true);

  const currentQueryString = searchParams.toString();
  const checkoutProceedHref = currentQueryString
    ? `/checkout-page?${currentQueryString}`
    : "/checkout-page";

  const addons: AddonItem[] = useMemo(
    () => [
      {
        id: 1,
        title: "High Risk Youth Driver Fee",
        description:
          "Mandatory fee for drivers aged 16–20. Covers additional insurance liability for younger drivers.",
        price: 500,
        priceSuffix: "/ Per day",
      },
      {
        id: 2,
        title: "Additional Guest Accommodation",
        description:
          "Add extra guest capacity to your stay with flexible accommodation options.",
        price: 500,
        priceSuffix: "/ Per day",
      },
    ],
    []
  );

  const premiumExperiences: AddonItem[] = useMemo(
    () => [
      {
        id: 101,
        title: "Fishing Charter",
        description:
          "Guided fishing experience on local waters with equipment and expert instruction.",
        price: 250,
        priceSuffix: "/ Per person",
        useLogoPlaceholder: false,
        image: "/images/offers/family-shooting-experience.webp",
      },
      {
        id: 102,
        title: "Gun-Shooting Experience",
        description:
          "Supervised range experience with professional instructors and safety briefing.",
        price: 250,
        priceSuffix: "/ Per person",
        useLogoPlaceholder: false,
        image: "/images/offers/shooting-experience-image.webp",
      },
    ],
    []
  );

  const bookingSummaryProps = {
    proceedButtonLabel: "Skip Proceed to Payment",
    proceedHref: checkoutProceedHref,
    bypassRemainingGuestsCheck: true,
  };

  useEffect(() => {
    if (cartId) {
      dispatch(fetchCartItemsThunk(cartId));
    }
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

              <section className="mb-10">
                <AddonsSectionLabel>Addons</AddonsSectionLabel>
                <AddonGrid items={addons} isMobile={isMobile} />
              </section>

              <section>
                <AddonsSectionLabel>PREMIUM EXPERIENCES</AddonsSectionLabel>
                <AddonGrid items={premiumExperiences} isMobile={isMobile} />
              </section>
            </div>
          </div>

          {!isMobile && (
            <div className="listings-right-section ml-50 mt-12">
              <div className="sticky top-40 space-y-6">
                <BookingSummary {...bookingSummaryProps} />

                {showAllInclusive && (
                  <WhatsIncludedSection items={whatsIncludedData} />
                )}
              </div>
            </div>
          )}
        </div>

        <ScenicFooterBlock />
      </main>

      {isMobile && hasCartItems ? (
        <BookingSummary {...bookingSummaryProps} isMobile />
      ) : (
        isMobile &&
        showAllInclusive && (
          <WhatsIncludedSection items={whatsIncludedData} isMobile />
        )
      )}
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
