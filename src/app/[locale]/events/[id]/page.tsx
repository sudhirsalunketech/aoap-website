"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import MainNavBar from "@/components/ui/MainNavBar";
import Footer from "@/components/ui/Footer";
import CTAButton from "@/components/common/CTAButton";
import AccountBreadcrumb from "@/components/account/AccountBreadcrumb";
import { useMobile } from "@/hooks/useMobile";
import { getEventBySlug } from "@/data/events";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import MobileSidebar from "@/components/MobileSidebar";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";

export default function EventDetailPage() {
  const params = useParams();
  const isMobile = useMobile();
  const eventSlug = params.id as string; // Using id param name but it contains slug
  const locale = params.locale as string;
  const event = getEventBySlug(eventSlug);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [posterError, setPosterError] = useState(false);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (typeof document === "undefined") return;

    if (isMobileMenuOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = "unset";
      }
    };
  }, [isMobileMenuOpen, isMobile]);

  if (!event) {
    return (
      <>
        <MobileSidebar
          isOpen={isMobile && isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
        />
        <div className="relative top-0 w-full z-50">
          <MainNavbarV2 onOpenMobileMenu={() => setIsMobileMenuOpen(true)} />
        </div>
        <div className="flex flex-col items-center justify-center min-h-screen px-4">
          <h1 className="text-2xl font-semibold text-gray-800 mb-4">
            Event Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            The event you&apos;re looking for doesn&apos;t exist.
          </p>
          <Link
            href="/"
            className="text-[#f39200] underline hover:text-[#d17a00]"
          >
            Back to Home
          </Link>
        </div>
        <div className="mt-40">
          <Footer />
        </div>
      </>
    );
  }

  return (
    <>
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* HEADER - NAVBAR */}
      <div className="relative top-0 w-full z-50">
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{ text: "", bgColor: "" }}
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          isScrolledPastGearhead={false}
          activeMenu={null}
          onActiveMenuChange={() => {}}
        />
      </div>

      {/* BREADCRUMB */}
      <AccountBreadcrumb />

      <section className="px-4 max-w-5xl mx-auto py-8">
        {/* HEADER */}
        <div className="flex flex-col gap-4 mb-8">
          <div className="flex gap-3 items-center">
            <div className="w-[80px] py-2 bg-[#a07d64] text-white text-center rounded-l-lg rounded-b-lg shadow-lg">
              <div className="text-xs uppercase opacity-80">{event.month}</div>
              <div className="text-lg font-bold">{event.days}</div>
            </div>
            <h1 className="text-2xl md:text-4xl font-bold text-gray-800">
              {event.title}
            </h1>
          </div>
        </div>

        {/* MAIN IMAGE */}
        <div className="w-full h-auto md:h-[500px] rounded-xl overflow-hidden mb-8 shadow-lg bg-gray-200">
          {posterError ? (
            <div className="w-full h-full min-h-[200px] md:min-h-[500px] flex items-center justify-center text-gray-500 text-sm">
              Event poster image not found. Add the poster asset for this event.
            </div>
          ) : (
            <Image
              src={event.poster}
              alt={event.title}
              width={1200}
              height={600}
              className="w-full h-full object-cover"
              priority
              onError={() => setPosterError(true)}
            />
          )}
        </div>

        {/* EVENT DETAILS */}
        <div className="grid md:grid-cols-[1fr_2fr] gap-8 mb-8">
          {/* LEFT SIDE - BULLETS */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              Event Details
            </h2>
            <ul className="text-sm text-gray-600 space-y-3">
              {event.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Image
                    src={bullet.icon}
                    alt=""
                    width={20}
                    height={20}
                    className="shrink-0 mt-1"
                  />
                  <span className="leading-relaxed">{bullet.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT SIDE - DESCRIPTION */}
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                About This Event
              </h2>
              <p className="text-sm text-gray-700 leading-relaxed">
                {event.description}
              </p>
            </div>

            {/* CTA BUTTON */}
            <div className="pt-4">
              <CTAButton
                text={"Book Your Event Ticket"}
                isMobile={isMobile}
                className="w-fit"
              />
            </div>
          </div>
        </div>

        {/* BACK BUTTON */}
        <div className="w-full flex justify-center pt-8 border-t border-gray-200">
          <Link
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.history.back();
            }}
            className="flex items-center gap-4 text-sm text-gray-500 hover:text-black transition"
          >
            <Image
              src="/icons/back-arrow.svg"
              alt="Back Arrow"
              width={100}
              height={100}
              className="w-[14px] object-cover"
              priority
            />
            <span>Back to Events</span>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <ScenicFooterBlock />
    </>
  );
}
