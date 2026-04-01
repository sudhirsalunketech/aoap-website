import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";
import { getCanonicalUrl } from "@/lib/seo/page-metadata";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  alternates: {
    canonical: getCanonicalUrl("/accommodations/pond-cabin"),
  },
};

const lakeCabinData: StayDetailData = {
  id: "lakehouse-cabin",
  title: "Pond Cabin",
  subtitle: "The Ultimate Romantic Getaway",
  description: [
    "The perfect escape for couples seeking privacy and scenery. Enjoy your own personal pond and a spacious deck that offers both serene water views and exciting glimpses of the track. This modern-rustic retreat features a king-sized bed and a full kitchen, providing everything you need for an intimate, self-contained adventure.",
  ],
  mediaItems: [
    {
      src: "/images/lakehouse-cabin.webp",
      type: "image",
      alt: "Lakehouse cabin exterior",
    },
    {
      src: "/images/stays/lake-cabin-image.webp",
      type: "image",
      alt: "Lakehouse cabin interior",
    },
    {
      src: "/images/stays/lakehouse-cabin-1.webp",
      type: "image",
      alt: "Lakehouse cabin interior",
    },
    {
      src: "/images/stays/lakehouse-cabin-2.webp",
      type: "image",
      alt: "Lakehouse cabin living area",
    },
    {
      src: "/images/stays/lakehouse-cabin-3.webp",
      type: "image",
      alt: "Lakehouse cabin bedroom",
    },
  ],
  info: {
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
    occupancy: "Max 2",
    bedType: "1 King",
  },
  amenities: [
    { icon: "/icons/bed.svg", text: "1 King-Sized Bed" },
    { icon: "/icons/air-conditioning.svg", text: "Air Conditioning" },

    { icon: "/icons/power-cable.svg", text: "Electricity" },
    { icon: "/icons/thermometer.svg", text: "Heat" },
    { icon: "/images/svg/linens.svg", text: "Linens Provided" },
    { icon: "/images/svg/microwave.svg", text: "Microwave" },
    { icon: "/icons/private-bathroom.svg", text: "Private Bathroom" },
    { icon: "/icons/monitor.svg", text: "TV" },
    { icon: "/icons/wifi-rounded-border.svg", text: "Wi-Fi" },
  ],
  faqItems: [
    {
      question: "Where is the Pond Cabin located within the park?",
      answer: (
        <>
          The Pond Cabin is located on the{" "}
          <strong>banks of a lake on the property</strong> and includes a{" "}
          <strong>private deck over the water</strong>, described as a{" "}
          <strong>secluded lakeside space</strong>.
        </>
      ),
    },
    {
      question:
        "What is the main difference between the Pond Cabin and other cabins?",
      answer: (
        <>
          The Pond Cabin highlights a{" "}
          <strong>secluded, peaceful log cabin setting by the lake</strong>,
          with <strong>panoramic views and a large deck over the water</strong>{" "}
          while still being part of the same all-inclusive off-road resort
          experience.
        </>
      ),
    },
    {
      question: "Does the Pond Cabin have a private outdoor space?",
      answer: (
        <>
          Yes. It includes a{" "}
          <strong>large private outdoor deck over the water</strong> with{" "}
          <strong>patio lounge chairs</strong> for enjoying sunsets, stars, and
          sunrises.
        </>
      ),
    },
    {
      question: "Does the Pond Cabin have a kitchenette or kitchen setup?",
      answer: (
        <>
          It includes an <strong>open concept kitchenette</strong> with a{" "}
          <strong>microwave</strong>.
        </>
      ),
    },
    {
      question: "Does the Pond Cabin include a private bathroom?",
      answer: (
        <>
          Yes. It includes a <strong>private bathroom with a shower</strong>.
        </>
      ),
    },
    {
      question: "Is Wi-Fi available in the Pond Cabin?",
      answer: (
        <>
          Yes. The cabin includes <strong>strong Wi-Fi</strong>, and the
          description notes it can <strong>support working from home</strong>{" "}
          during your stay.
        </>
      ),
    },
    {
      question: "Does the Pond Cabin have air conditioning and heat?",
      answer: (
        <>
          Yes. It includes <strong>air conditioning and heat</strong>.
        </>
      ),
    },
    {
      question: "What is included with the Coordinated Polaris excursion?",
      answer: (
        <>
          Polaris experiences are provided as a{" "}
          <strong>coordinated Polaris excursion</strong>. Guests reserve a
          scheduled session time in advance and are checked out a machine for
          their guided experience as part of the all-inclusive stay.
        </>
      ),
    },

    {
      question: "What is included with a Pond Cabin stay?",
      answer: (
        <>
          The Pond Cabin is part of AOA Park&apos;s fully all-inclusive
          experience, which includes <strong>cabin lodging</strong>,{" "}
          <strong>meals</strong>, <strong>guided experiences/activities</strong>
          , and <strong>access to resort amenities</strong> included in a single
          price.
        </>
      ),
    },
    {
      question: "Are there any seasonal notes guests should know about?",
      answer: (
        <>
          Yes. The description notes the Pool/Splash Pad is typically closed
          seasonally from <strong>October 15th through March 15th</strong>.
        </>
      ),
    },
    {
      question: "Who typically chooses the Pond Cabin?",
      answer: (
        <>
          Guests choose the Pond Cabin for its{" "}
          <strong>secluded lakeside setting</strong>,{" "}
          <strong>private deck over the water</strong>, and the combination of
          peaceful views with the all-inclusive off-road adventure resort
          experience.
        </>
      ),
    },
    {
      question: "Who might prefer a different cabin?",
      answer: (
        <>
          Guests who prefer staying in a location{" "}
          <strong>closer to the track area</strong> or want a{" "}
          <strong>different cabin style</strong> may choose another cabin
          option.
        </>
      ),
    },
  ],
  mapImage: "/images/map_image_new.webp",
  mapAlt: "Located on the banks of a lake",
  highlights: [
    {
      title: "All-Inclusive Price",
      description: "All-you-can-eat, all-you-can-play, all-you-can-adventure",
    },
    {
      title: "Coordinated Polaris Excursion",
      description: "Scheduled session-based riding experience included",
    },

    {
      title: "Private Deck Over the Water",
      description: "Your own serene lakeside sanctuary",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Accommodations", href: "/accommodations" },
    { label: "Pond Cabin" },
  ],
};

const Page = () => {
  return <StayDetailPage data={lakeCabinData} />;
};

export default Page;
