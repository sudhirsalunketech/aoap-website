import React from "react";
import Image from "next/image";
import { COLORS } from "@/constants/colors";

// Type definition for card data
type CardData = {
  step: number; // Step number (1, 2, 3, etc.)
  icon: React.ReactNode | string; // Can be a React component or image path
  heading: string;
  instruction: string;
  urgencyMessage: string;
};

// Helper function to render icon (handles both React components and image paths)
const renderIcon = (icon: React.ReactNode | string) => {
  if (typeof icon === "string") {
    return (
      <Image
        src={icon}
        alt=""
        width={40}
        height={40}
        className="object-contain w-10 h-10"
      />
    );
  }
  return icon;
};

// Easy to modify card data - change any field here
const cardsData: CardData[] = [
  {
    step: 1,
    icon: "/icons/base-camp.svg",
    heading: "Secure Your Basecamp",
    instruction:
      "Click 'Book Now' and claim your dates before they're gone. Choose from five distinct cabin styles built for the way you adventure — from the adrenaline-ready Trackside Units steps from the course to the secluded Pond Cabin for those who want to unwind as hard as they compete. Spots move fast — this is the kind of trip people plan their year around.",
    urgencyMessage:
      "Peak weekends sell out first — lock yours in before your dates are gone.",
  },
  {
    step: 2,
    icon: "/icons/thrills.svg", // Change this to a different icon component or image path
    heading: "Curate Your Thrills", // Change this heading
    instruction:
      "Once you're booked, your dedicated concierge reaches out to build your custom itinerary from the ground up. Lock in your Racing Clinic sessions, guided expeditions, and every experience in between — all dialed in before you ever hit the road. And if you haven't heard about our Night Rides yet, ask. They're the highest-rated experience on the property for a reason.",
    urgencyMessage:
      "Reply early — popular sessions fill fast once your concierge reaches out.",
  },
  {
    step: 3,
    icon: "/icons/unleash.svg", // Change this to a different icon component or image path
    heading: "Arrive & Unleash", // Change this heading
    instruction:
      "Check-in starts at 3 PM — and we don't waste a minute. You'll barely have your bags down before you're seated for your first 3-course dinner, fueling up for everything ahead. From that moment on, your gear is staged, your meals are handled, and the track is waiting. No wallets, no logistics, no stress — just wide-open Oklahoma terrain and pure, unfiltered adventure.",
    urgencyMessage:
      "Show up ready to ride — we’ll have your adventure lined up before you unpack.",
  },
];

