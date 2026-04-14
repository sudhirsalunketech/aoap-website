import Image from "next/image";
import React from "react";
import { shootingAudienceCards } from "@/lib/constants/shootingAudienceData";

const ShootingAudienceSection: React.FC = () => {
  return (
    <section className="w-full py-10 sm:py-14 md:py-20 px-4 sm:px-6 bg-[var(--light-orange-100)]">
      <div className="max-w-[1150px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-14">
        <div className="text-center lg:text-left lg:sticky lg:top-24 self-start">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--brand-black)]">
            Whether You&apos;re a First-Timer or a Dead-Eye
            <span className="text-[var(--brand-orange)]">
              {" "}
              We&apos;ve Got You.
            </span>
          </h2>

          <p className="mt-3 text-base text-[var(--brand-black)] max-w-[420px] mx-auto lg:mx-0">
            Our range is for everyone. We don&apos;t do
            &quot;one-size-fits-all&quot; sessions. Our certified instructors
            tailor every 3-gun experience to the specific group on the range.
            Whether you&apos;re picking up a firearm for the first time or you
            shoot competitively, we make it happen.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:gap-6">
          {shootingAudienceCards.map((card, index) => (
            <div
              key={index}
              className="flex flex-col bg-white sm:flex-row items-start gap-4 sm:gap-6 rounded-xl p-4 hover:shadow-md transition"
            >
              <div className="relative h-40 w-full flex-shrink-0 sm:h-36 sm:w-56">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover object-top rounded-lg"
                />
              </div>

              <div className="text-left">
                <h3 className="text-xl md:text-lg font-semibold text-[var(--brand-black)]">
                  {card.title}
                </h3>

                <p className="text-base md:text-sm text-black mt-2 leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
          <div className="text-center mt-3">
            <p className="text-lg font-semibold text-[var(--brand-black)]">
              If you are looking to have fun, try something new, and make a
              memory that sticks
            </p>
            <p className="text-lg sm:text-base font-semibold text-[var(--brand-orange)] mt-1">
              This range is for you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShootingAudienceSection;
