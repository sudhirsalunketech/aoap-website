// "use client";

// import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
// import { Syne } from "next/font/google";
// import Image from "next/image";
// import React from "react";

// const syne = Syne({
//   subsets: ["latin"],
//   weight: ["600"],
// });

// type HeroHeaderV2Props = {
//   /** Background image URL for the hero section */
//   bgImage: string;
//   /** Text displayed in the vector/brush stroke badge */
//   vectorText?: string;
//   /** Main heading text */
//   heading?: string;
//   /** Description text below the heading */
//   description?: string;
//   /** CTA button text (defaults to "Book My Experience") */
//   bookingCTAText?: string;
//   /** CTA button link URL */
//   bookingCTALink?: string;
//   /** When false, sticky header shows booking widget instead of nav links. Omit or true = nav links on sticky (default). */
//   stickyShowsNavLinks?: boolean;
// };

// /**
//  * HeroHeaderV2 - Complete hero header with navbar
//  *
//  * A V2 replacement for HeroHeader that uses MainNavbarV2.
//  * Renders a full hero section with:
//  * - MainNavbarV2 (handles sticky navbar, booking widgets, etc.)
//  * - Hero background image
//  * - Green content card with vectorText, heading, and description
//  *
//  * Usage:
//  * ```tsx
//  * <HeroHeaderV2
//  *   bgImage="/images/hero.png"
//  *   vectorText="About Us"
//  *   heading="Where Adventure Meets Unforgettable Experiences"
//  *   description="More than just a destination..."
//  *   bookingCTAText="Book My Experience"
//  *   bookingCTALink="https://example.com"
//  * />
//  * ```
//  */
// export default function HeroHeaderV2({
//   bgImage,
//   vectorText,
//   heading,
//   description,
//   bookingCTAText,
//   bookingCTALink,
//   stickyShowsNavLinks,
// }: HeroHeaderV2Props) {
//   return (
//     <div className="relative w-full bg-white">
//       {/* ================= NAVBAR V2 ================= */}
//       <MainNavbarV2 stickyShowsNavLinks={stickyShowsNavLinks} />

//       {/* ================= HERO SECTION ================= */}
//       {/* pt-[90px] reduces effective content height, positioning green card higher (visible on load) */}
//       <section className="mb-[220px] md:mb-[180px] h-[60vh] min-h-[60vh] w-full pt-[90px] md:h-[60vh] z-10">
//         {/* Background image */}
//         <div
//           className="absolute inset-0 bg-cover bg-center bg-no-repeat"
//           style={{ backgroundImage: `url(${bgImage})` }}
//         >
//           <div className="absolute inset-0 bg-black/30" />
//         </div>

//         {/* ================= GREEN CONTENT CARD ================= */}
//         {/* <div className="absolute bottom-[-150px] sm:bottom-[-110px] md:bottom-[-130px] left-1/2 z-10 w-[92%] max-w-[900px] -translate-x-1/2"> */}
//         <div className="absolute bottom-[-150px] sm:bottom-[-110px] md:bottom-[-130px] left-1/2 z-10 w-[100%] sm:w-[92%] max-w-[900px] -translate-x-1/2">
//           {/* Top border */}
//           <Image
//             src="/images/hero-header-images/top-grunge-border.png"
//             alt="top border"
//             width={1600}
//             height={40}
//             className="block h-[40px] w-full object-cover"
//           />

//           {/* Green card content */}
//           <div
//             className="relative w-full bg-[#2E4A38]/100 px-6 py-10 text-center bg-cover bg-center bg-no-repeat"
//             style={{ backgroundImage: `url(/images/about-us-bg.png)` }}
//           >
//             {vectorText && (
//               <div className="relative mx-auto mb-3 w-fit">
//                 <Image
//                   src="/images/hero-header-images/vector.png"
//                   alt="brush stroke"
//                   width={330}
//                   height={120}
//                   className="w-[260px] sm:w-[300px] md:w-[330px] object-contain"
//                 />

//                 <span
//                   className={`${syne.className} absolute inset-0 flex items-center justify-start pl-8 text-[26px] sm:text-[30px] md:text-[36px] leading-[40px] text-white whitespace-nowrap`}
//                 >
//                   {vectorText}
//                 </span>
//               </div>
//             )}

//             {heading && (
//               <p className="mb-4 mt-2 text-2xl text-white">{heading}</p>
//             )}

