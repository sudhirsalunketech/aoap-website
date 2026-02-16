"use client";

import Image from "next/image";

const bulletItems = [
  "The $1,000 Private Charter (Free for the next 30 bookings).",
  'The "All-Inclusive" Freedom (Meals, racing, and trails are all covered).',
  "The Price Lock (Save 10% before our rates increase on [Date]).",
];

export default function DontMissBoatSection() {
  return (
    <section className="relative w-full overflow-x-clip overflow-y-visible bg-black">
      <div
        className="relative w-full overflow-x-clip overflow-y-visible"
        style={{ backgroundColor: "var(--brand-black)" }}
      >
        <div className="hidden lg:block absolute right-[10%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#F5A039] blur-[100px] opacity-40 pointer-events-none" />

        <div className="relative z-10 w-full max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center px-6 sm:px-10 md:px-14 lg:px-16 py-8 sm:py-10 lg:py-10 lg:h-[340px]">
          {/* Image — shown first on mobile, second (right) on desktop */}
          <div className="relative flex justify-center lg:justify-end order-1 lg:order-2 overflow-hidden lg:overflow-visible">
            {/* All-around glow effect — #F5A039 */}
            <div
              className="hidden lg:block absolute w-[calc(100%+60px)] h-[calc(100%+60px)] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-3xl pointer-events-none"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(245,160,57,0.5) 0%, rgba(245,160,57,0.25) 40%, rgba(245,160,57,0.08) 65%, transparent 85%)",
                filter: "blur(30px)",
              }}
            />
            <div className="relative w-full max-w-[340px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-[480px] aspect-[4/3] lg:aspect-auto lg:h-[405px] lg:-mt-[66px] lg:-mb-[50px] rounded-2xl overflow-hidden shadow-none lg:shadow-[0_0_50px_15px_rgba(245,160,57,0.3),0_0_20px_5px_rgba(245,160,57,0.2)]">
              <Image
                src="/images/offers/boat-family.png"
                alt="Family Fishing on Boat"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Text Content — shown second on mobile, first (left) on desktop */}
          <div className="text-white flex flex-col gap-3 order-2 lg:order-1">
            <h2
              className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold  leading-[1.15]"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              Don&rsquo;t Miss the Boat. Literally.
            </h2>

            <p className="text-xs sm:text-sm md:text-sm text-white">
              Opportunities like this don&rsquo;t happen often. You have a
              choice to make. You can book a &ldquo;standard&rdquo; vacation
              somewhere else and pay for every meal, every ride, and every
              memory. Or, you can join us at AOAP.
            </p>

            <p className="font-bold text-xs sm:text-base md:text-base leading-[1.5] mt-1">
              By booking your 4-night stay today, you aren&rsquo;t just getting
              a luxury cabin.
              <br />
              You are securing:
            </p>

            <ul className="flex flex-col gap-3 mt-1">
              {bulletItems.map((item, index) => (
                <li key={index} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-[22px] h-[22px]">
                    <Image
                      src="/images/offers/bullets.png"
                      alt="checkmark"
                      width={22}
                      height={22}
                      className="w-full h-full object-contain"
                      unoptimized
                    />
                  </div>
                  <span className="text-xs sm:text-sm md:text-sm leading-normal">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
