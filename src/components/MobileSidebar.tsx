"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  X,
  ChevronDown,
  Phone,
  MapPin,
  Calendar,
  FileText,
  HelpCircle,
} from "lucide-react";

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
          {/* Hamburger/Close Button */}
          <button
            onClick={onClose}
            className="text-white p-2"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Logo - Centered */}
          <div className="flex-1 flex justify-center">
            <Image
              src="/AOA-icon-white-text-transparent.png"
              alt="America's Outdoor Adventure Park"
              width={240}
              height={100}
              className="h-auto w-auto max-w-[140px]"
              priority
              quality={100}
            />
          </div>

          {/* Spacer for alignment */}
          <div className="w-10" />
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
                className="w-full flex items-center justify-between text-left text-gray-900 text-lg font-medium py-2"
              >
                <span>Stays</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${expandedStays ? "rotate-180" : ""}`}
                />
              </button>
              {expandedStays && (
                <div className="pl-4 mt-2 space-y-2">
                  <a href="#" className="block text-gray-700 text-base py-1">
                    Cabins
                  </a>
                  <a href="#" className="block text-gray-700 text-base py-1">
                    RV Sites
                  </a>
                  <a href="#" className="block text-gray-700 text-base py-1">
                    Camping
                  </a>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => setExpandedAmenities(!expandedAmenities)}
                className="w-full flex items-center justify-between text-left text-gray-900 text-lg font-medium py-2"
              >
                <span>Amenities</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${expandedAmenities ? "rotate-180" : ""}`}
                />
              </button>
              {expandedAmenities && (
                <div className="pl-4 mt-2 space-y-2">
                  <a href="#" className="block text-gray-700 text-base py-1">
                    Pools & Water Park
                  </a>
                  <a href="#" className="block text-gray-700 text-base py-1">
                    Dining Options
                  </a>
                  <a href="#" className="block text-gray-700 text-base py-1">
                    Spa & Wellness
                  </a>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => setExpandedAdventure(!expandedAdventure)}
                className="w-full flex items-center justify-between text-left text-gray-900 text-lg font-medium py-2"
              >
                <span>Adventure</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${expandedAdventure ? "rotate-180" : ""}`}
                />
              </button>
              {expandedAdventure && (
                <div className="pl-4 mt-2 space-y-2">
                  <a href="#" className="block text-gray-700 text-base py-1">
                    Trail Rides
                  </a>
                  <a href="#" className="block text-gray-700 text-base py-1">
                    Zipline Course
                  </a>
                  <a href="#" className="block text-gray-700 text-base py-1">
                    ATV Rentals
                  </a>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => setExpandedGroups(!expandedGroups)}
                className="w-full flex items-center justify-between text-left text-gray-900 text-lg font-medium py-2"
              >
                <span>Group Bookings</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${expandedGroups ? "rotate-180" : ""}`}
                />
              </button>
              {expandedGroups && (
                <div className="pl-4 mt-2 space-y-2">
                  <a href="#" className="block text-gray-700 text-base py-1">
                    Corporate Retreats
                  </a>
                  <a href="#" className="block text-gray-700 text-base py-1">
                    Family Reunions
                  </a>
                  <a href="#" className="block text-gray-700 text-base py-1">
                    School Trips
                  </a>
                </div>
              )}
            </div>

            <div>
              <button
                onClick={() => setExpandedMore(!expandedMore)}
                className="w-full flex items-center justify-between text-left text-gray-900 text-lg font-medium py-2"
              >
                <span>More</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${expandedMore ? "rotate-180" : ""}`}
                />
              </button>
              {expandedMore && (
                <div className="pl-4 mt-2 space-y-2">
                  <a href="#" className="block text-gray-700 text-base py-1">
                    Events Calendar
                  </a>
                  <a href="#" className="block text-gray-700 text-base py-1">
                    FAQs
                  </a>
                  <a href="#" className="block text-gray-700 text-base py-1">
                    Gift Cards
                  </a>
                </div>
              )}
            </div>
          </nav>

          {/* Book My Experience Button */}
          <button
            className="w-full mt-8 px-6 py-4 rounded-lg text-white font-semibold flex items-center justify-center gap-2"
            style={{ backgroundColor: "#EB8912" }}
          >
            <span>Book My Experience</span>
            {/* ATV/Buggy Icon */}
            <svg className="w-5 h-5" fill="white" viewBox="0 0 24 24">
              <path d="M19 10c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-1.5-2c.8 0 1.5-.7 1.5-1.5S19.3 5 18.5 5 17 5.7 17 6.5 17.7 8 18.5 8zm-2.5-2c.8 0 1.5-.7 1.5-1.5S16.8 3 16 3s-1.5.7-1.5 1.5S15.2 6 16 6zm-2.5-2c.8 0 1.5-.7 1.5-1.5S14.3 1 13.5 1 12 1.7 12 2.5 12.7 4 13.5 4zM10 4c.8 0 1.5-.7 1.5-1.5S10.8 1 10 1 8.5 1.7 8.5 2.5 9.2 4 10 4zm-2.5 2c.8 0 1.5-.7 1.5-1.5S8.3 3 7.5 3 6 3.7 6 4.5 6.7 6 7.5 6zm-2.5 2c.8 0 1.5-.7 1.5-1.5S5.8 5 5 5 3.5 5.7 3.5 6.5 4.2 8 5 8z" />
            </svg>
          </button>
        </div>

        {/* Announcement Bar - Dark Gray */}
        <div
          className="px-4 py-3 flex items-center gap-2 overflow-x-auto"
          style={{ backgroundColor: "#494745" }}
        >
          {/* Megaphone Icon */}
          <Image
            src="/megaphone.gif"
            alt="Announcement"
            width={24}
            height={24}
            className="w-5 h-5 flex-shrink-0"
            unoptimized
          />

          {/* Scrolling Announcements */}
          <div className="flex items-center gap-2 text-white text-xs whitespace-nowrap">
            <span>All ATV Trails Open</span>
            <svg className="w-3 h-3" fill="white" viewBox="0 0 24 24">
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
            <svg className="w-3 h-3" fill="white" viewBox="0 0 24 24">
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
          </div>
        </div>

        {/* Footer Navigation - Dark Brown */}
        <footer
          className="px-4 py-4 flex items-center justify-around"
          style={{ backgroundColor: "#785845" }}
        >
          {/* FAQs */}
          <a href="#" className="flex flex-col items-center gap-1 text-white">
            <HelpCircle className="w-6 h-6" />
            <span className="text-[10px] font-medium">FAQS</span>
          </a>

          {/* MAPS */}
          <a href="#" className="flex flex-col items-center gap-1 text-white">
            <MapPin className="w-6 h-6" />
            <span className="text-[10px] font-medium">MAPS</span>
          </a>

          {/* CONTACT */}
          <a href="#" className="flex flex-col items-center gap-1 text-white">
            <Phone className="w-6 h-6" />
            <span className="text-[10px] font-medium">CONTACT</span>
          </a>

          {/* EVENTS */}
          <a href="#" className="flex flex-col items-center gap-1 text-white">
            <Calendar className="w-6 h-6" />
            <span className="text-[10px] font-medium">EVENTS</span>
          </a>

          {/* WAIVER */}
          <a href="#" className="flex flex-col items-center gap-1 text-white">
            <FileText className="w-6 h-6" />
            <span className="text-[10px] font-medium">WAIVER</span>
          </a>
        </footer>
      </aside>
    </>
  );
}
