"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import CTAButton from "@/components/ui/CTAButton";
import smokeAnimation from "../../../../public/icons/smoke.json";
import StayCard, {
  type StayCardData,
} from "../../../components/stays/StayCard";

const stayCards: StayCardData[] = [
  {
    id: "1",
    image: "/images/cabin-images/cabin-image-1.png",
    imageAlt: "Luxury One Bedrooms",
    subtitle: "Cozy Comfort Meets Rustic Charm",
    title: "Luxury One Bedrooms",
    guests: "6 to 8",
    description:
      "Discover the perfect blend of relaxation and convenience in our Duplex Cabins. Ideal for families or groups, each unit offers a cozy retreat with all the essentials. Enjoy peaceful surroundings, comfortable accommodations, and a true home-away-from-home experience.",
    amenities: [
      {
        imagePath: "/images/svg/bathtub.svg",
        imageAlt: "Private Bathroom",
        label: "Private Bathroom",
      },
      {
        imagePath: "/images/svg/fridge.svg",
        imageAlt: "Mini Fridge",
        label: "Mini Fridge",
      },
      {
        imagePath: "/images/svg/microwave.svg",
        imageAlt: "Microwave",
        label: "Microwave",
      },
      {
        imagePath: "/icons/bed.svg",
        imageAlt: "King Size Bed",
        label: "King Size Bed",
      },
    ],
    link: "/stays/duplex-cabin",
    layout: "image-left",
  },
  {
    id: "2",
    image: "/images/dropdown-section-images/stay/bunk-house-cabin.png",
    imageAlt: "Family Cabins",
    subtitle: "Cozy Comfort Meets Rustic Charm",
    title: "Family Cabins",
    guests: "6 to 8",
    description:
      "Discover the perfect blend of relaxation and convenience in our Duplex Cabins. Ideal for families or groups, each unit offers a cozy retreat with all the essentials. Enjoy peaceful surroundings, comfortable accommodations, and a true home-away-from-home experience.",
    amenities: [
      {
        imagePath: "/images/svg/bathtub.svg",
        imageAlt: "Private Bathroom",
        label: "Private Bathroom",
      },
      {
        imagePath: "/images/svg/fridge.svg",
        imageAlt: "Mini Fridge",
        label: "Mini Fridge",
      },
      {
        imagePath: "/images/svg/microwave.svg",
        imageAlt: "Microwave",
        label: "Microwave",
      },
      {
        imagePath: "/icons/bed.svg",
        imageAlt: "King Size Bed",
        label: "King Size Bed",
      },
    ],
    link: "/stays/family-cabins",
    layout: "image-right",
  },
  {
    id: "3",
    image: "/images/lakehouse-cabin.png",
    imageAlt: "Lakehouse Cabin",
    subtitle: "Cozy Comfort Meets Rustic Charm",
    title: "Lakehouse Cabin",
    guests: "6 to 8",
    description:
      "Discover the perfect blend of relaxation and convenience in our Duplex Cabins. Ideal for families or groups, each unit offers a cozy retreat with all the essentials. Enjoy peaceful surroundings, comfortable accommodations, and a true home-away-from-home experience.",
    amenities: [
      {
        imagePath: "/images/svg/bathtub.svg",
        imageAlt: "Private Bathroom",
        label: "Private Bathroom",
      },
      {
        imagePath: "/images/svg/fridge.svg",
        imageAlt: "Mini Fridge",
        label: "Mini Fridge",
      },
      {
        imagePath: "/images/svg/microwave.svg",
        imageAlt: "Microwave",
        label: "Microwave",
      },
      {
        imagePath: "/icons/bed.svg",
        imageAlt: "King Size Bed",
        label: "King Size Bed",
      },
    ],
    link: "/stays/lakehouse-cabin",
    layout: "image-left",
  },
  {
    id: "4",
    image: "/images/trackside-cabin-1.png",
    imageAlt: "Trackside Cabins",
    subtitle: "Cozy Comfort Meets Rustic Charm",
    title: "Trackside Cabins",
    guests: "6 to 8",
    description:
      "Discover the perfect blend of relaxation and convenience in our Duplex Cabins. Ideal for families or groups, each unit offers a cozy retreat with all the essentials. Enjoy peaceful surroundings, comfortable accommodations, and a true home-away-from-home experience.",
    amenities: [
      {
        imagePath: "/images/svg/bathtub.svg",
        imageAlt: "Private Bathroom",
        label: "Private Bathroom",
      },
      {
        imagePath: "/images/svg/fridge.svg",
        imageAlt: "Mini Fridge",
        label: "Mini Fridge",
      },
      {
        imagePath: "/images/svg/microwave.svg",
        imageAlt: "Microwave",
        label: "Microwave",
      },
      {
        imagePath: "/icons/bed.svg",
        imageAlt: "King Size Bed",
        label: "King Size Bed",
      },
    ],
    link: "/stays/trackside-cabin",
    layout: "image-right",
  },
];

