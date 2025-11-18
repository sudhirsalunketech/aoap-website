"use client";

import BookingCalendar, { DateRange } from "@/components/ui/BookingCalendar";
import Footer from "@/components/ui/Footer";
import ListingCard from "@/components/ui/ListingCard";
import Logo from "@/components/ui/Logo";
import NewsletterSection from "@/components/ui/NewsletterSection";
import { useMobile } from "@/hooks/useMobile";
import { Link } from "@/i18n/navigation";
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
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-[1920px] mx-auto">
          {/* Top Navigation Bar */}
          <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
            {/* Logo */}
            <Link href="/" className="flex items-center">
              <Logo variant="black" width={120} height={32} />
            </Link>

            {/* Navigation Menu - Desktop */}
            <nav className="hidden md:flex items-center gap-10">
              <a
                href="#"
                className="text-gray-900 text-sm font-medium hover:text-[#F5A039]"
              >
                Stays
                <svg
                  className="inline-block ml-1 w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-900 text-sm font-medium hover:text-[#F5A039]"
              >
                Amenities
                <svg
                  className="inline-block ml-1 w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-900 text-sm font-medium hover:text-[#F5A039]"
              >
                Adventure
                <svg
                  className="inline-block ml-1 w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-900 text-sm font-medium hover:text-[#F5A039]"
              >
                Group Bookings
                <svg
                  className="inline-block ml-1 w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </a>
              <a
                href="#"
                className="text-gray-900 text-sm font-medium hover:text-[#F5A039]"
              >
                More
                <svg
                  className="inline-block ml-1 w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7 10l5 5 5-5z" />
                </svg>
              </a>
            </nav>

            {/* Login - Desktop */}
            <div className="hidden md:flex items-center gap-2">
              <span className="text-gray-900 text-xs font-normal">LOGIN</span>
              <Image
                src="/images/svg/person.svg"
                alt="User"
                width={20}
                height={20}
                className="w-5 h-5"
              />
              <svg
                className="w-3 h-3 text-gray-900"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M7 10l5 5 5-5z" />
              </svg>
            </div>
          </div>

          {/* Booking/Search Bar */}
          <div className="border-t border-gray-200 px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-between gap-4 max-w-[1400px] mx-auto">
              <div className="flex items-center gap-6">
                <span className="text-gray-900 text-sm font-medium">
                  {nights} NIGHT
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 text-sm">Any Week</span>
                  <svg
                    className="w-4 h-4 text-gray-600"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 10l5 5 5-5z" />
                  </svg>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-600 text-sm">NO. OF GUESTS</span>
                  <button className="text-gray-900 text-sm font-medium border-b border-gray-900">
                    Add Guests
                  </button>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button className="p-2 hover:bg-gray-100 rounded">
                  <svg
                    className="w-5 h-5 text-gray-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
                <button className="px-4 py-2 text-gray-900 text-sm font-medium border border-gray-300 rounded hover:bg-gray-50">
                  Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1920px] mx-auto">
        {/* Listings Section with Background */}
        <section className="relative w-full">
          {/* Background Image - Behind Listings Content */}
          <div className="absolute inset-0" style={{ minHeight: "100%" }}>
            <Image
              src="/images/background-texture.png"
              alt="Background"
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
          </div>

          <div className="relative z-10">
          {/* Right Column - Booking Summary */}
          <aside className="hidden lg:block w-80 shrink-0">
            <div className="sticky top-24 bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Booking Summary</h2>
              <p className="text-gray-500 text-sm mb-8">No Accommodations Added</p>

              {/* What's Included Section */}
              <div className="border-t border-gray-200 pt-6">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">What&apos;s Included?</h3>
                  <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <p className="text-gray-600 text-xs mb-4 uppercase tracking-wide">YOUR PACKAGE INCLUDES</p>
                <div className="grid grid-cols-3 gap-4">
                  {whatsIncluded.map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center">
                      <div className="w-16 h-16 mb-2 relative">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-contain"
                        />
                      </div>
                      <p className="text-gray-900 text-xs text-center font-medium">{item.title}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            </aside>

            {/* Right Column - Booking Summary & What's Included */}
            <aside className="hidden lg:block w-80 flex-shrink-0">
              <div className="space-y-6">
                {/* Booking Summary Card */}
                <div className="sticky top-24 bg-white border border-gray-200 rounded-lg p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">
                    Booking Summary
                  </h2>
                  <p className="text-gray-500 text-sm">
                    No Accommodations Added
                  </p>
                </div>

                {/* What's Included Section */}
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    What&apos;s Included?
                  </h3>
                  <p className="text-gray-600 text-xs mb-4 uppercase tracking-wide">
                    YOUR VIP PACKAGE INCLUDES
                  </p>
                  <div className="grid grid-cols-3 gap-4">
                    {whatsIncluded.map((item, idx) => (
                      <div key={idx} className="flex flex-col items-center">
                        <div className="w-16 h-16 mb-2 relative">
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            className="object-contain"
                          />
                        </div>
                        <p className="text-gray-900 text-xs text-center font-medium">
                          {item.title}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Promotional Banner */}
        <section className="relative w-full h-96 my-12">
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
        </section>

        {/* Newsletter Section */}
        <NewsletterSection />

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}

export default function ListingsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-gray-900">Loading...</div>
      </div>
    }>
      <ListingsPageContent />
    </Suspense>
  );
}
