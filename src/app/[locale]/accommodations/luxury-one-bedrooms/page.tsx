import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";
import { getCanonicalUrl } from "@/lib/seo/page-metadata";
import type { Metadata } from "next";

export const metadata: Metadata = {
  alternates: {
    canonical: getCanonicalUrl("/accommodations/luxury-one-bedrooms"),
  },
};

const luxuryOneBedroomData: StayDetailData = {
  id: "luxury-one-bedrooms",
  title: "Luxury One Bedroom",
  subtitle: "Sleep in Comfort",
  description:
    "Experience the thrill of the track without sacrificing luxury. Our modern-rustic one-bedroom units offer easy access to every adventure while providing a peaceful, private sanctuary to recharge after a day of play.",
  mediaItems: [
    {
      src: "/images/cabin-images/cabin-image-7.webp",
      type: "image",
      alt: "Blue Duplex D Cabins Entrance",
    },
    {
      src: "/images/cabin-images/cabin-image-5.webp",
      type: "image",
      alt: "Blue Duplex D Cabins Entrance",
    },
    {
      src: "/images/discover-ways-to-stay.webp",
      type: "image",
      alt: "Blue Duplex D Cabins Entrance",
    },
    {
      src: "/images/cabin-images/cabin-image-1.webp",
      type: "image",
      alt: "Blue Duplex D Cabins Entrance",
    },
    {
      src: "/images/cabin-images/cabin-image-2.webp",
      type: "image",
      alt: "Blue Duplex D Cabins Entrance",
    },
  ],
  info: {
    checkIn: "3:00 PM",
    checkOut: "12:00 PM",
    occupancy: "Max 2",
    bedType: "King Size",
  },
  essentials: [
    {
      icon: "/icons/air-conditioning.svg",
      text: "Air Conditioning",
    },
    {
      icon: "/icons/power-cable.svg",
      text: "Electricity",
    },
    {
      icon: "/icons/thermometer.svg",
      text: "Heat",
    },
    {
      icon: "/icons/wifi-rounded-border.svg",
      text: "Wifi",
    },
    {
      icon: "/icons/fan.svg",
      text: "Fan",
    },
    {
      icon: "/icons/bed.svg",
      text: "One king bed",
    },
  ],
  specials: [
    {
      icon: "/icons/private-bathroom.svg",
      text: "Private Bathroom",
    },
    {
      icon: "/images/svg/hot-tub.svg",
      text: "Private Shower",
    },
    {
      icon: "/images/svg/microwave.svg",
      text: "Microwave",
    },
    {
      icon: "/images/svg/fridge.svg",
      text: "Mini Fridge",
    },
    {
      icon: "/icons/monitor.svg",
      text: "TV",
    },
  ],
  faqItems: [
    {
      question: "How many guests can stay in the Luxury One Bedroom?",
      answer: (
        <>
          The Luxury One Bedroom comfortably sleeps <strong>2 guests</strong> in
          a private king-size bedroom, making it ideal for couples or solo
          travelers.
        </>
      ),
    },
    {
      question: "How many bedrooms and bathrooms does this cabin have?",
      answer: (
        <>
          This unit features <strong>one private king bedroom</strong> and{" "}
          <strong>one full bathroom with a private shower</strong>.
        </>
      ),
    },
    {
      question: "Where is the Luxury One Bedroom located within the park?",
      answer: (
        <>
          The Luxury One Bedroom offers <strong>easy walking access</strong> to
          the tracks, dining areas, and seasonal pool complex, while still
          providing a peaceful retreat after a full day of adventure.
        </>
      ),
    },
    {
      question: "Is this cabin suited for families?",
      answer: (
        <>
          This cabin is designed primarily for{" "}
          <strong>couples or two guests</strong>. Larger groups may prefer our
          multi-bedroom cabin options.
        </>
      ),
    },
    {
      question: "Does the Luxury One Bedroom include outdoor space?",
      answer: (
        <>
          Yes. Units include <strong>outdoor patio space</strong>, and select
          trim levels may include <strong>a private hot tub</strong> for added
          relaxation.
        </>
      ),
    },
    {
      question: "What is included with a Luxury One Bedroom stay?",
      answer: (
        <>
          The Luxury One Bedroom is part of AOA Park&apos;s fully all-inclusive
          experience, which includes:
          <br />
          <br />
          <strong>Cabin lodging</strong>
          <br />
          <strong>All meals</strong>
          <br />
          <strong>Guided excursions and activities</strong>
          <br />
          <strong>Polaris riding time (fuel and insurance included)</strong>
          <br />
          <strong>Access to resort amenities</strong>
        </>
      ),
    },
    {
      question: "How are Polaris machines handled during the stay?",
      answer: (
        <>
          Polaris machines are{" "}
          <strong>rented and reserved for scheduled sessions only</strong>. Our
          pre arrival team coordinates ride times, safety check-ins, and
          excursion scheduling before your stay. 4-seat machines are available
          based on inventory.
        </>
      ),
    },
    {
      question: "Are there any seasonal closures guests should know about?",
      answer: (
        <>
          Yes. The pool, splash pad, and certain water amenities are typically
          closed seasonally from <strong>October 15 through March 15</strong>.
        </>
      ),
    },
    {
      question: "Who typically chooses the Luxury One Bedroom?",
      answer: (
        <>
          Guests looking for a{" "}
          <strong>private, comfortable, and centrally located retreat</strong>
          often choose this option. It’s ideal for couples wanting a balance of
          adventure and relaxation.
        </>
      ),
    },
    {
      question: "Who might prefer a different cabin?",
      answer: (
        <>
          Guests traveling with children or larger groups may prefer our
          multi-bedroom cabin options designed for families.
        </>
      ),
    },
  ],
  mapImage: "/images/map_image_new.webp",
  mapAlt: "Map",
  highlights: [
    {
      title: "All-Inclusive Adventure Getaway",
      description: "Everything you see is included in the price",
    },
    {
      title: "Polaris UTV Reservations",
      description:
        "Easy check-out, safety test, and you&apos;re good to drive!",
    },
    {
      title: "Walk-To-Everything",
      description:
        "Dining, pool (seasonal), trails & tracks just a stroll away",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Accommodations", href: "/accommodations" },
    { label: "Luxury One Bedroom" },
  ],
};

const Page = () => {
  return <StayDetailPage data={luxuryOneBedroomData} />;
};

export default Page;
