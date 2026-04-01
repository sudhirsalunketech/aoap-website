"use client";

import Image from "next/image";

const BULLET_ITEMS = [
  "The $1,000 Private Charter (Free for the next 30 bookings).",
  'The "All-Inclusive" Freedom (Meals, racing, and trails are all covered).',
  "Limited Time Offer For Grand Opening ( Offer expires April 1st.).",
];

const orangeGlowStyle = {
  background:
    "radial-gradient(ellipse at center, rgba(245,160,57,0.5) 0%, rgba(245,160,57,0.25) 40%, rgba(245,160,57,0.08) 65%, transparent 85%)",
  filter: "blur(30px)",
} as const;

const orangeGlowMobileStyle = {
  background:
    "radial-gradient(ellipse at center, rgba(245,160,57,0.6) 0%, rgba(245,160,57,0.4) 30%, rgba(245,160,57,0.2) 55%, transparent 75%)",
  filter: "blur(35px)",
} as const;

const desktopImageShadow = {
  boxShadow:
    "0 0 50px 15px rgba(245,160,57,0.3), 0 0 20px 5px rgba(245,160,57,0.2)",
} as const;

const mobileImageShadow = {
  boxShadow:
    "0 0 60px 20px rgba(245,160,57,0.4), 0 0 25px 8px rgba(245,160,57,0.3)",
} as const;

export default function DontMissBoatSection() {
  return (
    <section className="relative w-full overflow-x-clip overflow-y-visible py-12 lg:py-24">
      <div
        className="relative w-full overflow-x-clip overflow-y-visible"
        style={{ backgroundColor: "var(--brand-black)" }}
      >
        {/* Background glow — desktop only */}
        <div
          className="absolute top-1/2 hidden lg:block w-96 h-96 rounded-full opacity-40 pointer-events-none"
          style={{
            right: "10%",
            transform: "translateY(-50%)",
            backgroundColor: "var(--brand-orange)",
            filter: "blur(100px)",
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-center px-5 sm:px-10 md:px-14 lg:px-16 py-8 sm:py-10 lg:py-10">
          {/* Image — inside grid on desktop only */}
          <div className="hidden lg:flex relative justify-end order-2 overflow-visible">
            {/* All-around glow effect */}
            <div
              className="absolute inset-0 -m-8 rounded-3xl pointer-events-none"
              style={orangeGlowStyle}
            />
            <div
              className="relative w-full max-w-lg aspect-video -mt-16 -mb-12 rounded-2xl overflow-hidden"
              style={desktopImageShadow}
            >
              <Image
                src="/images/offers/boat-family.png"
                alt="Family Fishing on Boat"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="text-white flex flex-col gap-3 order-1 text-center lg:text-left">
            <h2
              className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight"
              style={{ fontFamily: "var(--font-syne)" }}
            >
              <span className="whitespace-nowrap">
                Don&rsquo;t Miss the Boat.
              </span>
              <br />
              Literally.
            </h2>

            <p className="text-base md:text-sm 2xl:text-base text-white leading-relaxed">
              Opportunities like this don&rsquo;t happen often. You have a
              choice to make. You can book a &ldquo;standard&rdquo; vacation
              somewhere else and pay for every meal, every ride, and every
              memory. Or, you can join us at AOAP.
            </p>

            {/* <p className="font-bold text-md sm:text-base leading-relaxed mt-1 text-left">
              By booking your 4-night stay today, you aren&rsquo;t just getting
              a luxury cabin. You are securing:
            </p>

            <ul className="flex flex-col gap-4 mt-1 text-left">
              {BULLET_ITEMS.map((item, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="shrink-0 w-6 h-6 mt-0.5">
                    <Image
                      src="/images/offers/bullets.webp"
                      alt="checkmark"
                      width={22}
                      height={22}
                      className="w-full h-full object-contain"
                      unoptimized
                    />
                  </div>
                  <span className="text-xl md:text-sm leading-relaxed">
                    {item}
                  </span>
                </li>
              ))}
            </ul> */}
          </div>
        </div>

        {/* Extra bottom space on mobile for the overlapping image */}
        <div className="lg:hidden h-44" />
      </div>

      {/* Mobile Image — overlaps the dark section */}
      <div className="lg:hidden relative z-20 flex justify-center -mt-44 px-5">
        <div className="relative max-w-xs w-full">
          {/* Glow effect behind image */}
          <div
            className="absolute -inset-6 rounded-3xl pointer-events-none z-0"
            style={orangeGlowMobileStyle}
          />
          <div
            className="relative z-10 w-full rounded-2xl overflow-hidden"
            style={{ aspectRatio: "4 / 3", ...mobileImageShadow }}
          >
            <Image
              src="/images/offers/boat-family.png"
              alt="Family Fishing on Boat"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
