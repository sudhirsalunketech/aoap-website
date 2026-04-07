"use client";

import GuestSelector from "@/components/common/GuestSelector";
import AddGuests from "@/components/ui/AddGuests";
import BookingCalendar, { DateRange } from "@/components/ui/BookingCalendar";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Settings2 } from "lucide-react";
import LoginButton from "./LoginButton";

type Props = {
  isMobile?: boolean;
};

// Navigation links for the drawer
const navLinks = [
  { name: "Home", href: "/" },
  { name: "Cabins", href: "/cabins" },
  { name: "Activities", href: "/activities" },
  { name: "Amenities", href: "/amenities" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function HeaderBookingSection({ isMobile = false }: Props) {
  const [dateRange, setDateRange] = useState<DateRange>();
  const [adults, setAdults] = useState(0);
  const [children, setChildren] = useState(0);
  const [pets, setPets] = useState(0);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll for sticky header shadow
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when drawer is open
  useEffect(() => {
    if (isDrawerOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  return (
    <>
      <header
        className={`
          sticky top-0 z-50 w-full bg-white border-b border-gray-200
          transition-shadow duration-300
          ${isScrolled ? "shadow-md" : ""}
          px-4 md:px-8 lg:px-[80px]
          h-[70px] md:h-[94px]
        `}
      >
        <div className="mx-auto max-w-[1440px] px-2 md:px-6 py-3 md:py-4 flex items-center justify-between gap-4 lg:gap-20 h-full">
          {/* MOBILE: Hamburger Menu Button */}
          <button
            className="lg:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5"
            onClick={() => setIsDrawerOpen(true)}
            aria-label="Open navigation menu"
          >
            <span className="block w-6 h-0.5 bg-gray-800"></span>
            <span className="block w-6 h-0.5 bg-gray-800"></span>
            <span className="block w-6 h-0.5 bg-gray-800"></span>
          </button>

          {/* LOGO */}
          <div className="flex-shrink-0">
            <Image
              src="/images/AOA-icon-black-text-transparent.png"
              alt="AOA"
              width={120}
              height={36}
              priority
              className="w-[80px] md:w-[100px] lg:w-[120px] h-auto"
            />
          </div>

          {/* CENTER SEARCH PILL - Desktop Only (>1024px) */}
          <div className="hidden lg:flex items-center gap-6 px-6 py-3 min-w-[620px]">
            {/* DATE */}
            <div className="flex items-start gap-3">
              <BookingCalendar
                isMobile={false}
                onDateRangeChange={setDateRange}
              />
            </div>

            <div className="h-10 w-px bg-gray-200" />
            {/* GUESTS */}
            <div className="flex items-start gap-3 flex-1">
              <GuestSelector
                adults={adults}
                childrenCount={children}
                pets={pets}
                onAdultsChange={setAdults}
                onChildrenChange={setChildren}
                onPetsChange={setPets}
              >
                <AddGuests />
              </GuestSelector>
            </div>

            {/* SEARCH BUTTON */}
            <button className="h-11 w-11 rounded-full text-white flex items-center justify-center cursor-not-allowed">
              <Image
                src={"/icons/booking-widget/search-checkavailability.svg"}
                width={24}
                height={24}
                alt={""}
              />
            </button>

            <div className="flex gap-4 p-3 border border-1 rounded-full cursor-not-allowed">
              <Settings2
                aria-hidden
                className="shrink-0 text-brand-black"
                size={16}
                strokeWidth={1.5}
              />
              <span>Filters</span>
            </div>
          </div>

          {/* RIGHT ACTIONS */}
          <div className="flex items-center justify-end gap-2 md:gap-4">
            {/* Phone icon - hidden on mobile */}
            <Image
              src={"/icons/phone_in_talk.svg"}
              width={24}
              height={24}
              alt={"Call us"}
              className="cursor-not-allowed hidden md:block"
            />
            <LoginButton isLightNav={true} />
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer Overlay */}
      <div
        className={`
          fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 lg:hidden
          ${isDrawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
        onClick={() => setIsDrawerOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Navigation Drawer */}
      <nav
        className={`
          fixed top-0 left-0 h-full w-[280px] max-w-[80vw] bg-white z-[70] 
          transform transition-transform duration-300 ease-in-out lg:hidden
          shadow-xl
          ${isDrawerOpen ? "translate-x-0" : "-translate-x-full"}
        `}
        aria-label="Mobile navigation"
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <Image
            src="/images/AOA-icon-black-text-transparent.png"
            alt="AOA"
            width={100}
            height={30}
            priority
          />
          <button
            onClick={() => setIsDrawerOpen(false)}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
            aria-label="Close navigation menu"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <div className="py-4">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block px-6 py-3 text-gray-800 hover:bg-gray-100 font-medium transition-colors"
              onClick={() => setIsDrawerOpen(false)}
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Booking Section in Drawer */}
        <div className="px-4 py-4 border-t border-gray-200">
          <p className="text-sm font-semibold text-gray-600 mb-3">
            Plan Your Stay
          </p>
          <div className="space-y-3">
            <BookingCalendar isMobile={true} onDateRangeChange={setDateRange} />
            <GuestSelector
              adults={adults}
              childrenCount={children}
              pets={pets}
              onAdultsChange={setAdults}
              onChildrenChange={setChildren}
              onPetsChange={setPets}
            >
              <AddGuests />
            </GuestSelector>
          </div>
        </div>

        {/* Contact in Drawer */}
        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-gray-50">
          <a
            href="tel:+1234567890"
            className="flex items-center gap-3 text-gray-700 hover:text-gray-900"
          >
            <Image
              src={"/icons/phone_in_talk.svg"}
              width={20}
              height={20}
              alt={""}
            />
            <span className="text-sm font-medium">Call Us</span>
          </a>
        </div>
      </nav>
    </>
  );
}
