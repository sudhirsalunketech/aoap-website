"use client";

import { useMobile } from "@/hooks/useMobile";
import {
  CONTACT_INFO,
  getEmailHref,
  getPhoneHref,
} from "@/lib/constants/contact";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState } from "react";
import Logo from "./Logo";
import styles from "./styles/Footer.module.scss";

type FooterLink = {
  label: string;
  href: string;
  /** Optional route prefixes for active-state matching (same as navbar).
   *  When omitted the path after / is derived automatically from href. */
  activeRoutePrefixes?: string[];
};

const quickLinks: FooterLink[] = [
  { label: "About us", href: "/about-us" },
  { label: "Contact us", href: "/contact-us" },
  {
    label: "All-Inclusive Experience",
    href: "/amenities",
    activeRoutePrefixes: ["amenities", "itineraries"],
  },
  { label: "FAQs", href: "/faqs" },
  { label: "Maps & Directions", href: "/map" },
];

const accommodations: FooterLink[] = [
  { label: "Luxury Family Cabins", href: "/accommodations/family-cabins" },
  {
    label: "Premium One Bedrooms",
    href: "/accommodations/premium-one-bedrooms",
  },
  { label: "Trackside Cabins", href: "/accommodations/trackside-cabin" },
  // { label: "Luxury One Bedrooms", href: "/accommodations/luxury-one-bedrooms" },
  { label: "Pond Cabins", href: "/accommodations/pond-cabin" },
  // {
  //   label: "Standard One Bedrooms",
  //   href: "/accommodations/standard-one-bedrooms",
  // },
];

const resources: FooterLink[] = [
  { label: "Park Facilities and Hours", href: "/hours-of-operation" },
  { label: "Job Opportunities", href: "/career-page" },
  // { label: "Invest in AOAP", href: "/invest-in-aoap-survey" },
];

const legal: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Rules & Policies", href: "/rules-and-policies" },
];

