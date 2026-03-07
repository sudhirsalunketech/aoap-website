import Image from "next/image";
import React from "react";

const audienceCards = [
  {
    title: "For Couples",
    description:
      "Looking for a unique date? Trade the boring dinner for a prehistoric pursuit. Enjoy the beauty of Grand Lake and the thrill of the hunt together. It's a bonding experience like no other.",
    image: "/images/offers/couple.png",
  },
  {
    title: "For Families",
    description:
      "Give the kids a story they will tell for the rest of their lives. Our guides make the catch easy to use, so even a 10-year-old can land a fish twice their size. It's the ultimate 'big fish' story.",
    image: "/images/offers/fishing-experience-5.jpg",
  },
  {
    title: "For Groups & Friends",
    description:
      "Bring your best friends for a high-intensity morning on the water. It's the perfect way to kick off the day before heading back to the resort for a chef-prepared lunch and your next adventure.",
    image: "/images/offers/fishing-experience-4.jpg",
  },
];

const FishingAudienceSection: React.FC = () => {
  return (
    <section className="w-full py-10 md:mt-20 sm:py-14 md:py-20 px-4 sm:px-6 bg-[var(--light-orange-100)]">
      <div className="max-w-[1150px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-14">
        <div className="text-center lg:text-left lg:sticky lg:top-24 self-start">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--brand-black)]">
            Whether You Want a Quiet Date or a Family Battle,
            <span className="text-[#F5A623]"> We&apos;ve Got You.</span>
          </h2>

          <p className="mt-3 text-base text-[var(--brand-black)] max-w-[420px]mx-auto lg:mx-0">
            Our boats are for everyone. We don&apos;t do
            &quot;one-size-fits-all&quot; trips. We tailor every 4-hour hunt to
            the specific group on the boat. Whether you are looking for a
            peaceful morning or an all-out adrenaline rush, we make it happen.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:gap-6">
          {audienceCards.map((card, index) => (
            <div
              key={index}
              className="flex flex-col bg-white sm:flex-row items-start gap-4 sm:gap-6 rounded-xl p-4 hover:shadow-md transition"
            >
              <div className="w-full sm:w-[220px] h-[160px] sm:h-[140px] relative flex-shrink-0">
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
            <p className="text-lg font-semibold text-[#000000]">
              If you are looking to have fun, try something new, and make a
              memory that sticks,
            </p>
            <p className="text-lg sm:text-base font-semibold text-[#F5A623] mt-1">
              This boat is for you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FishingAudienceSection;
