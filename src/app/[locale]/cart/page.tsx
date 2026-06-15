"use client";

import dynamic from "next/dynamic";
import { useState } from "react";

import BackButton from "@/components/common/BackButton";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import {
  BookedItemCard,
  CartBookingSummary,
  CartTrustBar,
} from "@/components/cart";
import MobileSidebar from "@/components/MobileSidebar";
import { useMobile } from "@/hooks/useMobile";

const ScenicFooterBlock = dynamic(
  () => import("@/components/common/ScenicFooterBlock"),
  {
    loading: () => (
      <div className="w-full h-[200px] bg-gray-100 animate-pulse" />
    ),
  }
);

const CART_ITEMS = [
  {
    id: "1",
    name: "Trackside Bunk House",
    price: "$6,669.00",
    dateRange: "May 10 - May 12",
    nights: "2 Nights",
    guests: "12 Guests",
    features: ["6 Bunkbeds", "2 Bedrooms", "10+ Amenities"],
    unitId: "Unit B1",
    guestBreakdown: "12 (8A, 4C, 0P)",
    imageSrc: "/images/stays/trackside-cabin-3.png",
  },
  {
    id: "2",
    name: "Trackside Bunk House",
    price: "$6,669.00",
    dateRange: "May 10 - May 12",
    nights: "2 Nights",
    guests: "12 Guests",
    features: ["6 Bunkbeds", "2 Bedrooms", "10+ Amenities"],
    unitId: "Unit B2",
    guestBreakdown: "12 (8A, 4C, 0P)",
    imageSrc: "/images/stays/trackside-cabin-5.webp",
  },
] as const;

export default function CartPage() {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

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

        <main className="w-screen px-35 py-10">
          <section>
            <BackButton />
            <h1>My Cart</h1>
            <p className="mt-2 text-sm text-black-400">
              Review your selections and proceed to secure your adventure.
            </p>

            <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:gap-24">
              <div className="flex w-full flex-col gap-4 lg:w-7/10">
                {CART_ITEMS.map((item) => (
                  <BookedItemCard
                    key={item.id}
                    name={item.name}
                    price={item.price}
                    dateRange={item.dateRange}
                    nights={item.nights}
                    guests={item.guests}
                    features={item.features}
                    unitId={item.unitId}
                    imageSrc={item.imageSrc}
                    guestBreakdown={item.guestBreakdown}
                  />
                ))}
              </div>

              <aside className="w-full lg:sticky lg:top-40 lg:h-fit lg:w-87">
                <CartBookingSummary />
              </aside>
            </div>

            <CartTrustBar />
          </section>
        </main>
      </div>

      <ScenicFooterBlock />
    </>
  );
}