//             {description && (
//               <p className="mx-auto max-w-[600px] text-sm text-white/85">
//                 {description}
//               </p>
//             )}
//           </div>

//           {/* Bottom border */}
//           <Image
//             src="/images/hero-header-images/grunge-border-bottom.png"
//             alt="bottom border"
//             width={1600}
//             height={45}
//             className="block h-0 sm:h-[45px] w-full object-cover -mt-2"
//           />
//         </div>
//       </section>
//     </div>
//   );
// }

"use client";

import { MainNavbarV2 } from "@/components/common/MainNavbarV2";
import { Syne } from "next/font/google";
import Image from "next/image";
import React from "react";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600"],
});

type HeroHeaderV2Props = {
  /** Background image URL for the hero section */
  bgImage: string;
  /** Text displayed in the vector/brush stroke badge */
  vectorText?: string;
  /** Main heading text */
  heading?: string;
  /** Description text below the heading */
  description?: string;
  /** CTA button text (defaults to "Book My Experience") */
  bookingCTAText?: string;
  /** CTA button link URL */
  bookingCTALink?: string;
  /** When false, sticky header shows booking widget instead of nav links. Omit or true = nav links on sticky (default). */
  stickyShowsNavLinks?: boolean;
};

/**
 * HeroHeaderV2 - Complete hero header with navbar
 *
 * A V2 replacement for HeroHeader that uses MainNavbarV2.
 * Renders a full hero section with:
 * - MainNavbarV2 (handles sticky navbar, booking widgets, etc.)
 * - Hero background image
 * - Green content card with vectorText, heading, and description
 *
 * Usage:
 * ```tsx
 * <HeroHeaderV2
 *   bgImage="/images/hero.png"
 *   vectorText="About Us"
 *   heading="Where Adventure Meets Unforgettable Experiences"
 *   description="More than just a destination..."
 *   bookingCTAText="Book My Experience"
 *   bookingCTALink="https://example.com"
 * />
 * ```
 */
export default function HeroHeaderV2({
  bgImage,
  vectorText,
  heading,
  description,
  bookingCTAText,
  bookingCTALink,
  stickyShowsNavLinks,
}: HeroHeaderV2Props) {
  return (
    <div className="relative w-full bg-white">
      {/* ================= NAVBAR V2 ================= */}
      <MainNavbarV2 stickyShowsNavLinks={stickyShowsNavLinks} />

      {/* ================= HERO SECTION ================= */}
      {/* pt-[90px] reduces effective content height, positioning green card higher (visible on load) */}
      <section className="mb-[120px] md:mb-[180px] h-[60vh] min-h-[60vh] w-full pt-[90px] md:h-[60vh] z-10">
        {/* Background image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bgImage})` }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>

        {/* ================= GREEN CONTENT CARD ================= */}
        {/* Mobile: Absolute positioning to overlap hero, Desktop: Relative positioning */}
        <div className="absolute bottom-[-80px] sm:relative sm:bottom-[-180px] left-0 sm:left-auto right-0 sm:right-auto w-full sm:w-full z-10">
          {/* Background image container with proper height */}
          <div className="relative w-full min-h-[280px] sm:min-h-[300px] overflow-visible">
            <Image
              src="/images/hero-header-images/bg-green.png"
              alt="green texture background"
              fill
              priority
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 92vw, 900px"
              className="object-contain object-center sm:object-contain sm:object-center scale-110 sm:scale-100 md:scale-100"
            />

            {/* Content layer - all content inside green card */}
            <div className="relative z-10 px-5 sm:px-6 py-7 sm:py-10 text-center">
              {vectorText && (
                <div className="relative mx-auto mb-4 sm:mb-3 inline-block">
                  <span
                    className={`${syne.className} relative z-10 inline-block px-10 py-2 text-[26px] sm:text-[30px] md:text-[36px] leading-[40px] text-white whitespace-nowrap`}
                  >
                    {vectorText}
                  </span>
                  <Image
                    src="/images/hero-header-images/vector.png"
                    alt="brush stroke"
                    width={330}
                    height={120}
                    className="absolute inset-0 w-full h-full object-contain"
                  />
                </div>
              )}

              {heading && (
                <p className="mb-3 sm:mb-4 mt-1 sm:mt-2 text-lg sm:text-2xl text-white font-normal leading-tight">
                  {heading}
                </p>
              )}

              {description && (
                <p className="mx-auto max-w-[600px] text-xs sm:text-sm text-white/85 leading-relaxed whitespace-normal">
                  {description}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