const HowItWork = () => {
  return (
    <section className="relative w-full">
      {/* Image Component - Only shown on md and above */}
      <div className="hidden md:block">
        <Image
          src="/images/how-it-work-bg.png"
          alt=""
          width={1920}
          height={800}
          className="w-full md:mt-110 lg:mt-70 object-contain"
          priority
        />
      </div>

      {/* Content - Normal flow on mobile, absolute on md+ */}
      <div className="md:absolute md:inset-0 w-full md:h-full">
        <div className="w-full lg:w-[80%] xl:w-[58%] xl:max-w-[1400px] 2xl:max-w-[1400px] mx-auto md:h-full relative py-8 md:py-0">
          {/* Heading */}
          <div className="md:absolute md:top-8 md:left-1/2 md:-translate-x-1/2 w-full px-4 md:px-6 pt-8 md:pt-20">
            <h2 className="text-3xl text-[var(--brand-black)] font-bold text-center">
              How it Works
            </h2>
          </div>

          {/* Grid Cards */}
          <div className="md:absolute md:top-60 md:left-1/2 md:-translate-x-1/2 w-full px-4 mt-8 md:mt-0 z-10 relative pb-40 md:pb-0">
            <div className="container mx-auto xl:max-w-[1200px] 2xl:max-w-[1200px]">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-y-20 gap-6 md:gap-4">
                {cardsData.map((card, index) => (
                  <div
                    key={index}
                    className="flex flex-col relative md:sticky md:top-60"
                  >
                    {/* Step Number Icon - Positioned at left corner, fixed position */}
                    <div className="absolute -top-13 left-0 z-20">
                      <Image
                        src={`/images/invest-with-us-images/${card.step === 1 ? "one" : card.step === 2 ? "two" : "three"}-icon.png`}
                        alt={`Step ${card.step}`}
                        width={45}
                        height={45}
                        className="object-contain"
                      />
                    </div>

                    {/* Step Text - Centered at top of card, fixed position */}
                    <div
                      className="absolute z-20 whitespace-nowrap"
                      style={{
                        top: "-13px",
                        left: "50%",
                        transform: "translateX(-50%)",
                      }}
                    >
                      <span
                        className="text-2xl font-bold left-label"
                        style={{
                          color: COLORS.brandOrange200,
                        }}
                      >
                        Step {card.step}
                      </span>
                    </div>

                    {/* Top Border - Fixed at top of card */}
                    <Image
                      src="/images/invest-with-us-images/top-grunge-border.png"
                      alt=""
                      width={420}
                      height={56}
                      className="w-full h-auto absolute top-0 left-0 object-cover pointer-events-none select-none z-10"
                    />

                    {/* Card Content */}
                    <div
                      className="flex-1 px-4 py-8"
                      style={{ backgroundColor: COLORS.lightOrange200 }}
                    >
                      {/* Icon */}
                      <div className="flex justify-center">
                        {renderIcon(card.icon)}
                      </div>

                      {/* Heading */}
                      <h3
                        className="text-[var(--brand-black)] text-center mb-4"
                        style={{
                          fontFamily: "Poppins, sans-serif",
                          fontSize: "1rem",
                          fontWeight: 900,
                          WebkitTextStroke: "0.2px",
                          textShadow: "0.2px 0.2px 0px rgba(0,0,0,0.1)",
                          letterSpacing: "0.01em",
                        }}
                      >
                        {card.heading}
                      </h3>

                      {/* Horizontal Line with Gradient */}
                      <div
                        className="h-[1px] my-4"
                        style={{
                          background: `linear-gradient(to right, ${COLORS.lightOrange200}, ${COLORS.brandOrange}, ${COLORS.lightOrange200})`,
                        }}
                      />

                      {/* Instruction Text with Checkmark */}
                      <div className="flex items-start gap-1 mb-6">
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-6 h-6 flex items-center justify-center">
                            <Image
                              src="/icons/orange-tick.svg"
                              alt=""
                              width={40}
                              height={40}
                              className="object-contain w-6 h-6"
                            />
                          </div>
                        </div>
                        <p className="text-xs flex-1">{card.instruction}</p>
                      </div>

                      {/* Urgency Message */}
                      <p
                        className="text-xs italic"
                        style={{
                          color: COLORS.brandOrange200,
                          fontWeight: 900,
                          fontFamily: "Poppins, sans-serif",
                          WebkitTextStroke: "0.3px",
                          textShadow: "0.1px 0.1px 0px rgba(0,0,0,0.1)",
                          letterSpacing: "0.02em",
                        }}
                      >
                        {card.urgencyMessage}
                      </p>
                    </div>

                    {/* Bottom Border */}
                    <Image
                      src="/images/invest-with-us-images/bottom-grunge-border.png"
                      alt=""
                      width={420}
                      height={56}
                      className="w-full h-auto absolute bottom-0 left-0 object-cover pointer-events-none select-none z-10"
                    />
                  </div>
                ))}
              </div>
            </div>
            {/* Background Image - Only at bottom of cards grid on mobile (below md) */}
            <div
              className="md:hidden absolute bottom-0 h-60 w-screen object-contain"
              style={{
                left: "50%",
                transform: "translateX(-50%)",
                backgroundImage: "url('/images/how-it-work-bg-mobile.png')",
                backgroundSize: "contain",
                backgroundPosition: "bottom center",
                backgroundRepeat: "no-repeat",
                objectFit: "contain",
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWork;
