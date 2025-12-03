import React from "react";

const FaqHero = () => {
  return (
    <>
      {/* OVERLAP USING NEGATIVE MARGIN */}
      <div className="w-full flex justify-center -mt-[80px]">
        {/* GREEN + BG IMAGE SECTION WITH EDGES */}
        <div
          className="
            relative 
            lg:w-[70%] 
            text-white 
            bg-[url('/images/faq/faqs-bg.png')] 
            bg-cover 
            bg-center 
            bg-no-repeat
            flex 
            justify-center 
            items-center 
            py-16
          "
          style={{ backgroundColor: "var(--accent-green)" }}
        >
          {/* TOP EDGE */}
          <img
            src="/images/faq/top-edge.png"
            alt="top edge"
            className="absolute top-[-30px] left-0 w-full pointer-events-none"
          />

          {/* CONTENT */}
          <div className="flex flex-col gap-4 items-center text-center px-6 z-10">
            <span
              className="
                bg-[url('/images/faq/faq-heading-bg.png')]
                bg-contain
                bg-center
                bg-no-repeat
                inline-block
                px-6
                py-2
                text-4xl
              "
            >
              FAQs
            </span>

            <h1 className="text-3xl leading-tight">
              Everything You Need to Know for an Epic Adventure!
            </h1>

            <p className="max-w-[850px] text-lg leading-relaxed">
              Got Questions? We’ve Got Answers! Find everything you need to know
              about your upcoming adventure. From bookings to activities, we're
              here to help! Lorem ipsum dolor sit amet. Lorem ipsum dolor sit
              amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet.
            </p>
          </div>

          {/* BOTTOM EDGE */}
          <img
            src="/images/faq/bottom-edge.png"
            alt="bottom edge"
            className="absolute bottom-[-30px] left-0 w-full pointer-events-none"
          />
        </div>
      </div>
    </>
  );
};

export default FaqHero;
