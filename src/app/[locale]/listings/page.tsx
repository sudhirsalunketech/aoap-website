"use client";

import ArrowDropDown from "@/components/icons/ArrowDropDown";
import CalendarIcon from "@/components/icons/CalendarIcon";
import ChevronDown from "@/components/icons/ChevronDown";
import FilterIcon from "@/components/icons/FilterIcon";
import PersonIcon from "@/components/icons/PersonIcon";
import TelephoneIcon from "@/components/icons/TelephoneIcon";
import UserGroupIcon from "@/components/icons/UserGroupIcon";
import BookingCalendar, { DateRange } from "@/components/ui/BookingCalendar";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Footer from "@/components/ui/Footer";
import ListingCard from "@/components/ui/ListingCard";
import Logo from "@/components/ui/Logo";
import NewsletterSection from "@/components/ui/NewsletterSection";
import { useMobile } from "@/hooks/useMobile";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import { parseISO } from "date-fns";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";

function ListingsPageContent() {
  const searchParams = useSearchParams();
  const isMobile = useMobile();
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [isWhatsIncludedExpanded, setIsWhatsIncludedExpanded] = useState(false);

  // Initialize date range from query params
  useEffect(() => {
    if (checkIn && checkOut) {
      try {
        const from = parseISO(checkIn);
        const to = parseISO(checkOut);
        setDateRange({ from, to });
      } catch (e) {
        // Invalid dates, keep undefined
      }
    }
  }, [checkIn, checkOut]);

  // Calculate nights
  let nights = 3; // Default
  if (checkIn && checkOut) {
    try {
      const start = parseISO(checkIn);
      const end = parseISO(checkOut);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    } catch (e) {
      // Keep default
    }
  }

  // Sample listing data - replace with real data later
  const listings = [
    {
      id: 1,
      title: "Blue Duplex D Cabins",
      images: [
        "/images/0fe6784c31d28f5ebba85eb2d946e84d4f7ca4ac.jpg",
        "/images/0fe6784c31d28f5ebba85eb2d946e84d4f7ca4ac.jpg", // Add more images for slider
      ],
      rating: 4.9,
      reviews: 32,
      capacity: 4,
      description:
        "Discover the perfect blend of relaxation and convenience in our Blue Duplex Cabins. Ideal for families or groups, each unit offers a...",
      features: "1 King Size Bed • 1 Bedroom • 10+ Amenities",
      price: 6669.0,
      originalPrice: 7410.0,
      discount: 10,
      availability: 20,
      tags: ["POPULAR", "GUEST'S FAVOURITE"],
      allInclusive: true,
    },
    {
      id: 2,
      title: "Trackside Cabin A7 (Accessible)",
      images: [
        "/images/288863031f89ca32ab9284a2979e9b0fbaacccbb.jpg",
        "/images/288863031f89ca32ab9284a2979e9b0fbaacccbb.jpg",
      ],
      rating: 4.8,
      reviews: 24,
      capacity: 2,
      description:
        "Accessible cabin with modern amenities, located trackside for easy access to all activities.",
      features: "1 King Size Bed • 1 Bedroom • 10+ Amenities",
      price: 6669.0,
      originalPrice: 7410.0,
      discount: 10,
      availability: 5,
      tags: [],
      allInclusive: true,
    },
    {
      id: 3,
      title: "Trackside Bunk House",
      images: [
        "/images/32a9744bc25206764bc6430f01c74ea6a28c34ca.jpg",
        "/images/32a9744bc25206764bc6430f01c74ea6a28c34ca.jpg",
      ],
      rating: 4.7,
      reviews: 18,
      capacity: 12,
      description:
        "Cabin A1 is a bunkhouse with 6 bunk beds: twin mattresses on top, full size on the bottom. This cabin does not have a private restro...",
      features: "6 Bunkbeds • 2 Bedrooms • 10+ Amenities",
      price: 6669.0,
      originalPrice: 7410.0,
      discount: 10,
      availability: 1,
      tags: ["POPULAR"],
      allInclusive: true,
    },
    {
      id: 4,
      title: "Modern Cabin Suite",
      images: [
        "/images/6ae290696d1583e4242c002b6a140cd3a803ff9d.jpg",
        "/images/6ae290696d1583e4242c002b6a140cd3a803ff9d.jpg",
      ],
      rating: 4.9,
      reviews: 45,
      capacity: 4,
      description:
        "Contemporary design meets outdoor adventure in this fully-equipped modern cabin suite.",
      features: "1 King Size Bed • 1 Bedroom • 10+ Amenities",
      price: 6669.0,
      originalPrice: 7410.0,
      discount: 10,
      availability: 15,
      tags: ["GUEST'S FAVOURITE"],
      allInclusive: true,
    },
    {
      id: 5,
      title: "Riverside Cabin",
      images: [
        "/images/832ace25e9ae7096ade65d364f21a94c5a41a0c4.jpg",
        "/images/832ace25e9ae7096ade65d364f21a94c5a41a0c4.jpg",
      ],
      rating: 4.6,
      reviews: 28,
      capacity: 2,
      description:
        "Peaceful riverside location with stunning views and easy access to water activities.",
      features: "1 King Size Bed • 1 Bedroom • 10+ Amenities",
      price: 6669.0,
      originalPrice: 7410.0,
      discount: 10,
      availability: 8,
      tags: [],
      allInclusive: true,
    },
  ];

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
      <header className="white-header header-layout w-full">
        <div className="flex items-center gap-6 justify-between w-full">
          <div className="flex items-center">
            <Logo variant="dark" width={115} height={53} className="mr-16" />
            <nav className="flex items-center gap-10">
              <button
                className={cn(
                  "flex items-center transition-colors text-nav-label !text-[#1F1F1F]"
                )}
                style={{ gap: "0.75rem" }}
                aria-haspopup="true"
                aria-expanded={false}
              >
                Stays
                <ArrowDropDown
                  className={cn(
                    "transition-transform duration-150 text-current",
                    false ? "rotate-180" : ""
                  )}
                  aria-hidden="true"
                />
              </button>
              <button
                className={cn(
                  "flex items-center transition-colors text-nav-label !text-[#1F1F1F]"
                )}
                style={{ gap: "0.75rem" }}
                aria-haspopup="true"
                aria-expanded={false}
              >
                Amenities
                <ArrowDropDown
                  className={cn(
                    "transition-transform duration-150 text-current",
                    false ? "rotate-180" : ""
                  )}
                  aria-hidden="true"
                />
              </button>
              <button
                className={cn(
                  "flex items-center transition-colors text-nav-label !text-[#1F1F1F]"
                )}
                style={{ gap: "0.75rem" }}
                aria-haspopup="true"
                aria-expanded={false}
              >
                Adventure
                <ArrowDropDown
                  className={cn(
                    "transition-transform duration-150 text-current",
                    false ? "rotate-180" : ""
                  )}
                  aria-hidden="true"
                />
              </button>
              <button
                className={cn(
                  "flex items-center transition-colors text-nav-label !text-[#1F1F1F]"
                )}
                style={{ gap: "0.75rem" }}
                aria-haspopup="true"
                aria-expanded={false}
              >
                Group Bookings
                <ArrowDropDown
                  className={cn(
                    "transition-transform duration-150 text-current",
                    false ? "rotate-180" : ""
                  )}
                  aria-hidden="true"
                />
              </button>
              <button
                className={cn(
                  "flex items-center transition-colors text-nav-label !text-[#1F1F1F]"
                )}
                style={{ gap: "0.75rem" }}
                aria-haspopup="true"
                aria-expanded={false}
              >
                More
                <ArrowDropDown
                  className={cn(
                    "transition-transform duration-150 text-current",
                    false ? "rotate-180" : ""
                  )}
                  aria-hidden="true"
                />
              </button>
            </nav>
          </div>
          <div className="flex items-center gap-6">
            <TelephoneIcon width={12} height={12} />
            <div className="flex items-center gap-2">
              <PersonIcon width={14} height={14} />
              <span className="header-action-text">Login</span>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <span className="flex items-center gap-2">
                  <span className="header-action-text">EN</span>{" "}
                  <ChevronDown width={14} height={14} />
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>Language</DropdownMenuLabel>
                <DropdownMenuCheckboxItem
                  checked={true}
                  onCheckedChange={() => {}}
                >
                  English
                </DropdownMenuCheckboxItem>
                <DropdownMenuCheckboxItem
                  checked={false}
                  onCheckedChange={() => {}}
                >
                  Spanish
                </DropdownMenuCheckboxItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div className="flex items-center justify-center gap-4">
          <div className="booking-search-bar py-2 flex w-fit px-2">
            <div className="booking-search-calendar flex items-start gap-2 pt-1 pb-0.5 px-6 mr-4">
              <div>
                <CalendarIcon dark width={22} height={22} />
              </div>
              <div className="flex flex-col">
                <span className="booking-search-days-count">3 Nights</span>
                <span className="booking-search-date">Any Week</span>
              </div>
              <div className="w-[100px]"></div>
            </div>
            <div className="flex items-start gap-2 pt-1 pb-2">
              <div style={{ marginTop: "0.1rem" }}>
                <UserGroupIcon width={22} height={22} />
              </div>
              <div className="flex flex-col mr-12">
                <span className="booking-search-days-count">3 Nights</span>
                <span className="booking-search-date">Add Guests</span>
              </div>
              <div style={{ marginTop: "0.1rem" }}>
                <Image
                  src="/images/search-checkavailability.png"
                  alt="Check Availability"
                  width={30}
                  height={30}
                />
              </div>
            </div>
          </div>
          <div className="filter-button w-fit">
            <FilterIcon />
            <span className="filter-text">Filters</span>
          </div>
        </div>
      </header>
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
            <div className="listings-scroll-container">
              {/* Search Results Header */}
              {/* <div className="sticky top-0 bg-white/95 backdrop-blur-sm z-10 py-4 px-6 border-b">
                <h2 className="text-2xl font-semibold text-gray-900">
                  Search results for {16} guests, {nights} Nights
                </h2>
                <div className="mt-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" defaultChecked className="w-4 h-4" />
                    <span className="text-sm text-gray-700">
                      Showing with All Inclusive Package
                    </span>
                  </label>
                </div>
              </div> */}

              {/* Listings Container */}
              <div className="px-6 py-6 space-y-6">
                {listings.map((listing) => (
                  <ListingCard key={listing.id} {...listing} nights={nights} />
                ))}
              </div>
            </div>
          </div>

          {/* Right Section - 30% with normal scrolling */}
          <div className="listings-right-section">
            <div className="space-y-6 py-6">
              {/* Booking Summary Card */}
              <div className="booking-summary-card">
                <p className="booking-summary-card__title">Booking Summary</p>
                <div className="flex flex-col items-center justify-center">
                  <Image
                    src="/images/svg/empty-cart.svg"
                    alt="No Content"
                    width={55}
                    height={49}
                    style={{ width: "3.4375rem", height: "3.0625rem" }}
                  />
                  <p className="booking-summary-card__no-content-text">
                    No Accommodations Added
                  </p>
                </div>
              </div>

              <div className="whats-included-section">
                <div className="whats-included-section__header-container flex items-center justify-center flex-col">
                  <p className="whats-included-section__header-text">
                    What's Included
                  </p>
                  <Image
                    src="/images/svg/arrow-circle-down.svg"
                    alt="Arrow Circle Down"
                    width={19}
                    height={19}
                    className={cn(
                      "transition-transform duration-300 cursor-pointer",
                      isWhatsIncludedExpanded ? "rotate-180" : ""
                    )}
                    onClick={() =>
                      setIsWhatsIncludedExpanded(!isWhatsIncludedExpanded)
                    }
                  />
                </div>
                {isWhatsIncludedExpanded && (
                  <div className="whats-included-section__content">
                    <div className="whats-included-section__banner">
                      <span className="whats-included-section__star">★</span>
                      <span className="whats-included-section__banner-text">
                        YOUR VIP PACKAGE INCLUDES
                      </span>
                      <span className="whats-included-section__star">★</span>
                    </div>
                    <div className="whats-included-section__grid">
                      {whatsIncluded.map((item, index) => (
                        <div
                          key={index}
                          className="whats-included-section__card"
                        >
                          <div className="whats-included-section__card-image">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <p className="whats-included-section__card-text">
                            {item.title}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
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