export default function Footer() {
  const isMobile = useMobile();

  return (
    <footer
      className={`text-white pt-6 relative backdrop-blur-sm ${styles.footerBg}`}
    >
      {/* Social + Contact row */}
      <div className="mx-auto w-full  lg:px-10 py-4 flex justify-between">
        {isMobile ? (
          <div className="flex flex-col items-center justify-center text-center gap-4 w-full mx-auto">
            {/* Social icons */}
            <div className="flex justify-between w-full px-8 mx-auto">
              <a
                href="https://www.facebook.com/americasoutdooradventurepark/"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Facebook"
                className="inline-flex items-center justify-center w-[50px] h-[50px]"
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
                className="inline-flex items-center justify-center w-[50px] h-[50px]"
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
                className="inline-flex items-center justify-center w-[50px] h-[50px]"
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
                className="inline-flex items-center justify-center w-[50px] h-[50px]"
              >
                <Image
                  src="/images/svg/social-youtube.svg"
                  alt="YouTube"
                  width={40}
                  height={40}
                />
              </a>
            </div>

            <div className="mx-auto w-full px-6 lg:px-10 py-2">
              <div className={`h-px w-full ${styles.divider}`} />
            </div>

            {/* Contact info */}
            <div className="flex flex-col items-center mt-2">
              <div className="flex flex-col items-start gap-3">
                {/* Phone */}
                <div className="flex items-center gap-3">
                  <div className="w-5 flex justify-center">
                    <Image
                      src="/icons/path-11.svg"
                      alt="Phone"
                      width={16}
                      height={16}
                    />
                  </div>

                  <a
                    href={getPhoneHref()}
                    className="text-sm opacity-90 hover:underline"
                  >
                    {CONTACT_INFO.phone.display}
                  </a>
                </div>

                {/* Email */}
                <div className="flex items-center gap-3">
                  <div className="w-5 flex justify-center">
                    <Image
                      src="/icons/email-2.svg"
                      alt="Email"
                      width={16}
                      height={16}
                    />
                  </div>

                  <a
                    href={getEmailHref()}
                    className="text-sm opacity-90 hover:underline"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>

                {/* Address */}
                <div className="flex items-start gap-3">
                  <div className="w-5 flex justify-center">
                    <Image
                      src="/icons/location-pin.svg"
                      alt="Location"
                      width={15}
                      height={15}
                    />
                  </div>

                  <a
                    href={`https://maps.google.com/?q=${encodeURIComponent(
                      CONTACT_INFO.address.full
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm leading-tight opacity-90 hover:underline"
                  >
                    <div>{CONTACT_INFO.address.line1}</div>
                    <div>{CONTACT_INFO.address.line2}</div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Desktop Layout: Grid */
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 items-center gap-3">
            {/* Social icons */}
            <div className="col-span-2 md:col-span-2 flex items-center justify-start gap-8 ml-[72px]">
              <a
                href="https://www.facebook.com/aoapark/"
                target="_blank"
                rel="noreferrer noopener"
                aria-label="Facebook"
                className="inline-flex items-center justify-center w-12 h-12"
              >
                <Image
                  src="/images/svg/social-facebook.svg"
                  alt="Facebook"
                  width={400}
                  height={400}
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
                  width={400}
                  height={400}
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
                  width={400}
                  height={400}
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

            <div className="hidden lg:flex items-center justify-start ml-6">
              <div className={`w-px h-[59px] ${styles.divider}`} />
            </div>

            {/* Address */}
            <div
              className={`flex items-center gap-2 -ml-32 ${styles.contactItem}`}
            >
              <Image
                src="/icons/location-pin.svg"
                alt="Location"
                width={16}
                height={16}
                className="flex-shrink-0 scale-85"
              />
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(CONTACT_INFO.address.full)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs leading-tight opacity-90"
              >
                <div>{CONTACT_INFO.address.line1}</div>
                <div>{CONTACT_INFO.address.line2}</div>
              </a>
            </div>

            {/* Email */}
            <div
              className={`hidden lg:flex items-center gap-3 -ml-22 ${styles.contactItem}`}
            >
              <Image
                src="/icons/email-2.svg"
                alt="Email"
                width={16}
                height={16}
                className="flex-shrink-0"
              />
              <a
                href={getEmailHref()}
                className="text-xs leading-tight opacity-90"
              >
                {CONTACT_INFO.email}
              </a>
            </div>

            {/* Phone */}
            <div
              className={`hidden lg:flex items-center gap-3 ml-10 ${styles.contactItem}`}
            >
              <Image
                src="/icons/path-11.svg"
                alt="Email"
                width={16}
                height={16}
                className="flex-shrink-0"
              />
              <a
                href={getPhoneHref()}
                className="text-xs leading-tight opacity-90 hover:underline"
              >
                {CONTACT_INFO.phone.display}
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="mx-auto w-full px-6 lg:px-10 py-2">
        <div className={`h-px w-full ${styles.divider}`} />
      </div>

      <div
        className={`mx-auto w-full px-2 lg:px-5 py-4 ${isMobile ? "px-4" : ""}`}
      >
        <div
          className={`grid ${isMobile ? "grid-cols-1 gap-y-6" : "grid-cols-1 md:grid-cols-5 gap-x-8 gap-y-6"}`}
        >
          {/* Brand + blurb */}

          <div
            className={`space-y-2 max-w-sm ${isMobile ? "mx-auto text-center w-full" : ""}`}
          >
            <div
              className={`relative ${isMobile ? "mx-auto flex justify-center" : ""}`}
            >
              <Link href="/">
                <Logo
                  variant="light"
                  width={isMobile ? 180 : 113}
                  height={isMobile ? 85 : 43}
                  wrapInLink={false}
                />
              </Link>
            </div>
            <p
              className={`text-xs text-white sm:leading-relaxed pl-4 ${isMobile ? "text-center text-sm leading-[23px]" : ""}`}
            >
              We are a community built for thrill-seekers,{" "}
              <br className="block sm:hidden" />
              nature lovers, and families looking for the{" "}
              <br className="block sm:hidden" />
              perfect outdoor escape.
            </p>
          </div>

          {/* Quick Links */}
          <FooterColumn title="Quick Links" links={quickLinks} />
          {/* Accommodations */}
          <FooterColumn title="Accommodation" links={accommodations} />
          {/* Resources */}
          <FooterColumn title="Resources" links={resources} />
          {/* Legal */}
          <FooterColumn title="Legal" links={legal} isLastColumn={true} />
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-6 py-1 pb-4">
        <p className={`text-center text-base ${styles.copyrightText}`}>
          Copyright {new Date().getFullYear()}. AOAP. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

type FooterColumnProps = {
  title: string;
  links: FooterLink[];
  isLastColumn?: boolean;
};

function FooterColumn({
  title,
  links,
  isLastColumn = false,
}: FooterColumnProps) {
  const isMobile = useMobile();
  const pathname = usePathname();
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div>
      <button
        onClick={toggleExpanded}
        className={`w-full flex items-center justify-between ${
          isMobile
            ? "mb-3 cursor-pointer hover:opacity-80 transition-opacity"
            : "mb-3 pointer-events-none"
        }`}
        disabled={!isMobile}
        aria-expanded={isMobile ? isExpanded : true}
        aria-label={`${isExpanded ? "Collapse" : "Expand"} ${title}`}
      >
        <h4 className="text-xl font-semibold">{title}</h4>

        {isMobile && (
          <span className="shrink-0 flex items-center justify-center w-8 h-8 border border-white rounded-full">
            {isExpanded ? (
              <Minus className="w-4 h-4 text-white" />
            ) : (
              <Plus className="w-4 h-4 text-white" />
            )}
          </span>
        )}
      </button>

      {/* Links */}
      <ul className={`space-y-1.5 ${isMobile && !isExpanded ? "hidden" : ""}`}>
        {links.map((link) => {
          // Use pathname.includes(prefix) — same approach as MainNavbarV2
          const prefixes = link.activeRoutePrefixes || [
            link.href.replace(/^\//, ""),
          ];
          const isActive = prefixes.some((prefix) => pathname.includes(prefix));

          return (
            <li key={link.label}>
              <Link href={link.href || "#"} className="block w-fit">
                <span
                  className={`text-sm cursor-pointer ${isActive ? styles.footerLinkActive : styles.footerLink}`}
                >
                  {link.label}
                </span>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Mobile divider */}
      {isMobile && !isLastColumn && (
        <div className={`mt-3 w-full h-px ${styles.divider}`}></div>
      )}
    </div>
  );
}
