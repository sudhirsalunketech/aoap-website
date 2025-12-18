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

import styles from "./page.module.scss";

type CartItem = {
  id: number;
  title: string;
  image: string;
  capacity: number;
  price: number;
};

function ListingsPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = useTranslations("Listings");

  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [guestCount] = useState(16); // Default guest count
  const [showAllInclusive, setShowAllInclusive] = useState(false);
  const [adults, setAdults] = useState(14);
  const [children, setChildren] = useState(2);
  const [pets, setPets] = useState(0);
  const [listings, setListings] = useState<ProductPricing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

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

  // Format dates for display
  const formattedCheckIn = checkIn
    ? format(parseISO(checkIn), "EEE, MMM d")
    : "Fri, Nov 7";
  const formattedCheckOut = checkOut
    ? format(parseISO(checkOut), "EEE, MMM d")
    : "Tue, Nov 10";

  // Cart handlers
  const handleBookNow = (listing: (typeof listings)[0]) => {
    const cartItem: CartItem = {
      id: listing.id,
      title: listing.title,
      image: listing.images[0],
      capacity: listing.capacity,
      price: listing.price,
    };
    setCart((prev) => [...prev, cartItem]);
  };

  const handleRemoveFromCart = (id: number) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Calculate total capacity and remaining guests
  const totalCapacity = cart.reduce((sum, item) => sum + item.capacity, 0);
  const remainingGuests = Math.max(0, guestCount - totalCapacity);
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  const whatsIncluded = [
    {
      title: "Food and Beverage",
      image: "/images/food-and-baverages.png",
    },
    {
      title: "Accommodation",
      image: "/images/accomodation.png",
    },
    {
      title: "Transportation",
      image: "/images/transportation.png",
    },
    {
      title: "Adventure Planner",
      image: "/images/adventure-planner.png",
    },
    {
      title: "All Activities",
      image: "/images/all-activities.png",
    },
    {
      title: "24 hours Support",
      image: "/images/24-hrs-support.png",
    },
  ];

  return (
    <div className="min-h-screen bg-white font-syne">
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
                      onBookNow={() => handleBookNow(listing)}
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
              <div className="booking-summary-card">
                <p className="booking-summary-card__title">
                  {t("bookingSummary")}
                </p>
                {cart.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-8">
                    <Image
                      src="/images/svg/empty-cart.svg"
                      alt="No Content"
                      width={55}
                      height={49}
                      style={{ width: "3.4375rem", height: "3.0625rem" }}
                    />
                    <p className="booking-summary-card__no-content-text">
                      {t("noAccommodationsAdded")}
                    </p>
                  </div>
                ) : (
                  <div className="px-4 pb-4">
                    {/* Dates and Guests */}
                    <div
                      className={`${styles.bookingSummaryGuestsSection} flex justify-between items-center mb-4`}
                    >
                      <div className="flex flex-col flex-1">
                        <p
                          className={`${styles.bookingSummaryGuestsSectionItem} py-1 px-3 flex items-center justify-between`}
                        >
                          <span>
                            <span>{formattedCheckIn}</span>
                            {" - "}
                            <span>{formattedCheckOut}</span>
                          </span>
                          <span>
                            {nights} {nights === 1 ? "Night" : "Nights"}
                          </span>
                        </p>
                        <div
                          className={`${styles.bookingSummaryGuestsSectionGuestCount} text-center py-1 px-2 `}
                        >
                          <p className="">
                            {guestCount === 1
                              ? t("forGuest", { count: guestCount })
                              : t("forGuests", { count: guestCount })}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Cart Items */}
                    <div className="space-y-4 mb-4">
                      {cart.map((item) => (
                        <React.Fragment key={item.id}>
                          <div key={item.id} className={styles.cartItem}>
                            <div className={styles.cartItemImage}>
                              <Image
                                src={item.image}
                                alt={item.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                            <div className={styles.cartItemContent}>
                              <div className={styles.cartItemHeader}>
                                <h4 className={styles.cartItemTitle}>
                                  {item.title}
                                </h4>
                                <span className={styles.cartItemPrice}>
                                  $
                                  {item.price.toLocaleString("en-US", {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                  })}
                                </span>
                              </div>
                              <div className={styles.cartItemCapacity}>
                                <Image
                                  src="/icons/groups-cart.svg"
                                  alt={t("capacity")}
                                  width={20}
                                  height={20}
                                  className={styles.cartItemCapacityIcon}
                                  unoptimized
                                />
                                <span className={styles.cartItemCapacityText}>
                                  {item.capacity}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className={styles.cartItemActions}>
                            <button
                              className={styles.cartItemActionButton}
                              aria-label={t("edit")}
                            >
                              <Image
                                src="/icons/edit-cart.svg"
                                alt={t("edit")}
                                width={16}
                                height={16}
                                className={styles.cartItemEditIcon}
                                unoptimized
                              />
                            </button>
                            <div className={styles.cartItemDivider}></div>
                            <button
                              className={styles.cartItemActionButton}
                              onClick={() => handleRemoveFromCart(item.id)}
                              aria-label={t("delete")}
                            >
                              <Image
                                src="/icons/delete-cart.svg"
                                alt={t("delete")}
                                width={16}
                                height={16}
                                className={styles.cartItemDeleteIcon}
                                unoptimized
                              />
                            </button>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>

                    {/* Warning Message */}
                    {remainingGuests > 0 && (
                      <div className="mb-4 p-3 additional-accommodation-required-container flex items-start gap-2">
                        <svg
                          width="20"
                          height="20"
                          viewBox="0 0 20 20"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                          className="flex-shrink-0 mt-0.5"
                        >
                          <path
                            d="M10 18.3333C14.6024 18.3333 18.3333 14.6024 18.3333 10C18.3333 5.39763 14.6024 1.66667 10 1.66667C5.39763 1.66667 1.66667 5.39763 1.66667 10C1.66667 14.6024 5.39763 18.3333 10 18.3333Z"
                            stroke="#EF4444"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M10 6.66667V10M10 13.3333H10.0083"
                            stroke="#EF4444"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <p className="text-sm text-gray-800 additional-accommodation-required-text">
                          Additional Accommodation required for&nbsp;
                          <span>{remainingGuests} Remaining guests.</span>
                        </p>
                      </div>
                    )}

                    {/* Checkbox for remaining guests */}
                    {remainingGuests > 0 && (
                      <div className="mb-4 flex items-start gap-2">
                        <input
                          type="checkbox"
                          id="skip-remaining"
                          className="w-4 h-4 rounded border-gray-300"
                        />
                        <label
                          htmlFor="skip-remaining"
                          className="text-sm text-gray-700 cursor-pointer"
                        >
                          {t("skipRemainingGuests", { count: remainingGuests })}
                        </label>
                      </div>
                    )}

                    {/* Financial Summary */}
                    <div className="border-t border-gray-200 pt-4 mb-4 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">
                          {t("subtotal")}
                        </span>
                        <span className="text-sm font-semibold text-gray-900">
                          $
                          {totalPrice.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-base font-semibold text-gray-900">
                          {t("totalAmount")}
                        </span>
                        <span className="text-base font-semibold text-gray-900">
                          $
                          {totalPrice.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </span>
                      </div>
                    </div>

                    {/* Proceed to Payment Button */}
                    <div className="flex justify-center justify-center mb-5">
                      <button
                        type="button"
                        onClick={() => {
                          // Navigate to addons page with cart data
                          const cartParams = new URLSearchParams();
                          if (checkIn) cartParams.set("checkIn", checkIn);
                          if (checkOut) cartParams.set("checkOut", checkOut);
                          router.push(`/addons?${cartParams.toString()}`);
                        }}
                        className="filter-apply-button"
                      >
                        <span>Proceed to Payment</span>
                        <div className="filter-apply-button-icon">
                          <Image
                            src="/icons/orange-circle-arrow.svg"
                            alt="Arrow in circle"
                            width={28}
                            height={28}
                            className="w-7 h-7"
                            unoptimized
                          />
                        </div>
                      </button>
                    </div>

                    {/* Share Cart */}
                    <div className="flex items-center justify-center gap-2 text-sm cursor-pointer">
                      <span className="share-cart-text">{t("shareCart")}</span>
                      <div className="share-icon-container">
                        <Image
                          src="/images/svg/share.svg"
                          alt="Share Cart"
                          width={18}
                          height={18}
                          className="w-4 h-4"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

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
