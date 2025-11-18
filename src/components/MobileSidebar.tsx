"use client";

import { X } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import ArrowDropDown from "./icons/ArrowDropDown";
import CalendarIcon from "./icons/CalendarIcon";
import ContactIcon from "./icons/ContactIcon";
import FAQsIcon from "./icons/FAQsIcon";
import MapsIcon from "./icons/MapsIcon";
import WaiverIcon from "./icons/WaiverIcon";
import CTAButton from "./ui/CTAButton";
import Logo from "./ui/Logo";

type MobileSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  const [expandedStays, setExpandedStays] = useState(false);
  const [expandedAmenities, setExpandedAmenities] = useState(false);
  const [expandedAdventure, setExpandedAdventure] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState(false);
  const [expandedMore, setExpandedMore] = useState(false);

  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full w-[85%] max-w-sm bg-white z-[70] flex flex-col overflow-y-auto transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ backgroundColor: "#F5F5F0" }}
      >
        {/* Header - Dark Brown */}
        <header
          className="flex items-center justify-between px-4 py-4"
          style={{ backgroundColor: "#785845" }}
        >
          {/* Spacer for alignment */}
          <div className="w-10" />

          {/* Logo - Centered */}
          <div className="flex flex-1 justify-center">
            <Logo variant="light" width={100} height={32} />
          </div>

          {/* Close Button */}
          <button onClick={onClose} className="p-2" aria-label="Close menu">
            <X className="h-6 w-6 text-white" />
          </button>
        </header>

        {/* Main Content Area - Light Beige */}
        <div
          className="flex-1 px-6 py-8"
          style={{ backgroundColor: "#F5F5F0" }}
        >
          {/* Navigation Links */}
          <nav className="space-y-6">
            <div>
              <button
                onClick={() => setExpandedStays(!expandedStays)}
                className="w-full flex items-center justify-between text-left py-2"
              >
                <span className="mobile-sidebar-menu-item">Stays</span>
                <ArrowDropDown
                  className={`transition-transform ${expandedStays ? "rotate-180" : ""}`}
                />
              </button>
              {expandedStays && (
                <div className="mt-2 space-y-2 w-full">
                  <a
                    href="#"
                    className="block text-gray-700 text-base py-1 w-full"
                  >
                    Cabins
                  </a>
                  <a
                    href="#"
                    className="block text-gray-700 text-base py-1 w-full"
                  >
                    RV Sites
                  </a>
                  <a
                    href="#"
                    className="block text-gray-700 text-base py-1 w-full"
                  >
                    Camping
                  </a>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => setExpandedAmenities(!expandedAmenities)}
                className="w-full flex items-center justify-between text-left py-2"
              >
                <span className="mobile-sidebar-menu-item">Amenities</span>
                <ArrowDropDown
                  className={`transition-transform ${expandedAmenities ? "rotate-180" : ""}`}
                />
              </button>
              {expandedAmenities && (
                <div className="mt-2 space-y-2 w-full">
                  <a
                    href="#"
                    className="block text-gray-700 text-base py-1 w-full"
                  >
                    Pools & Water Park
                  </a>
                  <a
                    href="#"
                    className="block text-gray-700 text-base py-1 w-full"
                  >
                    Dining Options
                  </a>
                  <a
                    href="#"
                    className="block text-gray-700 text-base py-1 w-full"
                  >
                    Spa & Wellness
                  </a>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => setExpandedAdventure(!expandedAdventure)}
                className="w-full flex items-center justify-between text-left py-2"
              >
                <span className="mobile-sidebar-menu-item">Adventure</span>
                <ArrowDropDown
                  className={`transition-transform ${expandedAdventure ? "rotate-180" : ""}`}
                />
              </button>
              {expandedAdventure && (
                <div className="mt-2 space-y-2 w-full">
                  <a
                    href="#"
                    className="block text-gray-700 text-base py-1 w-full"
                  >
                    Trail Rides
                  </a>
                  <a
                    href="#"
                    className="block text-gray-700 text-base py-1 w-full"
                  >
                    Zipline Course
                  </a>
                  <a
                    href="#"
                    className="block text-gray-700 text-base py-1 w-full"
                  >
                    ATV Rentals
                  </a>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => setExpandedGroups(!expandedGroups)}
                className="w-full flex items-center justify-between text-left py-2"
              >
                <span className="mobile-sidebar-menu-item">Group Bookings</span>
                <ArrowDropDown
                  className={`transition-transform ${expandedGroups ? "rotate-180" : ""}`}
                />
              </button>
              {expandedGroups && (
                <div className="mt-2 space-y-2 w-full">
                  <a
                    href="#"
                    className="block text-gray-700 text-base py-1 w-full"
                  >
                    Corporate Retreats
                  </a>
                  <a
                    href="#"
                    className="block text-gray-700 text-base py-1 w-full"
                  >
                    Family Reunions
                  </a>
                  <a
                    href="#"
                    className="block text-gray-700 text-base py-1 w-full"
                  >
                    School Trips
                  </a>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => setExpandedMore(!expandedMore)}
                className="w-full flex items-center justify-between text-left py-2"
              >
                <span className="mobile-sidebar-menu-item">More</span>
                <ArrowDropDown
                  className={`transition-transform ${expandedMore ? "rotate-180" : ""}`}
                />
              </button>
              {expandedMore && (
                <div className="mt-2 space-y-2 w-full">
                  <a
                    href="#"
                    className="block text-gray-700 text-base py-1 w-full"
                  >
                    Events Calendar
                  </a>
                  <a
                    href="#"
                    className="block text-gray-700 text-base py-1 w-full"
                  >
                    FAQs
                  </a>
                  <a
                    href="#"
                    className="block text-gray-700 text-base py-1 w-full"
                  >
                    Gift Cards
                  </a>
                </div>
              )}
            </div>
          </nav>
        </div>

        {/* Book My Experience Button - Sticky at bottom */}
        <div
          className="px-6 py-4 flex justify-center"
          style={{ backgroundColor: "#F5F5F0" }}
        >
          <CTAButton
            text="Book My Experience"
            bgColor="#EB8912"
            isMobile={false}
            icon={null}
            className="mobile-sidebar-cta-button w-full max-w-[250px] justify-center px-4 py-3"
            style={{ fontSize: "18px", fontWeight: 600 }}
            iconWrapperClassName="w-8 h-8"
          />
        </div>

        {/* Announcement Bar - Dark Gray */}
        <div
          className="flex items-center gap-2 overflow-hidden px-4 py-3"
          style={{ backgroundColor: "#494745" }}
        >
          {/* Megaphone Icon */}
          <Image
            src="/images/megaphone.gif"
            alt="Announcement"
            width={24}
            height={24}
            className="w-5 h-5 shrink-0"
            unoptimized
          />

          {/* Scrolling Announcements */}
          <div className="relative flex-1 overflow-hidden">
            <div className="flex items-center gap-4 text-white text-xs whitespace-nowrap animate-marquee">
              <span>All ATV Trails Open</span>
              <svg className="h-3 w-3" fill="white" viewBox="0 0 24 24">
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
                <path
                  d="M8 12l4-3 4 3"
                  fill="white"
                  transform="rotate(90 12 12)"
                />
              </svg>
              <span>Lazy River Open</span>
              <svg className="h-3 w-3" fill="white" viewBox="0 0 24 24">
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
                <path
                  d="M8 12l4-3 4 3"
                  fill="white"
                  transform="rotate(90 12 12)"
                />
              </svg>
              <span>Cabins 70% Booked</span>
              <svg className="h-3 w-3" fill="white" viewBox="0 0 24 24">
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  fill="none"
                  stroke="white"
                  strokeWidth="1"
                />
                <path
                  d="M8 12l4-3 4 3"
                  fill="white"
                  transform="rotate(90 12 12)"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Footer Navigation - Dark Brown */}
        <footer
          className="px-4 py-4 flex items-center justify-around"
          style={{ backgroundColor: "#785845" }}
        >
          {/* FAQs */}
          <a href="#" className="flex flex-col items-center gap-1">
            <FAQsIcon width={24} height={24} />
            <span className="text-[10px] font-medium" style={{ color: "#fff" }}>
              FAQS
            </span>
          </a>

          {/* MAPS */}
          <a href="#" className="flex flex-col items-center gap-1">
            <MapsIcon width={24} height={24} />
            <span className="text-[10px] font-medium" style={{ color: "#fff" }}>
              MAPS
            </span>
          </a>

          {/* CONTACT */}
          <a href="#" className="flex flex-col items-center gap-1">
            <ContactIcon width={24} height={24} />
            <span className="text-[10px] font-medium" style={{ color: "#fff" }}>
              CONTACT
            </span>
          </a>

          {/* EVENTS */}
          <a href="#" className="flex flex-col items-center gap-1">
            <CalendarIcon width={24} height={24} />
            <span className="text-[10px] font-medium" style={{ color: "#fff" }}>
              EVENTS
            </span>
          </a>

          {/* WAIVER */}
          <a href="#" className="flex flex-col items-center gap-1">
            <WaiverIcon width={24} height={24} />
            <span className="text-[10px] font-medium" style={{ color: "#fff" }}>
              WAIVER
            </span>
          </a>
        </footer>
      </aside>
    </>
  );
}
