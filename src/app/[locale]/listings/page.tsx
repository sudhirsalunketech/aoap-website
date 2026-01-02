"use client";

import Checkbox from "@/components/common/form-fields/Checkbox";
import LoadingSpinner from "@/components/common/LoadingSpinner";
import NoRecordsFound from "@/components/common/NoRecordsFound";
import WhatsIncludedSection from "@/components/common/WhatsIncludedSection";
import WhiteHeader from "@/components/common/WhiteHeader";
import ArrowCircleRight from "@/components/icons/ArrowCircleRight";
import { DateRange } from "@/components/ui/BookingCalendar";
import ListingCard from "@/components/ui/ListingCard";
import { useRouter } from "@/i18n/navigation";
import {
  fetchBulkProductPricing,
  mapApiResponseToProductPricing,
  ProductPricing,
} from "@/lib/api/catalogs";
import { format, parseISO } from "date-fns";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  addToCartThunk,
  fetchCartItemsThunk,
  selectCartId,
} from "@/store/features/cartSlice";
import { BookingData } from "@/components/common/BookNowPopup";
import BookingSummary from "@/components/common/BookingSummary";

import styles from "./page.module.scss";

function ListingsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = useTranslations("Listings");
  const dispatch = useAppDispatch();
  const cartId = useAppSelector(selectCartId);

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
      const numberOfGuests = params.adults + params.children + params.pets;
      const response = await fetchBulkProductPricing({
        startDate: params.checkIn,
        endDate: params.checkOut,
        numberOfGuests,
        page: 1,
        limit: 10,
      });
      // Map API response to ProductPricing format and filter out null values
      const mappedListings = (response.data || [])
        .map(mapApiResponseToProductPricing)
        .filter((listing): listing is ProductPricing => listing !== null);
      console.log(response.data);
      setListings(mappedListings);
    } catch (err) {
      console.error("Error fetching listings:", err);
      setError("Failed to load listings. Please try again.");
      setListings([]);
    } finally {
      setLoading(false);
    }
  };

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
      image: "/images/24-hrs-support.png",
      details: {
        title: "All-You-Can-Eat Dining",
        description:
          "Savor unlimited breakfast, lunch, and dinner crafted for every craving.",
      },
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <WhiteHeader
        checkIn={checkIn}
        checkOut={checkOut}
        guestCount={guestCount}
        nights={nights}
        dateRange={dateRange}
        adults={adults}
        childrenCount={children}
        pets={pets}
        onDateRangeChange={handleDateRangeChange}
        onAdultsChange={handleAdultsChange}
        onChildrenChange={handleChildrenChange}
        onPetsChange={handlePetsChange}
      />
      {/* Main Content - 70-30 Split Layout */}
      <main className="relative w-full">
        {/* Background Texture */}
        <section className="absolute inset-0" style={{ minHeight: "100%" }}>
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
        <div className="listings-main-container relative">
          {/* Left Section - 70% with independent scrolling */}
          <div className="listings-left-section">
            <div className="listings-scroll-container mt-12">
              {/* Search Results Header */}
              <div className="flex items-center gap-4 justify-between mb-4">
                <p className="mb-0 text-search-results">
                  Search results for{" "}
                  <span>
                    {adults + children + pets} guest
                    {adults + children + pets !== 1 ? "s" : ""}, {nights}{" "}
                    {nights === 1 ? "night" : "nights"}
                  </span>
                </p>
                {/* <Checkbox
                  checked={showAllInclusive}
                  onChange={setShowAllInclusive}
                  normalText="Showing with "
                  boldText="All Inclusive Package"
                /> */}
              </div>

              {/* Listings Container */}
              {loading ? (
                <LoadingSpinner message="Loading listings..." />
              ) : error ? (
                <div className="py-12 text-center">
                  <p className="text-red-600 mb-4">{error}</p>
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
                    className="px-4 py-2 bg-[#F5A039] text-white rounded-lg hover:opacity-90 transition-opacity"
                  >
                    Retry
                  </button>
                </div>
              ) : listings.length === 0 ? (
                <NoRecordsFound message="No listings found for your search criteria" />
              ) : (
                <div className="space-y-6">
                  {listings.map((listing) => (
                    <ListingCard
                      key={listing.id}
                      {...listing}
                      nights={nights}
                      onBookNow={handleBookNow}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Section - 30% with normal scrolling */}
          <div className="listings-right-section ml-50 mt-12">
            <div className="space-y-6">
              {/* Booking Summary Card */}
              <BookingSummary
                checkIn={checkIn}
                checkOut={checkOut}
                nights={nights}
                guestCount={adults + children + pets}
                listings={listings.map((listing) => ({
                  id: listing.id,
                  title: listing.title,
                  capacity: listing.capacity,
                  units: listing.units,
                }))}
                onProceedToPayment={() => {
                  const cartParams = new URLSearchParams();
                  if (checkIn) cartParams.set("checkIn", checkIn);
                  if (checkOut) cartParams.set("checkOut", checkOut);
                  router.push(`/addons?${cartParams.toString()}`);
                }}
              />

              {showAllInclusive && (
                <WhatsIncludedSection items={whatsIncluded} />
              )}
            </div>
          </div>
        </div>

        {/* Additional Sections Below - These scroll normally */}
        <div className="relative">
          {/* Promotional Banner */}
          {/* <section className="relative w-full h-96 my-12">
            <div className="relative w-full h-full">
              <Image
                src="/images/let-the-adventure-begin.png"
                alt="Let The Adventure Begin!"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <h2
                  className="text-6xl font-bold text-white"
                  style={{ fontFamily: "cursive" }}
                >
                  Let The Adventure Begin!
                </h2>
              </div>
            </div>
          </section> */}

          {/* Newsletter Section */}
          {/* <NewsletterSection /> */}

          {/* Footer */}
          {/* <Footer /> */}
        </div>
      </main>
    </div>
  );
}

export default function ListingsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white font-syne">Loading...</div>
      }
    >
      <ListingsPageContent />
    </Suspense>
  );
}
