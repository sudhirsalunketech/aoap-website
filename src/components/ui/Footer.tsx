"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Mail, Phone, MapPin, Plus, Minus } from "lucide-react";
import { useMobile } from "@/hooks/useMobile";

type FooterLink = {
  label: string;
  href: string;
};

const quickLinks: FooterLink[] = [
  { label: "About us", href: "#" },
  { label: "Upcoming Events", href: "#" },
  { label: "Directions & Maps", href: "#" },
  { label: "Amenities", href: "#" },
];

const accommodations: FooterLink[] = [
  { label: "Cabins", href: "#" },
  { label: "RV Sites", href: "#" },
  { label: "Camping", href: "#" },
];

const resources: FooterLink[] = [
  { label: "Park Facilities and Hours", href: "#" },
  { label: "Gift Cards", href: "#" },
  { label: "News & Announcements", href: "#" },
  { label: "Lost and Found", href: "#" },
  { label: "Customer Service", href: "#" },
];

const legal: FooterLink[] = [
  { label: "Privacy Policy", href: "#" },
  { label: "Accessibility", href: "#" },
  { label: "Terms & Conditions", href: "#" },
  { label: "Disclaimer", href: "#" },
];

export default function Footer() {
  const isMobile = useMobile();

  return (
    <footer className="bg-[#494745] text-white">
      {/* Social + Contact row */}
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10 py-6">
        {isMobile ? (
          /* Mobile Layout: Stacked and centered */
          <div className="flex flex-col items-center gap-4">
            {/* Social icons */}
            <div className="flex items-center justify-center gap-7">
              <a
                href="https://www.facebook.com/americasoutdooradventurepark/"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Facebook"
                className="inline-flex items-center justify-center w-12 h-12"
              >
                <Image
                  src="/images/svg/social-facebook.svg"
                  alt="Facebook"
                  width={40}
                  height={40}
                />
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-12 h-12"
              >
                <Image
                  src="/images/svg/social-linkedin.svg"
                  alt="LinkedIn"
                  width={40}
                  height={40}
                />
              </a>
              <a
                href="https://www.instagram.com/aoapoffroad2/"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-12 h-12"
              >
                <Image
                  src="/images/svg/social-instagram.svg"
                  alt="Instagram"
                  width={40}
                  height={40}
                />
              </a>
              <a
                href="https://www.youtube.com/@midamericaoutdoors"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="YouTube"
                className="inline-flex items-center justify-center w-12 h-12"
              >
                <Image
                  src="/images/svg/social-youtube.svg"
                  alt="YouTube"
                  width={40}
                  height={40}
                />
              </a>
            </div>

            {/* Email */}
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5" />
              <a
                href="mailto:Info@aoapark.com"
                className="text-[11px] leading-tight opacity-90 hover:underline"
              >
                Info@aoapark.com
              </a>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5" />
              <a
                href="tel:+18886604620"
                className="text-[11px] leading-tight opacity-90 hover:underline"
              >
                +1 (888) 660-4620
              </a>
            </div>
          </div>
        ) : (
          /* Desktop Layout: Grid */
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 items-center gap-6">
            {/* Social icons */}
            <div className="col-span-2 md:col-span-2 flex items-center gap-7">
              <a
                href="https://www.facebook.com/americasoutdooradventurepark/"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Facebook"
                className="inline-flex items-center justify-center w-12 h-12"
              >
                <Image
                  src="/images/svg/social-facebook.svg"
                  alt="Facebook"
                  width={40}
                  height={40}
                />
              </a>
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn"
                className="inline-flex items-center justify-center w-12 h-12"
              >
                <Image
                  src="/images/svg/social-linkedin.svg"
                  alt="LinkedIn"
                  width={40}
                  height={40}
                />
              </a>
              <a
                href="https://www.instagram.com/aoapoffroad2/"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Instagram"
                className="inline-flex items-center justify-center w-12 h-12"
              >
                <Image
                  src="/images/svg/social-instagram.svg"
                  alt="Instagram"
                  width={40}
                  height={40}
                />
              </a>
              <a
                href="https://www.youtube.com/@midamericaoutdoors"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="YouTube"
                className="inline-flex items-center justify-center w-12 h-12"
              >
                <Image
                  src="/images/svg/social-youtube.svg"
                  alt="YouTube"
                  width={40}
                  height={40}
                />
              </a>
            </div>

            {/* Address */}
            <div className="hidden md:flex items-center gap-3">
              <MapPin className="w-5 h-5" />
              <div className="text-[11px] leading-tight opacity-90">
                <div>42162 OK-127, Jay, OK</div>
                <div>74346</div>
              </div>
            </div>

            {/* Email */}
            <div className="hidden lg:flex items-center gap-3">
              <Mail className="w-5 h-5" />
              <a
                href="mailto:Info@aoapark.com"
                className="text-[11px] leading-tight opacity-90 hover:underline"
              >
                Info@aoapark.com
              </a>
            </div>

            {/* Phone */}
            <div className="hidden lg:flex items-center gap-3 justify-end">
              <Phone className="w-5 h-5" />
              <a
                href="tel:+18886604620"
                className="text-[11px] leading-tight opacity-90 hover:underline"
              >
                +1 (888) 660-4620
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10">
        <div className="h-px w-full bg-white/10" />
      </div>

      {/* Link columns */}
      <div className="mx-auto w-full max-w-[1280px] px-2 lg:px-5 py-5">
        <div className="grid gap-6 md:gap-8 lg:gap-10 grid-cols-1 md:grid-cols-5">
          {/* Brand + blurb */}
          <div
            className={`space-y-3 max-w-sm ${isMobile ? "mx-auto text-center" : ""}`}
          >
            <div
              className={`relative w-[130px] h-[54px] ${isMobile ? "mx-auto" : ""}`}
            >
              <Image
                src="/images/AOA-icon-white-text-transparent.png"
                alt="AOAP logo"
                fill
                className="object-contain"
              />
            </div>
            <p
              className={`text-[11px] text-white/80 leading-relaxed ${isMobile ? "text-center" : ""}`}
            >
              We are a community built for thrill-seekers, nature lovers, and
              families looking for the perfect outdoor escape.
            </p>
          </div>

          {/* Quick Links */}
          <FooterColumn title="Quick Links" links={quickLinks} />
          {/* Accommodations */}
          <FooterColumn title="Accomodations" links={accommodations} />
          {/* Resources */}
          <FooterColumn title="Resources" links={resources} />
          {/* Legal */}
          <FooterColumn title="Legal" links={legal} />
        </div>
      </div>

      {/* Copyright */}
      <div className="py-2">
        <p className="text-center text-white/70 text-[11px]">
          Copyright 2025. AOAP. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

type FooterColumnProps = {
  title: string;
  links: FooterLink[];
};

function FooterColumn({ title, links }: FooterColumnProps) {
  const isMobile = useMobile();
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div>
      <button
        onClick={toggleExpanded}
        className={`w-full flex items-center ${isMobile ? "gap-2 mb-3 cursor-pointer hover:opacity-80 transition-opacity" : "mb-3 pointer-events-none"}`}
        disabled={!isMobile}
        aria-expanded={isMobile ? isExpanded : true}
        aria-label={`${isExpanded ? "Collapse" : "Expand"} ${title}`}
      >
        {isMobile && (
          <span className="text-white flex-shrink-0">
            {isExpanded ? (
              <Minus className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
          </span>
        )}
        <h4 className="text-sm font-semibold">{title}</h4>
      </button>
      <ul className={`space-y-2 ${isMobile && !isExpanded ? "hidden" : ""}`}>
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-[11px] text-white/85 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
