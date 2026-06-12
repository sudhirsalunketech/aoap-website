"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import { CAMPSPOT_URL } from "@/constants/common";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";
import ArrowDropDown from "./icons/ArrowDropDown";
import CalendarIcon from "./icons/CalendarIcon";
import MapsIcon from "./icons/MapsIcon";
import UserAvatarSmallIcon from "./icons/UserAvatarSmallIcon";
import WaiverIcon from "./icons/WaiverIcon";
import styles from "./MobileSidebar.module.scss";
import AnnouncementBar from "./ui/AnnouncementBar";
import CTAButton from "./ui/CTAButton";

type MobileSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function MobileSidebar({ isOpen, onClose }: MobileSidebarProps) {
  const [openAccordion, setOpenAccordion] = useState<
    "stays" | "allInclusive" | "premium" | "groups" | "more" | null
  >(null);

  const toggleAccordion = (
    key: "stays" | "allInclusive" | "premium" | "groups" | "more"
  ) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const staysFeature = {
    ctaLabel: "View all Stay Options",
    image: "/images/dropdown-section-images/stay/stays-main-mobile.webp",
    ctaHref: "/accommodations",
  };

  const staysCards = [
    {
      title: "Luxury Family Cabins",
      image: "/images/stays/luxury-family-bedroom-outside-1.webp",
      href: "/accommodations/family-cabins",
    },
    {
      title: "Premium One Bedrooms",
      image: "/images/stays/premium-one-bedroom-1.webp",
      href: "/accommodations/premium-one-bedrooms",
    },
    {
      title: "Trackside Cabins",
      image: "/images/dropdown-section-images/stay/dry-cabin.webp",
      href: "/accommodations/trackside-cabin",
    },
    {
      title: "Pond Cabin",
      image: "/images/dropdown-section-images/stay/modern-cabins.webp",
      href: "/accommodations/pond-cabin",
    },
    // {
    //   title: "Luxury One Bedroom",
    //   image: "/images/stays/luxury-one-bedroom.webp",
    //   href: "/accommodations/luxury-one-bedrooms",
    // },
    // {
    //   title: "Standard One Bedrooms",
    //   image: "/images/dropdown-section-images/stay/duplex-cabin.webp",
    //   href: "/accommodations/standard-one-bedrooms",
    // },
  ];

  const allInclusiveFeature = {
    ctaLabel: "View all Activities",
    video: `${process.env.NEXT_PUBLIC_S3_BASE_URL ?? ""}/adventure-video-square.mp4`,
    poster: "/images/adventure-video-square-poster.webp",
    ctaHref: "/amenities",
  };

  const allInclusiveCards = [
    {
      title: "All Inclusive Adventures",
      image: "/images/itineraries/itinerary-2.webp",
      href: "/amenities#all-inclusive-adventures",
    },
    {
      title: "All Inclusive Amenities",
      image: "/images/blog-details-images/swimming-pool.webp",
      href: "/amenities#all-inclusive-amenities",
    },
    {
      title: "Food & Dining",
      image: "/images/activities/food-and-dining.webp",
      href: "/lodge-restaurant-and-bar",
    },
    {
      title: "Example Itineraries",
      image: "/images/activities/example-itineraries.webp",
      href: "/itineraries",
    },
  ];

  const premiumFeature = {
    ctaLabel: "View Premium Experiences",
    video: `${process.env.NEXT_PUBLIC_S3_BASE_URL ?? ""}/offers-video.mp4`,
    poster: "/images/offers-video-poster.webp",
    ctaHref: "/fishing-experience",
  };

  const premiumCards = [
    {
      title: "Best of Fishing",
      image: "/images/offers/offers-navbar.webp",
      href: "/fishing-experience",
    },
    {
      title: "Shooting Experience",
      image: "/images/offers/shooting.webp",
      href: "/shooting-experience",
    },
  ];

  // Group Bookings cards temporarily disabled — see: src/lib/constants/disabled-features.ts

  const moreCards = [
    {
      title: "About us",
      image: "/images/dropdown-section-images/more/about-us.webp",
      href: "/about-us",
    },
    {
      title: "Contact us",
      image: "/images/dropdown-section-images/more/contact-us.webp",
      href: "/contact-us",
    },
    {
      title: "Hours of Operation",
      image:
        "/images/dropdown-section-images/more/newsroom-&-announcement.webp",
      href: "/hours-of-operation",
    },
  ];

  const moreLinks = [
    { label: "Careers", href: "/career-page" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Rules & Policy", href: "/rules-and-policies" },
  ];

  const handleBookMyExperienceClick = () => {
    window.open(CAMPSPOT_URL, "_blank", "noopener,noreferrer");
  };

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
        className={`fixed left-0 top-0 h-full w-full bg-white z-[150] flex flex-col overflow-y-auto transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${styles.sidebar}`}
      >
        {/* Header - White */}
        <header className={styles.header}>
          {/* Logo - left */}
          <Link href="/" onClick={onClose} aria-label="Go to homepage">
            <Image
              src="/images/aoap-blacktext-icon.webp"
              alt="America's Outdoor Adventure Park"
              width={105}
              height={33}
              className={styles.headerLogo}
              priority
            />
          </Link>

          {/* Right actions - phone + user */}
          {/* <div className={styles.headerActions}> */}
          {/* <button type="button" aria-label="Call" className="p-0">
              <span className={`material-symbols-outlined ${styles.phoneIcon}`}>
                phone_in_talk
              </span>
            </button> */}

          {/* <button type="button" aria-label="Account" className="p-0">
              <span className={styles.userCircle}>
                <UserAvatarSmallIcon className={styles.userIcon} />
              </span>
            </button> */}
          {/* </div> */}

          {/* Close Button */}
          <button
            onClick={onClose}
            className={styles.closeButton}
            aria-label="Close menu"
            type="button"
          >
            <span className={`material-symbols-outlined ${styles.closeIcon}`}>
              close
            </span>
          </button>
        </header>

        {/* Main Content Area - Accordions */}
        <div className={`flex-1 ${styles.mainContent}`}>
          <div className={styles.accordionContainer}>
            <nav className={styles.accordionNav}>
              {/* Stays */}
              <div className={styles.accordionItem}>
                <button
                  onClick={() => toggleAccordion("stays")}
                  className={`${styles.accordionButton} ${
                    openAccordion === "stays" ? styles.accordionButtonOpen : ""
                  }`}
                  type="button"
                >
                  <span>Stays</span>
                  <ArrowDropDown
                    className={`transition-transform ${
                      openAccordion === "stays" ? "rotate-180" : ""
                    } ${styles.accordionArrow} ${
                      openAccordion === "stays" ? styles.accordionArrowOpen : ""
                    }`}
                  />
                </button>
                {openAccordion === "stays" && (
                  <div className={styles.staysExpanded}>
                    <div className={styles.staysFeatureCard}>
                      <Image
                        src={staysFeature.image}
                        alt=""
                        fill
                        sizes="100vw"
                        className={styles.staysFeatureImage}
                        unoptimized
                      />
                      <div className={styles.staysFeatureCta}>
                        <CTAButtonV2
                          text={staysFeature.ctaLabel}
                          variant="white"
                          onClick={() => {
                            onClose();
                            window.location.href = staysFeature.ctaHref;
                          }}
                        />
                      </div>
                    </div>

                    <div className={styles.staysCardsGrid}>
                      {staysCards.map((card) => (
                        <Link
                          key={card.title}
                          href={card.href}
                          onClick={onClose}
                          className={styles.staysCard}
                        >
                          <Image
                            src={card.image}
                            alt=""
                            fill
                            sizes="(max-width: 768px) 50vw, 160px"
                            className={styles.staysCardImage}
                            unoptimized
                          />
                          <span className={styles.staysCardText}>
                            {card.title}
                          </span>
                          <span
                            className={styles.staysCardAction}
                            aria-hidden="true"
                          >
                            <span
                              className={`material-symbols-outlined ${styles.staysCardActionIcon}`}
                            >
                              arrow_forward
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
                <div className={styles.accordionDivider} />
              </div>

              {/* The All-Inclusive Experience */}
              <div className={styles.accordionItem}>
                <button
                  onClick={() => toggleAccordion("allInclusive")}
                  className={`${styles.accordionButton} ${
                    openAccordion === "allInclusive"
                      ? styles.accordionButtonOpen
                      : ""
                  }`}
                  type="button"
                >
                  <span>The All-Inclusive Experience</span>
                  <ArrowDropDown
                    className={`transition-transform ${
                      openAccordion === "allInclusive" ? "rotate-180" : ""
                    } ${styles.accordionArrow} ${
                      openAccordion === "allInclusive"
                        ? styles.accordionArrowOpen
                        : ""
                    }`}
                  />
                </button>
                {openAccordion === "allInclusive" && (
                  <div className={styles.staysExpanded}>
                    <div className={styles.staysFeatureCard}>
                      <video
                        className={styles.staysFeatureVideo}
                        poster={allInclusiveFeature.poster}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="none"
                      >
                        <source
                          src={allInclusiveFeature.video.replace(
                            /\.mp4$/,
                            ".webm"
                          )}
                          type="video/webm"
                        />
                        <source
                          src={allInclusiveFeature.video}
                          type="video/mp4"
                        />
                      </video>
                      <div className={styles.staysFeatureCta}>
                        <CTAButtonV2
                          text={allInclusiveFeature.ctaLabel}
                          variant="white"
                          onClick={() => {
                            onClose();
                            window.location.href = allInclusiveFeature.ctaHref;
                          }}
                        />
                      </div>
                    </div>

                    <div className={styles.staysCardsGrid}>
                      {allInclusiveCards.map((card) => (
                        <Link
                          key={card.title}
                          href={card.href}
                          onClick={onClose}
                          className={styles.staysCard}
                        >
                          <Image
                            src={card.image}
                            alt=""
                            fill
                            sizes="(max-width: 768px) 50vw, 160px"
                            className={styles.staysCardImage}
                            unoptimized
                          />
                          <span className={styles.staysCardText}>
                            {card.title}
                          </span>
                          <span
                            className={styles.staysCardAction}
                            aria-hidden="true"
                          >
                            <span
                              className={`material-symbols-outlined ${styles.staysCardActionIcon}`}
                            >
                              arrow_forward
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
                <div className={styles.accordionDivider} />
              </div>

              {/* Food & Dining */}
              {/* <div className={styles.accordionItem}>
                <Link
                  href="/lodge-restaurant-and-bar"
                  onClick={onClose}
                  className={styles.accordionButton}
                >
                  <span>Food &amp; Dining</span>
                </Link>
                <div className={styles.accordionDivider} />
              </div> */}

              {/* Temporary: "Corporate Events" link replaces "Group Bookings" accordion */}
              {/* To restore original, see: src/lib/constants/disabled-features.ts */}
              <div className={styles.accordionItem}>
                <Link
                  href="/group-booking"
                  onClick={onClose}
                  className={`${styles.accordionButton}`}
                >
                  <span>Corporate Events</span>
                </Link>
                <div className={styles.accordionDivider} />
              </div>

              {/* Premium Experiences */}
              <div className={styles.accordionItem}>
                <button
                  onClick={() => toggleAccordion("premium")}
                  className={`${styles.accordionButton} ${
                    openAccordion === "premium"
                      ? styles.accordionButtonOpen
                      : ""
                  }`}
                  type="button"
                >
                  <span>Premium Experiences</span>
                  <ArrowDropDown
                    className={`transition-transform ${
                      openAccordion === "premium" ? "rotate-180" : ""
                    } ${styles.accordionArrow} ${
                      openAccordion === "premium"
                        ? styles.accordionArrowOpen
                        : ""
                    }`}
                  />
                </button>
                {openAccordion === "premium" && (
                  <div className={styles.staysExpanded}>
                    <div className={styles.staysFeatureCard}>
                      <video
                        className={styles.staysFeatureVideo}
                        poster={premiumFeature.poster}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="none"
                      >
                        <source
                          src={premiumFeature.video.replace(/\.mp4$/, ".webm")}
                          type="video/webm"
                        />
                        <source src={premiumFeature.video} type="video/mp4" />
                      </video>
                    </div>

                    <div className={styles.staysCardsGrid}>
                      {premiumCards.map((card) =>
                        card.href ? (
                          <Link
                            key={card.title}
                            href={card.href}
                            onClick={onClose}
                            className={styles.staysCard}
                          >
                            <Image
                              src={card.image}
                              alt=""
                              fill
                              sizes="(max-width: 768px) 50vw, 160px"
                              className={styles.staysCardImage}
                              unoptimized
                            />
                            <span className={styles.staysCardText}>
                              {card.title}
                            </span>
                            <span
                              className={styles.staysCardAction}
                              aria-hidden="true"
                            >
                              <span
                                className={`material-symbols-outlined ${styles.staysCardActionIcon}`}
                              >
                                arrow_forward
                              </span>
                            </span>
                          </Link>
                        ) : (
                          <div
                            key={card.title}
                            className={styles.staysCard}
                            style={{ cursor: "default" }}
                          >
                            <Image
                              src={card.image}
                              alt=""
                              fill
                              sizes="(max-width: 768px) 50vw, 160px"
                              className={styles.staysCardImage}
                              unoptimized
                            />
                            <span className={styles.staysCardText}>
                              {card.title}
                            </span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}
                <div className={styles.accordionDivider} />
              </div>

              {/* More */}
              <div className={styles.accordionItem}>
                <button
                  onClick={() => toggleAccordion("more")}
                  className={`${styles.accordionButton} ${
                    openAccordion === "more" ? styles.accordionButtonOpen : ""
                  }`}
                  type="button"
                >
                  <span>More</span>
                  <ArrowDropDown
                    className={`transition-transform ${
                      openAccordion === "more" ? "rotate-180" : ""
                    } ${styles.accordionArrow} ${
                      openAccordion === "more" ? styles.accordionArrowOpen : ""
                    }`}
                  />
                </button>
                {openAccordion === "more" && (
                  <div className={styles.staysExpanded}>
                    <div className={styles.staysCardsGrid}>
                      {moreCards.map((card) => (
                        <Link
                          key={card.title}
                          href={card.href}
                          onClick={onClose}
                          className={styles.staysCard}
                        >
                          <Image
                            src={card.image}
                            alt=""
                            fill
                            sizes="(max-width: 768px) 50vw, 160px"
                            className={styles.staysCardImage}
                            unoptimized
                          />
                          <span className={styles.staysCardText}>
                            {card.title}
                          </span>
                          <span
                            className={styles.staysCardAction}
                            aria-hidden="true"
                          >
                            <span
                              className={`material-symbols-outlined ${styles.staysCardActionIcon}`}
                            >
                              arrow_forward
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>

                    <div className={styles.moreLinksPanel}>
                      {moreLinks.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={onClose}
                          className={styles.moreLinkItem}
                        >
                          <span className={styles.moreLinkLabel}>
                            {item.label}
                          </span>
                          <span
                            className={`material-symbols-outlined ${styles.moreLinkChevron}`}
                            aria-hidden="true"
                          >
                            chevron_right
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
                {/* No divider after last item */}
              </div>
            </nav>
          </div>
        </div>

        {/* Quick links section */}
        <div className={styles.quickLinksSection}>
          <div className={styles.quickLinksList}>
            <Link href="/faqs" className={styles.quickLink}>
              FAQs
            </Link>
            <Link href="/map" className={styles.quickLink}>
              Maps and Directions
            </Link>
            {/* <Link href="/contact-us" className={styles.quickLink}>
              Report a Concern
            </Link>
            <Link href="/rules-and-policies" className={styles.quickLink}>
              Reservation Policies
            </Link> */}
          </div>
        </div>

        {/* Book My Experience Button - Sticky at bottom */}
        <div
          className={`px-6 py-4 flex justify-center ${styles.bookButtonContainer}`}
        >
          <CTAButton
            text="Book My Experience"
            bgColor="#EB8912"
            isMobile={false}
            icon={null}
            className={`mobile-sidebar-cta-button w-full max-w-[200px] justify-center px-4 py-3 ${styles.bookButton}`}
            iconWrapperClassName="w-8 h-8"
            onClick={handleBookMyExperienceClick}
            // CTAButton sets a small default font-size in its module;
            // use inline style here so the mobile sidebar can override reliably.
            style={{ fontSize: 12 }}
          />
        </div>

        {/* Announcement Bar */}
        <AnnouncementBar variant="mobileSidebar" />

        {/* Footer Navigation - Dark Brown */}
        <footer
          className={`px-4 py-4 flex items-center justify-around ${styles.footer}`}
        >
          {/* FAQs */}
          <Link href="/faqs" className={styles.footerItem}>
            <span className={styles.footerIconBox} aria-hidden="true">
              <span
                className={`material-symbols-outlined ${styles.footerMaterialIcon}`}
              >
                contact_support
              </span>
            </span>
            <span className={styles.footerLinkText}>FAQS</span>
          </Link>

          {/* MAPS */}
          <Link href="/map" className={styles.footerItem}>
            <span className={styles.footerIconBox} aria-hidden="true">
              <MapsIcon
                width={24}
                height={24}
                className={styles.footerSvgIcon}
              />
            </span>
            <span className={styles.footerLinkText}>MAPS</span>
          </Link>

          {/* CONTACT */}
          <Link href="/contact-us" className={styles.footerItem}>
            <span className={styles.footerIconBox} aria-hidden="true">
              <span
                className={`material-symbols-outlined ${styles.footerMaterialIcon}`}
              >
                phone_in_talk
              </span>
            </span>
            <span className={styles.footerLinkText}>CONTACT</span>
          </Link>

          {/* EVENTS */}
          {/* <Link href="/faqs" className={styles.footerItem}>
            <span className={styles.footerIconBox} aria-hidden="true">
              <CalendarIcon
                width={24}
                height={24}
                className={styles.footerSvgIcon}
              />
            </span>
            <span className={styles.footerLinkText}>EVENTS</span>
          </Link> */}

          {/* WAIVER */}
          <Link
            href="https://waiver.smartwaiver.com/w/qoje9cocba28nabtjzgt6e/web"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.footerItem}
          >
            <span className={styles.footerIconBox} aria-hidden="true">
              <WaiverIcon
                width={24}
                height={24}
                className={styles.footerSvgIcon}
              />
            </span>
            <span className={styles.footerLinkText}>WAIVER</span>
          </Link>
        </footer>
      </aside>
    </>
  );
}
