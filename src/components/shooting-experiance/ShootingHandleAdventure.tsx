import { COLORS } from "@/constants/colors";
import Image from "next/image";

type CardData = {
  step: number;
  icon: string;
  heading: string;
  instruction: string;
};

const shootingCardsData: CardData[] = [
  {
    step: 1,
    icon: "/icons/planning-call.svg",
    heading: "The Planning Call",
    instruction:
      "One of our pre-arrival reps will call you personally to confirm your group size, experience levels, and schedule the exact day and time for your 3-Gun Experience.",
  },
  {
    step: 2,
    icon: "/icons/free-ride.svg",
    heading: "The Gear Setup",
    instruction:
      "No need to bring anything. When you arrive at the range, every firearm, round of ammunition, and piece of safety equipment is already staged and ready for your group. Just show up.",
  },
  {
    step: 3,
    icon: "/icons/foods-drinks.svg",
    heading: "The Safety Briefing",
    instruction:
      "Your certified instructor walks every shooter through a full safety briefing before anyone touches a firearm. Whether it's your first time or your hundredth, we run the same professional protocol every session.",
  },
  {
    step: 4,
    icon: "/icons/hunt.svg",
    heading: "The Experience Itself",
    instruction:
      "Meet your instructor at the range, move through pistol, shotgun, and rifle platforms across live targets, and find out who in your group has what it takes to take home the GOAT Trophy.",
  },
];

const renderIcon = (icon: string) => (
  <Image
    src={icon}
    alt=""
    width={40}
    height={40}
    className="object-contain w-10 h-10"
  />
);

export default function ShootingHandleAdventure() {
  return (
    <section className="relative w-full">
      <div className="w-full">
        <div className="w-full lg:w-[80%] xl:max-w-[1400px] 2xl:max-w-[1400px] mx-auto relative pt-8 md:pt-12">
          <div className="w-full px-4 md:px-6">
            <h2 className="text-3xl md:text-4xl 2xl:text-5xl text-[var(--brand-black)] font-bold text-center">
              We Handle the Details.
              <br />{" "}
              <span className="text-[var(--brand-orange)]">
                You Handle the Trigger.
              </span>
            </h2>
            <p className="text-base text-center mt-2">
              We want your range day to be as smooth as your best shot. From the
              moment you book your stay with AOAP, our team goes to work for
              you.
            </p>
          </div>

          <div className="w-full px-4 mt-16 md:mt-16 z-10 relative pb-20">
            <div className="container mx-auto xl:max-w-[1200px] 2xl:max-w-[1200px]">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-20 gap-6 lg:gap-4">
                {shootingCardsData.map((card, index) => (
                  <div key={index} className="flex flex-col relative">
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

                    <Image
                      src="/images/invest-with-us-images/top-grunge-border.png"
                      alt=""
                      width={420}
                      height={56}
                      className="w-full h-auto absolute top-0 left-0 object-cover pointer-events-none select-none z-10"
                    />

                    <div
                      className="flex-1 px-4 pt-8"
                      style={{ backgroundColor: COLORS.lightOrange200 }}
                    >
                      <div className="flex justify-center">
                        {renderIcon(card.icon)}
                      </div>

                      <h3 className="text-[var(--brand-black)] text-center mb-4 text-xl md:text-lg !font-bold 2xl:text-xl drop-shadow-[0.2px_0.2px_0_rgba(0,0,0,0.1)]">
                        {card.heading}
                      </h3>

                      <div
                        className="h-[1px] my-4"
                        style={{
                          background: `linear-gradient(to right, ${COLORS.lightOrange200}, ${COLORS.brandOrange}, ${COLORS.lightOrange200})`,
                        }}
                      />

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
                        <p className="text-lg md:text-sm 2xl:text-lg flex-1">
                          {card.instruction}
                        </p>
                      </div>
                    </div>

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
}
