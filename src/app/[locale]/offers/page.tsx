"use client";

import React from "react";
import Image from "next/image";
import { useMobile } from "@/hooks/useMobile";
import CTAButtonV2 from "@/components/common/CTAButtonV2";
import { MainNavbarV2 } from "@/components/common/MainNavbarV2";

const Page = () => {
  const isMobile = useMobile();

  return (
    <>
      <MainNavbarV2 stickyShowsNavLinks={false} isHomepage={false} />

      <section
        className={`${isMobile ? "" : ""} relative ${isMobile ? "" : "h-screen min-h-[700px]"} w-full overflow-hidden ${
          isMobile ? "-mt-19" : "-mt-[180px]"
        }`}
        style={isMobile ? { height: "calc(100vh + 6rem)" } : undefined}
      >
        {/* Background image */}
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat pointer-events-none z-0"
          style={{
            backgroundImage: "url(/images/offers/offers-bg.png)",
          }}
        />

        {/* Copy, positioned over the video */}
        <div
          className={`absolute inset-0 flex !justify-around items-center ${
            isMobile ? "justify-center" : "justify-start"
          } text-white z-10`}
        >
          <div
            className={`${
              isMobile
                ? "w-full px-2 md:px-0 md:w-[90%] max-w-[340px] text-center"
                : "max-w-[580px]"
            }`}
          >
            <p
              className={`${isMobile ? "text-sm" : "text-md"} opacity-90 resort-pool`}
            >
              Let&apos;s Make This Year Memorable
            </p>
            <h1
              className={`${
                isMobile
                  ? "text-3xl leading-snug"
                  : "text-2xl md:text-4xl leading-tight"
              } font-bold`}
            >
              Book 4 Nights. Get a $1,000
              {/* Desktop Version */}
              <span className="hidden md:inline-block relative px-4 py-2">
                <Image
                  src="/icons/home-heading-bg.svg"
                  alt="heading-bg"
                  fill
                  className="object-contain"
                />
                <span className="relative z-10 whitespace-nowrap">
                  Private Fishing Charter
                </span>
              </span>
              <br />
              <span className="relative z-10 whitespace-nowrap">For Free</span>
            </h1>

            <p
              className={`mt-2 mb-2 ${isMobile ? "text-sm" : "text-xs leading-relaxed w-[80%] "} opacity-90 font-syne`}
            >
              {
                "We are giving away our most legendary AOAP experience. For a limited time, every 4-night stay includes a private, 4-hour Spoonbill Fishing Charter for your group. Experience the 'Spoonbill Capital of the World' with the best high-tech gear in the game. No experience is required—just a craving for an 80-pound adrenaline rush that you will never forget."
              }
            </p>
            {/* <p
              className={`mt-2 mb-2 ${isMobile ? "text-sm" : "text-xs leading-relaxed w-[80%] "} opacity-90 font-syne`}
            >
              {"The discount is automatically applied at checkout"}
            </p> */}
            <CTAButtonV2
              text="Claim my $1,000 Free Charter"
              variant="white"
              className="!min-h-[30px] !py-1 !text-sm"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.open(
                    "https://www.campspot.com/book/americas-outdoor-adventure-park",
                    "_blank",
                    "noopener,noreferrer"
                  );
                }
              }}
            />

            <div className={isMobile ? "flex flex-col items-center" : ""}>
              <Image
                src="/images/limited-offer.gif"
                alt="Limited Offer"
                width={150}
                height={100}
                className={`object-contain w-[100px] h-auto ${isMobile ? "" : "ml-[-10px]"}`}
                unoptimized
              />
            </div>
          </div>
          <div>
            <div className="flex flex-col">
              <h3>Why This Offer is Special</h3>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Page;
