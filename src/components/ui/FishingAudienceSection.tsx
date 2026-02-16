import React from "react";
import Image from "next/image";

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
    image: "/images/offers/families.png",
  },
  {
    title: "For Groups & Friends",
    description:
      "Bring your best friends for a high-intensity morning on the water. It's the perfect way to kick off the day before heading back to the resort for a chef-prepared lunch and your next adventure.",
    image: "/images/offers/friend-groups.png",
  },
];

const FishingAudienceSection: React.FC = () => {
  return (
    <section className="w-full bg-white py-10 sm:py-14 md:py-20 px-4 sm:px-6">
      <div className="max-w-[1150px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-10">
        <div className="text-center lg:text-left">
          <h2 className="text-[24px] sm:text-[28px] md:text-[34px] leading-[1.2] font-bold text-[#000000]">
            Whether You Want a Quiet <br className="hidden md:block" />
            Date or a Family Battle, <br className="hidden md:block" />
            <span className="text-[#F5A623]">We&apos;ve Got You.</span>
          </h2>

          <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-[#000000] max-w-[420px] leading-relaxed mx-auto lg:mx-0">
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
              className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 border border-[#F5A623] rounded-xl p-4 sm:p-6 hover:shadow-md transition"
            >
              <div className="w-full sm:w-[220px] h-[160px] sm:h-[140px] relative flex-shrink-0">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover rounded-lg"
                />
              </div>

              <div className="text-center sm:text-left">
                <h3 className="text-sm sm:text-base font-semibold text-[#000000]">
                  {card.title}
                </h3>

                <p className="text-xs sm:text-sm text-[#000000] mt-2 leading-relaxed">
                  {card.description}
                </p>
              </div>
            </div>
          ))}
          <div className="text-center mt-3">
            <p className="text-sm sm:text-base font-semibold text-[#000000]">
              If you are looking to have fun, try something new, and make a
              memory that sticks,
            </p>
            <p className="text-sm sm:text-base font-semibold text-[#F5A623] mt-1">
              This boat is for you.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FishingAudienceSection;
