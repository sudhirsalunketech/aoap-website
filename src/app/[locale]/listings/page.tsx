"use client";

import Checkbox from "@/components/common/form-fields/Checkbox";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import WhatsIncludedSection from "@/components/common/WhatsIncludedSection";
import ArrowCircleRight from "@/components/icons/ArrowCircleRight";
import { DateRange } from "@/components/ui/BookingCalendar";
import ListingCard from "@/components/ui/ListingCard";
import { useRouter } from "@/i18n/navigation";
// import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import BookingSummary from "@/components/common/BookingSummary";
import { BookingData } from "@/components/common/BookNowPopup";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { whatsIncludedData } from "@/data/whatsIncludedData";
import { useMobile } from "@/hooks/useMobile";
import { useMobileBodyScroll } from "@/hooks/useMobileBodyScroll";

import {
  fetchBulkProductPricing,
  mapApiResponseToProductPricing,
  ProductPricing,
} from "@/lib/api/catalogs";
import {
  addToCartThunk,
  fetchCartItemsThunk,
  selectCartId,
  selectCartItems,
} from "@/store/features/cartSlice";
import {
  listingsFetchFailed,
  listingsFetchSucceeded,
  selectListingsRefetchNonce,
} from "@/store/features/listingsSearchSlice";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { cn } from "@/lib/utils";
import { format, parseISO } from "date-fns";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";

import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import MobileSidebar from "@/components/MobileSidebar";
import styles from "./page.module.scss";

function ListingsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = useTranslations("Listings");
  const dispatch = useAppDispatch();
  const cartId = useAppSelector(selectCartId);
  const cartItems = useAppSelector(selectCartItems);
  const isMobile = useMobile();
  const hasCartItems = cartItems.length > 0;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  useMobileBodyScroll(isMobileMenuOpen, isMobile);

  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [guestCount] = useState(16); // Default guest count
  const [showAllInclusive, setShowAllInclusive] = useState(true);
  const [adults, setAdults] = useState(14);
  const [children, setChildren] = useState(2);
  const [pets, setPets] = useState(0);
  const [listings, setListings] = useState<ProductPricing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const listingsRefetchNonce = useAppSelector(selectListingsRefetchNonce);

  // Hydrate cart from localStorage on mount
  useEffect(() => {
    if (cartId) {
      dispatch(fetchCartItemsThunk(cartId));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Only run on mount

  // Initialize date range from query params
  useEffect(() => {
    if (checkIn && checkOut) {
      try {
        const from = parseISO(checkIn);
        const to = parseISO(checkOut);
        setDateRange({ from, to });
      } catch {
        // Invalid dates, keep undefined
      }
    }
  }, [checkIn, checkOut]);

  // Update URL params and call API when dates change
  const handleDateRangeChange = (newDateRange: DateRange | undefined) => {
    setDateRange(newDateRange);
    if (newDateRange?.from && newDateRange?.to) {
      const params = new URLSearchParams(searchParams.toString());
      params.set("checkIn", newDateRange.from.toISOString().split("T")[0]);
      params.set("checkOut", newDateRange.to.toISOString().split("T")[0]);
      router.push(`/listings?${params.toString()}`, { scroll: false });
      // Call API to update listings
      fetchListings({
        checkIn: newDateRange.from.toISOString().split("T")[0],
        checkOut: newDateRange.to.toISOString().split("T")[0],
        adults,
        children,
        pets,
      });
    }
  };

  // Update and call API when guest counts change
  const handleAdultsChange = (count: number) => {
    setAdults(count);
    const params = new URLSearchParams(searchParams.toString());
    params.set("adults", count.toString());
    router.push(`/listings?${params.toString()}`, { scroll: false });
    fetchListings({
      checkIn: checkIn || undefined,
      checkOut: checkOut || undefined,
      adults: count,
      children,
      pets,
    });
  };

  const handleChildrenChange = (count: number) => {
    setChildren(count);
    const params = new URLSearchParams(searchParams.toString());
    params.set("children", count.toString());
    router.push(`/listings?${params.toString()}`, { scroll: false });
    fetchListings({
      checkIn: checkIn || undefined,
      checkOut: checkOut || undefined,
      adults,
      children: count,
      pets,
    });
  };

  const handlePetsChange = (count: number) => {
    setPets(count);
    const params = new URLSearchParams(searchParams.toString());
    params.set("pets", count.toString());
    router.push(`/listings?${params.toString()}`, { scroll: false });
    fetchListings({
      checkIn: checkIn || undefined,
      checkOut: checkOut || undefined,
      adults,
      children,
      pets: count,
    });
  };

  // Read filter params from URL
  const getFilterParams = () => {
    const productCodes = searchParams.getAll("productCodes");
    const amenityIds = searchParams
      .getAll("amenityIds")
      .map(Number)
      .filter(Boolean);
    const minPrice = searchParams.get("minPrice");
    const maxPrice = searchParams.get("maxPrice");
    const noOfBedrooms = searchParams.get("noOfBedrooms");
    const noOfBeds = searchParams.get("noOfBeds");
    const noOfBathrooms = searchParams.get("noOfBathrooms");

    return {
      ...(productCodes.length > 0 && { productCodes }),
      ...(amenityIds.length > 0 && { amenityIds }),
      ...(minPrice && { minPrice: parseInt(minPrice, 10) }),
      ...(maxPrice && { maxPrice: parseInt(maxPrice, 10) }),
      ...(noOfBedrooms && { noOfBedrooms: parseInt(noOfBedrooms, 10) }),
      ...(noOfBeds && { noOfBeds: parseInt(noOfBeds, 10) }),
      ...(noOfBathrooms && { noOfBathrooms: parseInt(noOfBathrooms, 10) }),
    };
  };

  // API call function to fetch listings
  const fetchListings = async (params: {
    checkIn?: string;
    checkOut?: string;
    adults: number;
    children: number;
    pets: number;
  }) => {
    if (!params.checkIn || !params.checkOut) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const numberOfGuests = params.adults + params.children;
      const response = await fetchBulkProductPricing({
        startDate: params.checkIn,
        endDate: params.checkOut,
        numberOfGuests,
        page: 1,
        limit: 10,
        ...getFilterParams(),
      });
      const mappedListings = (response.data || [])
        .map(mapApiResponseToProductPricing)
        .filter((listing): listing is ProductPricing => listing !== null);
      setListings(mappedListings);
      dispatch(listingsFetchSucceeded());
    } catch (err) {
      console.error("Error fetching listings:", err);
      setError("Failed to load listings. Please try again.");
      setListings([]);
      dispatch(listingsFetchFailed());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (listingsRefetchNonce === 0) return;
    if (!checkIn || !checkOut) return;
    void fetchListings({
      checkIn,
      checkOut,
      adults,
      children,
      pets,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- refetch trigger + stable URL params only
  }, [listingsRefetchNonce, checkIn, checkOut, adults, children, pets]);

  // Fetch listings on mount and when params change
  useEffect(() => {
    const adultsParam = searchParams.get("adults");
    const childrenParam = searchParams.get("children");
    const petsParam = searchParams.get("pets");

    if (adultsParam) setAdults(parseInt(adultsParam, 10));
    if (childrenParam) setChildren(parseInt(childrenParam, 10));
    if (petsParam) setPets(parseInt(petsParam, 10));

    if (checkIn && checkOut) {
      fetchListings({
        checkIn,
        checkOut,
        adults: adultsParam ? parseInt(adultsParam, 10) : adults,
        children: childrenParam ? parseInt(childrenParam, 10) : children,
        pets: petsParam ? parseInt(petsParam, 10) : pets,
      });
    } else {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [checkIn, checkOut, searchParams]);

  // Calculate nights
  let nights = 3; // Default
  if (checkIn && checkOut) {
    try {
      const start = parseISO(checkIn);
      const end = parseISO(checkOut);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    } catch {
      // Keep default
    }
  }

  // Cart handlers
  const handleBookNow = async (data: {
    listing: ProductPricing;
    bookingData: BookingData;
  }) => {
    if (!checkIn || !checkOut) {
      // Show error or return early
      console.error("Check-in and check-out dates are required");
      return;
    }

    await dispatch(
      addToCartThunk({
        listing: data.listing,
        bookingData: data.bookingData,
        checkIn,
        checkOut,
      })
    );
    // Cart will automatically update via Redux
  };

  const whatsIncluded = [
    {
      title: "Food and Beverage",
      image: "/images/food-and-baverages.png",
      details: {
        title: "All-You-Can-Eat Dining",
        description:
          "Savor unlimited breakfast, lunch, and dinner crafted for every craving.",
      },
    },
    {
      title: "Accommodation",
      image: "/images/accomodation.png",
      details: {
        title: "All-You-Can-Eat Dining",
        description:
          "Savor unlimited breakfast, lunch, and dinner crafted for every craving.",
      },
    },
    {
      title: "Transportation",
      image: "/images/transportation.png",
      details: {
        title: "All-You-Can-Eat Dining",
        description:
          "Savor unlimited breakfast, lunch, and dinner crafted for every craving.",
      },
    },
    {
      title: "Adventure Planner",
      image: "/images/adventure-planner.png",
      details: {
        title: "All-You-Can-Eat Dining",
        description:
          "Savor unlimited breakfast, lunch, and dinner crafted for every craving.",
      },
    },
    {
      title: "All Activities",
      image: "/images/all-activities.png",
      details: {
        title: "All-You-Can-Eat Dining",
        description:
          "Savor unlimited breakfast, lunch, and dinner crafted for every craving.",
      },
    },
    {
      title: "24 hours Support",
      image: "/images/24-hrs-support.webp",
      details: {
        title: "All-You-Can-Eat Dining",
        description:
          "Savor unlimited breakfast, lunch, and dinner crafted for every craving.",
      },
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Mobile Sidebar - Always render but only show on mobile */}
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* Header */}
      <div className="bg-white shadow-sm">
        <MainNavbarV2
          stickyShowsNavLinks={false}
          stickyByDefault={true}
          showFiltersButton={true}
          hideCta
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        />
      </div>
      {/* Main Content - 70-30 Split Layout */}
      <main className="relative w-full">
        {/* Background Texture */}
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

        {/* Main Split Section */}
        <div
          className={cn(
            "listings-main-container relative",
            isMobile && "listings-main-container--mobile"
          )}
        >
          {/* Left Section - 70% desktop / 100% mobile with independent scrolling */}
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
              {/* Search Results Header */}
              <div
                className={cn(
                  "mb-4 flex",
                  isMobile
                    ? "flex-col gap-1"
                    : "items-center justify-between gap-4"
                )}
              >
                <p className="mb-0 text-search-results">
                  Search results for{" "}
                  <span>
                    {adults + children} guest
                    {adults + children !== 1 ? "s" : ""}, {nights}{" "}
                    {nights === 1 ? "Night" : "Nights"}
                  </span>
                </p>

                <Checkbox
                  checked={showAllInclusive}
                  onChange={setShowAllInclusive}
                  normalText="Showing with "
                  boldText="All Inclusive Package"
                />
              </div>

              {/* Listings Container */}
              {loading ? (
                <LoadingSpinner message="Loading listings..." />
              ) : error ? (
                <div
                  className={cn(
                    "mx-auto flex flex-col items-center text-center",
                    isMobile ? "px-4 py-10" : "px-6 py-14"
                  )}
                >
                  <div
                    className={cn(
                      "relative mb-5 shrink-0",
                      isMobile ? "h-36 w-44" : "h-48 w-64"
                    )}
                  >
                    <Image
                      src="/images/faq/no-result-found.svg"
                      alt="No listings available"
                      fill
                      className="object-contain"
                      priority={false}
                      sizes="50vw"
                    />
                  </div>
                  <h3
                    className={cn(
                      "font-semibold text-brand-black",
                      isMobile ? "mb-2 text-lg" : "mb-3 text-2xl"
                    )}
                  >
                    Your perfect stay is just one refresh away
                  </h3>
                  <p
                    className={cn(
                      "text-neutral-600",
                      isMobile
                        ? "mb-4 max-w-xs text-sm"
                        : "mb-5 max-w-lg text-base"
                    )}
                  >
                    We could not load cabins right now. Please refresh listings
                    to continue your booking journey.
                  </p>
                  <button
                    onClick={() => {
                      if (checkIn && checkOut) {
                        fetchListings({
                          checkIn,
                          checkOut,
                          adults,
                          children,
                          pets,
                        });
                      }
                    }}
                    className={cn(
                      "rounded-lg bg-brand-orange text-white transition-opacity hover:opacity-90",
                      isMobile ? "px-4 py-2 text-sm" : "px-5 py-2.5 text-base"
                    )}
                  >
                    Refresh Listings
                  </button>
                </div>
              ) : listings.length === 0 ? (
                <div
                  className={cn(
                    "mx-auto flex flex-col items-center text-center",
                    isMobile ? "px-4 py-10" : "px-6 py-14"
                  )}
                >
                  <div
                    className={cn(
                      "relative mb-5 shrink-0",
                      isMobile ? "h-36 w-44" : "h-48 w-64"
                    )}
                  >
                    <Image
                      src="/images/faq/no-result-found.svg"
                      alt="No listings found"
                      fill
                      className="object-contain"
                      priority={false}
                      sizes="50vw"
                    />
                  </div>
                  <h3
                    className={cn(
                      "font-semibold text-brand-black",
                      isMobile ? "mb-2 text-lg" : "mb-3 text-2xl"
                    )}
                  >
                    No stays match this trip yet
                  </h3>
                  <p
                    className={cn(
                      "text-neutral-600",
                      isMobile ? "max-w-xs text-sm" : "max-w-lg text-base"
                    )}
                  >
                    Try adjusting dates, guest count, or filters to unlock more
                    all-inclusive cabin options.
                  </p>
                </div>
              ) : (
                <div className={isMobile ? "space-y-4" : "space-y-6"}>
                  {listings.map((listing) => (
                    <ListingCard
                      key={listing.id}
                      {...listing}
                      policy={listing.policy}
                      nights={nights}
                      onBookNow={handleBookNow}
                      isMobile={isMobile}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Section - 30% with normal scrolling (hidden on mobile) */}
          {!isMobile && (
            <div className="listings-right-section ml-50 mt-12">
              <div className="space-y-6">
                {/* Booking Summary Card */}
                <BookingSummary
                  checkIn={checkIn}
                  checkOut={checkOut}
                  nights={nights}
                  guestCount={adults + children}
                  listings={listings.map((listing) => ({
                    id: listing.id,
                    title: listing.title,
                    capacity: listing.capacity,
                    units: listing.units,
                    policy: listing.policy,
                  }))}
                  onProceedToPayment={() => {
                    const currentQueryString = searchParams.toString();
                    router.push(
                      currentQueryString
                        ? `/checkout-page?${currentQueryString}`
                        : "/checkout-page"
                    );
                  }}
                />

                {showAllInclusive && (
                  <WhatsIncludedSection items={whatsIncludedData} />
                )}
              </div>
            </div>
          )}
        </div>

        {/* Scenic Footer Block - Newsletter & Footer */}
        <ScenicFooterBlock />
      </main>

      {/* Mobile sticky bottom: BookingSummary when cart has items, WhatsIncluded otherwise */}
      {isMobile && hasCartItems ? (
        <BookingSummary
          checkIn={checkIn}
          checkOut={checkOut}
          nights={nights}
          guestCount={adults + children}
          listings={listings.map((listing) => ({
            id: listing.id,
            title: listing.title,
            capacity: listing.capacity,
            units: listing.units,
            policy: listing.policy,
          }))}
          isMobile
          onProceedToPayment={() => {
            const currentQueryString = searchParams.toString();
            router.push(
              currentQueryString
                ? `/checkout-page?${currentQueryString}`
                : "/checkout-page"
            );
          }}
        />
      ) : (
        isMobile &&
        showAllInclusive && (
          <WhatsIncludedSection items={whatsIncludedData} isMobile />
        )
      )}
    </div>
  );
}

export default function ListingsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white font-syne">
          {" "}
          <LoadingSpinner message="Loading listings..." />
        </div>
      }
    >
      <ListingsPageContent />
    </Suspense>
  );
}