const Page = () => {
  const isMobile = useMobile();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setIsScrolled(scrollPosition > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* NAVBAR */}
      <div className="fixed top-0 w-full z-50">
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{
            text: "Book My Experience",
            bgColor: "",
            onClick: () => {
              window.open(
                "https://www.campspot.com/book/americas-outdoor-adventure-park",
                "_blank",
                "noopener,noreferrer"
              );
            },
          }}
          onOpenMobileMenu={() => {}}
          isScrolledPastGearhead={isScrolled}
          activeMenu={null}
          onActiveMenuChange={() => {}}
        />
      </div>

      <section className="relative w-full h-[300px] md:h-[500px] flex items-center justify-center bg-[url('/images/lakehouse-cabin.png')] bg-cover bg-center">
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/30"></div>
        <Image
          src="/icons/spikes-border-bottom-white.svg"
          alt="border"
          width={1920}
          height={100}
          className="absolute bottom-0 left-0 w-full h-auto pointer-events-none select-none"
        />

        {/* Heading */}
        <div className="relative z-10 text-center">
          <h1 className="text-white text-3xl md:text-4xl font-semibold">
            Discover{" "}
            <span className="relative inline-block py-1">
              <span className="absolute inset-0 bg-[url('/images/amenities/heading-bg.png')] bg-no-repeat bg-contain bg-center"></span>
              <span className="relative z-10 text-white">Ways to Stay</span>
            </span>{" "}
            at AOAP
          </h1>
        </div>
      </section>
      <section className="py-4">
        <div className="flex flex-col items-center gap-2">
          <h2 className="text-center text-3xl font-semibold">
            Your Stay
            <span className="text-[var(--brand-orange)]"> Retreat </span>After
            the Ride.
          </h2>
          <p className="text-center text-black/70 text-md mx-auto w-[55%]">
            Your adventure doesn&apos;t end when the day winds down. AOAP&apos;s
            cabins are designed to deliver comfort, privacy, and elevated
            hospitality — all set against the backdrop of raw outdoor beauty.
            It&apos;s where premium living meets the spirit of the wild.
          </p>
        </div>
      </section>
      <section
        className="relative flex flex-col mt-10 gap-10 pt-10 pb-14 w-[85%] mx-auto"
        style={{
          backgroundColor: "#4b4947",
          backgroundImage: "url('/images/what-happining-bg.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundBlendMode: "multiply",
          backgroundAttachment: "fixed",
          overflow: "visible",
        }}
      >
        {/* Top Border */}
        <div className="absolute left-0 w-full z-20 top-[-5px] sm:top-[-10px] md:top-[-15px] lg:top-[-25px] xl:top-[-25px] pointer-events-none">
          <Image
            src="/images/what-happen-border-top.png"
            alt=""
            width={1920}
            height={100}
            className="w-full object-contain"
            priority
          />
        </div>

        <div className="w-[90%] mx-auto flex flex-col gap-10 relative z-10">
          {stayCards.map((card) => (
            <StayCard key={card.id} data={card} />
          ))}
        </div>

        {/* Bottom Border */}
        <div className="absolute left-0 w-full z-30 bottom-[-5px] sm:bottom-[-10px] md:bottom-[-15px] lg:bottom-[-25px] xl:bottom-[-25px] pointer-events-none">
          <Image
            src="/images/what-happen-border-bottom.png"
            alt=""
            width={1920}
            height={100}
            className="w-full object-contain"
          />
        </div>
      </section>
      {/* Book My Experience CTA */}
      <div className="flex justify-center mt-12 mb-8 relative z-10">
        <CTAButton
          text="Book My Experience"
          bgColor="#EB8912"
          isMobile={isMobile}
          smokeAnimation={smokeAnimation}
          showSmokeOnHover={true}
          onClick={() => {
            window.open(
              "https://www.campspot.com/book/americas-outdoor-adventure-park",
              "_blank",
              "noopener,noreferrer"
            );
          }}
        />
      </div>
      <ScenicFooterBlock />
    </>
  );
};

export default Page;
