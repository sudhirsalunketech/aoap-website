import { COLORS } from "@/constants/colors";
import Image from "next/image";
import React from "react";

// Type definition for card data
type CardData = {
  step: number; // Step number (1, 2, 3, etc.)
  icon: React.ReactNode | string; // Can be a React component or image path
  heading: string;
  instruction: string;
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
// const cardsData: CardData[] = [
//   {
//     step: 1,
//     icon: "/icons/planning-call.svg",
//     heading: "The Planning Call",
//     instruction:
//       "One of our pre-arrival reps will call you personally. We will help you build your perfect itinerary. We’ll look at our schedule together and lock in the exact day and time for your 4-hour fishing hunt.",
//   },
//   {
//     step: 2,
//     icon: "/icons/free-ride.svg", // Change this to a different icon component or image path
//     heading: "The Free Ride", // Change this heading
//     instruction:
//       "You don’t need to worry about driving or directions. On the day of your trip, we’ll pick you up at the resort and take you to the marina. After the 4-hour trip, we’ll bring you back to your cabin.", // Change this paragraph
//   },
//   {
//     step: 3,
//     icon: "/icons/foods-drinks.svg", // Change this to a different icon component or image path
//     heading: "Food & Drinks on the Boat", // Change this heading
//     instruction:
//       "Since you are at an all-inclusive resort, your meals are already covered. We will provide snacks and drinks from our chef-prepared meal plan so you can stay energized while you fight the giants.", // Change this paragraph
//   },
//   {
//     step: 4,
//     icon: "/icons/hunt.svg", // Change this to a different icon component or image path
//     heading: "The Hunt Itself", // Change this heading
//     instruction:
//       "Your first 10 minutes are all about meeting your pro-guide and getting off the dock. Then, you spend over 4 hours on the water. We do several sessions of 'Scoping' and 'Trolling' to make sure everyone in your group gets a chance to feel the rush of the catch.", // Change this paragraph
//   },
// ];
const cardsData: CardData[] = [
  {
    step: 1,
    icon: "/icons/planning-call.svg",
    heading: "The Planning Call",
    instruction:
      "One of our pre-arrival reps will call you personally to plan your itinerary and schedule the exact day and time for your 4-hour fishing hunt.",
  },
  {
    step: 2,
    icon: "/icons/free-ride.svg",
    heading: "The Free Ride",
    instruction:
      "No need to worry about driving. On the day of your trip, we’ll pick you up from the resort, take you to the marina, and bring you back after the 4-hour adventure.",
  },
  {
    step: 3,
    icon: "/icons/foods-drinks.svg",
    heading: "Food & Drinks on the Boat",
    instruction:
      "Since you're at an all-inclusive resort, meals are covered. We’ll provide snacks and drinks from our chef-prepared plan to keep you energized on the water.",
  },
  {
    step: 4,
    icon: "/icons/hunt.svg",
    heading: "The Hunt Itself",
    instruction:
      "Meet your pro-guide, head out from the dock, and spend over 4 hours on the water. We’ll run multiple scoping and trolling sessions so everyone gets a chance to feel the thrill of the catch.",
  },
];
const HowItWork = () => {
  return (
    <section className="relative w-full">
      {/* Content */}
      <div className="w-full">
        <div className="w-full lg:w-[80%] xl:max-w-[1400px] 2xl:max-w-[1400px] mx-auto relative pt-8 md:pt-12">
          {/* Heading */}
          <div className="w-full px-4 md:px-6">
            <h2 className="text-3xl text-[var(--brand-black)] font-bold text-center">
              We Handle the Details.
              <br />{" "}
              <span className="text-[var(--brand-orange)]">
                {" "}
                You Handle the Adventure.
              </span>
            </h2>
            <p className="text-sm text-center mt-2">
              {" "}
              We want your trip to be as smooth as the water at sunrise. From
              the moment you book your 4-night stay, <br /> our team goes to
              work for you.
            </p>
          </div>

          {/* Grid Cards */}
          <div className="w-full px-4 mt-10 md:mt-16 z-10 relative pb-20">
            <div className="container mx-auto xl:max-w-[1200px] 2xl:max-w-[1200px]">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-20 gap-6 lg:gap-4">
                {cardsData.map((card, index) => (
                  <div key={index} className="flex flex-col relative">
                    {/* Step Number Icon - Positioned at left corner, fixed position */}
                    <div className="absolute -top-12 lg:-top-13 left-0 z-20">
                      <Image
                        src={`/images/invest-with-us-images/${
                          card.step === 1
                            ? "one"
                            : card.step === 2
                              ? "two"
                              : card.step === 3
                                ? "three"
                                : "four"
                        }-icon.png`}
                        alt={`Step ${card.step}`}
                        width={45}
                        height={45}
                        className="object-contain"
                      />
                    </div>

                    {/* Step Text - Centered at top of card, fixed position */}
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
                      className="flex-1 px-4 pt-8"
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
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWork;
