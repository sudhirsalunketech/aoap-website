"use client";

import { Syne } from "next/font/google";
import Image from "next/image";
import React, { useEffect, useState } from "react";

import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";

const syne = Syne({ subsets: ["latin"], weight: ["600"] });

export default function Page() {
  const isMobile = useMobile();
  const [showNavbar, setShowNavbar] = useState(true);

  useEffect(() => {
    let lastY = 0;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowNavbar(window.scrollY < lastY);
          lastY = window.scrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="w-full bg-white relative">
      {/* ✅ NAVBAR ON HEADER */}
      <div
        className={`fixed top-0 left-0 right-0 z-[999] transition-transform duration-300 ${
          showNavbar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{ text: "", bgColor: "" }}
          onOpenMobileMenu={() => {}}
        />
      </div>

      {/* ✅ HERO SECTION */}
      <section className="relative w-full h-[70vh] min-h-[500px] md:h-[60vh] mb-[180px] pt-[90px]">
        {/* ================= BACKGROUND IMAGE ================= */}
        <div
          className="absolute inset-0 bg-[url('/Images/contactus-page-images/contact-bg.png')] bg-cover bg-center bg-no-repeat brightness-[1.15]"
          aria-hidden
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* ================= GREEN LET'S CONNECT BOX ================= */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-110px] w-[92%] max-w-[900px] z-10">
          <Image
            src="/Images/contactus-page-images/top-grunge-border.png"
            alt="top border"
            width={1600}
            height={40}
            className="w-full h-[40px] object-cover block"
          />

          <div className="bg-[#2E4A38] w-full text-center py-10 px-6 relative">
            <div className="relative w-fit mx-auto mb-3">
              <Image
                src="/Images/contactus-page-images/Vector-bg.png"
                alt="Brush"
                width={660}
                height={120}
                className="w-[330px] object-contain"
              />

              <span
                className={`${syne.className} absolute inset-0 flex items-center justify-start pl-8 text-white text-[30px] md:text-[36px] leading-[40px]`}
              >
                Let’s Connect
              </span>
            </div>

            <h2 className="text-white text-[22px] md:text-[26px] font-semibold mt-2 mb-4">
              We’d Love to Hear From You
            </h2>

            <p className="text-white/85 text-[14px] md:text-[15px] leading-[1.7] max-w-[780px] mx-auto">
              Whether you are planning a visit, booking an event, or just need a
              quick answer, we are here for you. Reach out any time! Schedule a
              call to explore availability and to see if this adventure would be
              appropriate for you and your team!
            </p>
          </div>

          <Image
            src="/Images/contactus-page-images/grunge-border-bottom.png"
            alt="bottom border"
            width={1600}
            height={45}
            className="w-full h-[45px] object-cover block"
          />
        </div>
      </section>
    </div>
  );
}

