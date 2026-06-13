"use client";

import { Suspense, useEffect, useState } from "react";

import { HeroHeaderSectionV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import ItinerarySection from "@/components/itineraries/ItinerarySection";
import MobileSidebar from "@/components/MobileSidebar";

import { useMobile } from "@/hooks/useMobile";
import { cn } from "@/lib/utils";

import styles from "./itineraries.module.scss";

function ItinerariesPageContent() {
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow =
      isMobileMenuOpen && isMobile ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen, isMobile]);

  return (
    <div className={cn(styles.itinerariesPage, styles.pagerWrapper)}>
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      <main>
        <HeroHeaderSectionV2
          bgImage="/images/itineraries/itineraries-hero.webp"
          heading="Example Itineraries for Every Kind of Explorer"
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        >
          <div className={styles.introSection}>
            <div className={styles.introContent}>
              <h2 className={styles.introTitle}>
                Your Adventure,{" "}
                <span className={styles.introTitleHighlight}>Planned.</span>
              </h2>
              <p className={styles.introDescription}>
                Not sure how to plan your stay? We&apos;ve mapped out sample
                itineraries to help you make the most of AOAP — whether
                you&apos;re chasing adrenaline, planning a romantic escape, or
                traveling with the whole crew.
              </p>
            </div>
          </div>
        </HeroHeaderSectionV2>

        <ItinerarySection className="!mt-6" />
        <ScenicFooterBlock />
      </main>
    </div>
  );
}

export default function ItinerariesPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ItinerariesPageContent />
    </Suspense>
  );
}
