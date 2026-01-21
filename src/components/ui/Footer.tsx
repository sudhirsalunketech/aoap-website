"use client";

import { useMobile } from "@/hooks/useMobile";
import {
  CONTACT_INFO,
  getEmailHref,
  getPhoneHref,
} from "@/lib/constants/contact";
import { Mail, MapPin, Minus, Phone, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import Logo from "./Logo";

type FooterLink = {
  label: string;
  href: string;
};

const quickLinks: FooterLink[] = [
  { label: "About us", href: "/en/about-us" },
  { label: "Contact us", href: "/en/contact-us" },
  { label: "All-Inclusive Experience", href: "/en/all-inclusive-experience" },
  { label: "FAQs", href: "/en/faqs" },
  { label: "Directions & Maps", href: "/en/maps-and-directions" },
];

const accommodations: FooterLink[] = [
  { label: "Luxury One Bedrooms", href: "/en/stays/luxury-one-bedrooms" },
  { label: "Lakehouse Cabins", href: "/en/stays/lakehouse-cabin" },
  { label: "Family Cabins", href: "/en/stays/family-cabins" },
  { label: "Trackside Cabins", href: "/en/stays/trackside-cabin" },
  { label: "Duplex One Bedrooms", href: "/en/stays/duplex-one-bedrooms" },
];

const resources: FooterLink[] = [
  { label: "Park Facilities and Hours", href: "/en/hours-of-operation" },
  { label: "Job Opportunities", href: "/en/career-page" },
  { label: "Invest in AOAP", href: "/en/invest-with-us" },
];

const legal: FooterLink[] = [
  { label: "Privacy Policy", href: "/en/privacy-policy" },
  { label: "Terms & Conditions", href: "/en/terms-and-condition" },
  { label: "Rules & Policies", href: "" },
];

export default function Footer() {
  const isMobile = useMobile();

  return (
    // <footer className="bg-[#494745]/95 text-white pt-8 relative  backdrop-blur-sm">
    <footer className="bg-[#494745]/95 text-white pt-4 relative backdrop-blur-sm">
      {/* Social + Contact row */}
      {/* <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10 py-6"> */}
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10 py-4">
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
                href="https://www.linkedin.com/company/americas-outdoor-adventure-park"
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
                href="https://www.instagram.com/americasoutdooradventurepark/"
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
                href="https://www.youtube.com/channel/UCyAVBQovExQg6ygS6r03MUA"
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
                href={getEmailHref()}
                className="text-[11px] leading-tight opacity-90 hover:underline"
              >
                {CONTACT_INFO.email}
              </a>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5" />
              <a
                href={getPhoneHref()}
                className="text-[11px] leading-tight opacity-90 hover:underline"
              >
                {CONTACT_INFO.phone.display}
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
                href="https://www.linkedin.com/company/americas-outdoor-adventure-park"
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
                href="https://www.instagram.com/americasoutdooradventurepark/"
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
                href="https://www.youtube.com/channel/UCyAVBQovExQg6ygS6r03MUA"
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
            <div className="flex items-start gap-2">
              <Image
                src="/icons/location-pin.svg"
                alt="Location"
                width={10}
                height={10}
              />
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(CONTACT_INFO.address.full)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] leading-tight opacity-90 hover:underline ml-1"
              >
                <div>{CONTACT_INFO.address.line1}</div>
                <div>{CONTACT_INFO.address.line2}</div>
              </a>
            </div>

            {/* Email */}
            <div className="hidden lg:flex items-center gap-3">
              {/* <Mail className="w-5 h-5" /> */}
              <Image
                src="/icons/email.svg"
                alt="Email"
                width={20}
                height={20}
              />
              <a
                href={getEmailHref()}
                className="text-[11px] leading-tight opacity-90 hover:underline"
              >
                {CONTACT_INFO.email}
              </a>
            </div>

            {/* Phone */}
            <div className="hidden lg:flex items-center gap-3 justify-end">
              <Phone className="w-5 h-5" />
              <a
                href={getPhoneHref()}
                className="text-[11px] leading-tight opacity-90 hover:underline"
              >
                {CONTACT_INFO.phone.display}
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="mx-auto w-full max-w-[1280px] px-6 lg:px-10 py-2">
        <div className="h-px w-full bg-white/10" />
      </div>
      {/* 
     <div className="mx-auto w-full max-w-[1280px] px-2 lg:px-5 py-5">
        <div className="grid gap-6 md:gap-8 lg:gap-10 grid-cols-1 md:grid-cols-5">

           */}
      <div className="mx-auto w-full max-w-[1280px] px-2 lg:px-5 py-4">
        {/* <div className="grid gap-4 md:gap-6 grid-cols-1 md:grid-cols-5"> */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-x-8 gap-y-6">
          {/* Brand + blurb */}

          <div
            className={`space-y-2 max-w-sm ${isMobile ? "mx-auto text-center" : ""}`}
          >
            <div className={`relative ${isMobile ? "mx-auto" : ""}`}>
              <Link href="/en">
                <Logo
                  variant="light"
                  width={100}
                  height={32}
                  wrapInLink={false}
                />
              </Link>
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
      {/* <div className="py-1">
        <p className="text-center text-white/70 text-[11px]">
          Copyright {new Date().getFullYear()}. AOAP. All Rights Reserved.
        </p>
      </div> */}
      {/* Copyright */}
      <div className="-mt-4 py-1">
        <p className="text-center text-white/70 text-[11px]">
          Copyright {new Date().getFullYear()}. AOAP. All Rights Reserved.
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
          <span className="text-white shrink-0">
            {isExpanded ? (
              <Minus className="w-4 h-4" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
          </span>
        )}
        <h4 className="text-sm font-semibold">{title}</h4>
      </button>
      <ul className={`space-y-1.5 ${isMobile && !isExpanded ? "hidden" : ""}`}>
        {links.map((link) => (
          <li key={link.label}>
            <Link
              href={link.href}
              className="text-[11px] text-white/85 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
