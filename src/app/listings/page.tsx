"use client";

import ArrowCircleRight from "@/components/icons/ArrowCircleRight";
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
import { Link, useRouter } from "@/i18n/navigation";  
import { cn } from "@/lib/utils";
import { format, parseISO } from "date-fns";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { Suspense, useEffect, useState } from "react";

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
  const isMobile = useMobile();
  const checkIn = searchParams.get("checkIn");
  const checkOut = searchParams.get("checkOut");
  const [dateRange, setDateRange] = useState<DateRange | undefined>(undefined);
  const [isWhatsIncludedExpanded, setIsWhatsIncludedExpanded] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [guestCount, setGuestCount] = useState(16); // Default guest count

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
                  <ListingCard
                    key={listing.id}
                    {...listing}
                    nights={nights}
                    onBookNow={() => handleBookNow(listing)}
                  />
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
                      No Accommodations Added
                    </p>
                  </div>
                ) : (
                  <div className="px-4 pb-4">
                    {/* Dates and Guests */}
                    <div className="flex justify-between items-center mb-4">
                      <div className="flex flex-col">
                        <span className="text-sm text-gray-600">
                          {formattedCheckIn} - {formattedCheckOut}
                        </span>
                        <span className="text-sm text-gray-600">
                          {nights} Nights
                        </span>
                      </div>
                    </div>
                    <div className="mb-4">
                      <span className="text-sm font-medium text-gray-900">
                        For {guestCount} Guests
                      </span>
                    </div>

                    {/* Cart Items */}
                    <div className="space-y-4 mb-4">
                      {cart.map((item) => (
                        <div
                          key={item.id}
                          className="flex gap-3 p-3 border border-gray-200 rounded-lg"
                        >
                          <div className="relative w-20 h-20 flex-shrink-0 rounded overflow-hidden">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-gray-900 mb-1 truncate">
                              {item.title}
                            </h4>
                            <div className="flex items-center gap-1 mb-2">
                              <Image
                                src="/icons/groups.svg"
                                alt="Capacity"
                                width={14}
                                height={14}
                                className="w-3.5 h-3.5"
                                unoptimized
                              />
                              <span className="text-xs text-gray-600">
                                {item.capacity}
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span
                                className="text-sm font-semibold"
                                style={{ color: "#F5A039" }}
                              >
                                $
                                {item.price.toLocaleString("en-US", {
                                  minimumFractionDigits: 2,
                                  maximumFractionDigits: 2,
                                })}
                              </span>
                              <div className="flex items-center gap-2">
                                <button
                                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                                  aria-label="Edit"
                                >
                                  <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M11.3333 2.00001C11.5084 1.82491 11.7163 1.68601 11.9447 1.5913C12.1731 1.49659 12.4173 1.44775 12.6667 1.44775C12.916 1.44775 13.1602 1.49659 13.3886 1.5913C13.617 1.68601 13.8249 1.82491 14 2.00001C14.1751 2.1751 14.314 2.38305 14.4087 2.61143C14.5034 2.83981 14.5522 3.08403 14.5522 3.33334C14.5522 3.58265 14.5034 3.82687 14.4087 4.05525C14.314 4.28363 14.1751 4.49158 14 4.66668L5.00001 13.6667L1.33334 14.6667L2.33334 11L11.3333 2.00001Z"
                                      stroke="currentColor"
                                      strokeWidth="1.5"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </button>
                                <button
                                  className="p-1 hover:bg-gray-100 rounded transition-colors"
                                  onClick={() => handleRemoveFromCart(item.id)}
                                  aria-label="Delete"
                                >
                                  <svg
                                    width="16"
                                    height="16"
                                    viewBox="0 0 16 16"
                                    fill="none"
                                    xmlns="http://www.w3.org/2000/svg"
                                  >
                                    <path
                                      d="M2 4H14M12.6667 4V13.3333C12.6667 13.687 12.5262 14.0261 12.2761 14.2761C12.0261 14.5262 11.687 14.6667 11.3333 14.6667H4.66667C4.31305 14.6667 3.97391 14.5262 3.72386 14.2761C3.47381 14.0261 3.33334 13.687 3.33334 13.3333V4M5.33334 4V2.66667C5.33334 2.31305 5.47381 1.97391 5.72386 1.72386C5.97391 1.47381 6.31305 1.33334 6.66667 1.33334H9.33334C9.68696 1.33334 10.0261 1.47381 10.2761 1.72386C10.5262 1.97391 10.6667 2.31305 10.6667 2.66667V4"
                                      stroke="currentColor"
                                      strokeWidth="1.5"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                    />
                                  </svg>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Warning Message */}
                    {remainingGuests > 0 && (
                      <div className="mb-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-2">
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
                        <p className="text-sm text-gray-800">
                          Additional Accommodation Required For{" "}
                          {remainingGuests} Remaining Guest
                          {remainingGuests !== 1 ? "s" : ""}.
                        </p>
                      </div>
                    )}

                    {/* Checkbox for remaining guests */}
                    {remainingGuests > 0 && (
                      <div className="mb-4 flex items-center gap-2">
                        <input
                          type="checkbox"
                          id="skip-remaining"
                          className="w-4 h-4 rounded border-gray-300"
                        />
                        <label
                          htmlFor="skip-remaining"
                          className="text-sm text-gray-700 cursor-pointer"
                        >
                          I don't want to book for remaining ({remainingGuests})
                          guests
                        </label>
                      </div>
                    )}

                    {/* Financial Summary */}
                    <div className="border-t border-gray-200 pt-4 mb-4 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Subtotal</span>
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
                          Total Amount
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
                    <button
                      className="w-full py-3 px-4 rounded-lg text-white font-medium flex items-center justify-center gap-2 transition-opacity hover:opacity-90 mb-4"
                      style={{ backgroundColor: "#F5A039" }}
                      onClick={() => {
                        // Navigate to addons page with cart data
                        const cartParams = new URLSearchParams();
                        if (checkIn) cartParams.set("checkIn", checkIn);
                        if (checkOut) cartParams.set("checkOut", checkOut);
                        router.push(`/addons?${cartParams.toString()}`);
                      }}
                    >
                      <span>Proceed to Payment</span>
                      <ArrowCircleRight
                        width={20}
                        height={20}
                        className="text-white"
                      />
                    </button>

                    {/* Share Cart */}
                    <div
                      className="flex items-center justify-center gap-2 text-sm cursor-pointer transition-colors"
                      style={{ color: "#F5A039" }}
                    >
                      <span>Share this Cart</span>
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 18 18"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M13.5 12.06C13.1475 12.06 12.825 12.18 12.5625 12.375L6.6825 8.5275C6.72 8.3475 6.75 8.1675 6.75 7.98C6.75 7.7925 6.72 7.6125 6.6825 7.4325L12.495 3.615C12.7725 3.825 13.1175 3.96 13.5 3.96C14.4975 3.96 15.3 3.1575 15.3 2.16C15.3 1.1625 14.4975 0.36 13.5 0.36C12.5025 0.36 11.7 1.1625 11.7 2.16C11.7 2.3475 11.73 2.5275 11.7675 2.7075L5.955 6.525C5.6775 6.315 5.3325 6.18 4.95 6.18C3.9525 6.18 3.15 6.9825 3.15 7.98C3.15 8.9775 3.9525 9.78 4.95 9.78C5.3325 9.78 5.6775 9.645 5.955 9.435L11.835 13.2825C11.7975 13.455 11.775 13.635 11.775 13.815C11.775 14.7825 12.5325 15.54 13.5 15.54C14.4675 15.54 15.225 14.7825 15.225 13.815C15.225 12.8475 14.4675 12.09 13.5 12.09V12.06Z"
                          fill="currentColor"
                        />
                      </svg>
                    </div>
                  </div>
                )}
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
