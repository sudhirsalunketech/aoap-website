"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useMobile } from "@/hooks/useMobile";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import MobileSidebar from "@/components/MobileSidebar";
import smokeAnimation from "../../../../public/icons/smoke.json";
import StayCard from "../../../components/stays/StayCard";
import { stayCards } from "../../../lib/constants/stayCardsData";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";

const Page = () => {
  const isMobile = useMobile();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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

  return (
    <>
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      {/* NAVBAR */}
      <div className="fixed top-0 w-full z-50">
        <MainNavbarV2 onOpenMobileMenu={() => setIsMobileMenuOpen(true)} />
      </div>

      <section className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center bg-[url('/images/lakehouse-cabin.png')] bg-cover bg-center">
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/30"></div>
        <Image
          src="/icons/spikes-border-bottom-white.svg"
          alt="border"
          width={1920}
          height={100}
          className="absolute bottom-0 left-0 w-full h-auto pointer-events-none select-none"
        />

        {/* Heading */}
        <div className="relative z-10 text-center">
          <h1 className="text-white text-4xl font-semibold">
            Discover{" "}
            <span className="relative inline-block py-1">
              <span className="absolute inset-0 bg-[url('/images/amenities/heading-bg.png')] bg-no-repeat bg-contain bg-center"></span>
              <span className="relative z-10 text-white">Ways to Stay</span>
            </span>{" "}
            at AOAP
          </h1>
        </div>
      </section>
      <section className="py-6">
        <div className="flex flex-col items-center gap-2">
          <span className="text-center text-2xl font-semibold text-[var(--brand-black)]">
            Your Stay
            <span className="text-[var(--brand-orange)]"> Retreat </span>After
            the Ride.
          </span>
          <p className="text-center text-[var(--brand-black)] text-sm md:text-md mx-auto px-4 md:px-0 md:w-[55%]">
            Your adventure doesn&apos;t end when the day winds down. AOAP&apos;s
            cabins are designed to deliver comfort, privacy, and elevated
            hospitality — all set against the backdrop of raw outdoor beauty.
            It&apos;s where premium living meets the spirit of the wild.
          </p>
        </div>
      </section>
      <section className="relative flex flex-col mt-10 gap-10 pt-10 pb-14 md:w-[85%] mx-auto overflow-visible">
        {/* Background Image Layer - on top of borders */}
        <div
          className="absolute inset-0 z-10"
          style={{
            backgroundColor: "#4b4947",
            backgroundImage: "url('/images/what-happining-bg.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundBlendMode: "multiply",
            backgroundAttachment: "fixed",
          }}
        />

        {/* Top Border - behind background */}
        <div className="absolute left-0 w-full z-0 top-[-5px] sm:top-[-10px] md:top-[-15px] lg:top-[-25px] xl:top-[-25px] pointer-events-none">
          <Image
            src="/images/what-happen-border-top.png"
            alt=""
            width={1920}
            height={100}
            className="w-full object-contain"
            priority
          />
        </div>

        <div className="w-[90%] mx-auto flex flex-col gap-10 relative z-20">
          {stayCards.map((card) => (
            <StayCard key={card.id} data={card} />
          ))}
        </div>

        {/* Bottom Border - behind background */}
        <div className="absolute left-0 w-full z-0 bottom-[-5px] sm:bottom-[-10px] md:bottom-[-15px] lg:bottom-[-25px] xl:bottom-[-25px] pointer-events-none">
          <Image
            src="/images/what-happen-border-bottom.png"
            alt=""
            width={1920}
            height={100}
            className="w-full object-contain"
          />
        </div>
      </section>
      {/* Book My Experience CTA */}
      <div className="flex justify-center mt-12 mb-8 relative z-10">
        <CTAButtonV2
          text="Book My Experience"
          variant="orange"
          hoverAnimation={smokeAnimation}
          showAnimation={true}
          onClick={() => {
            window.open(
              "https://www.campspot.com/book/americas-outdoor-adventure-park",
              "_blank",
              "noopener,noreferrer"
            );
          }}
        />
      </div>
      <ScenicFooterBlock />
    </>
  );
};

export default Page;
