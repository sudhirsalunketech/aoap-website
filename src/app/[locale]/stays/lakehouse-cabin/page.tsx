import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";
import React from "react";

const lakeCabinData: StayDetailData = {
  id: "lakehouse-cabin",
  title: "Lake Cabin",
  subtitle: "Private Deck Over the Water",
  description: [
    "Begin your day on a private deck overlooking the water as the sun rises across the lake, calm and still while just beyond, the curves and jumps of AOA Park's race tracks hint at the adrenaline ahead. This lakeside cabin offers a rare balance: a peaceful, secluded retreat paired with one of the most immersive all-inclusive off-road experiences in the country.",
    "Your stay includes everything in a single price, with a pre-arrival team and personal concierge helping tailor each day around your family's preferences. Choose between freestyle trail and track riding, professionally guided racing clinics, scenic excursions through the rolling hills of Oklahoma's &quot;Green Country,&quot; or unforgettable night rides under the stars. With reserved Polaris UTV access, guided experiences, meals, and resort amenities handled for you, the Lake Cabin delivers adventure by day and serenity by night.",
  ],
  mediaItems: [
    {
      src: "/images/lakehouse-cabin.png",
      type: "image",
      alt: "Lakehouse cabin exterior",
    },
    {
      src: "/images/stays/lake-cabin-image.png",
      type: "image",
      alt: "Lakehouse cabin interior",
    },
    {
      src: "/images/stays/lakehouse-cabin-1.jpg",
      type: "image",
      alt: "Lakehouse cabin interior",
    },
    {
      src: "/images/stays/lakehouse-cabin-2.png",
      type: "image",
      alt: "Lakehouse cabin living area",
    },
    {
      src: "/images/stays/lakehouse-cabin-3.jpg",
      type: "image",
      alt: "Lakehouse cabin bedroom",
    },
  ],
  info: {
    checkIn: "15:00",
    checkOut: "11:00",
    occupancy: "Max 2",
    bedType: "1 King",
  },
  amenities: [
    { icon: "/icons/bed.svg", text: "1 King-Sized Bed" },
    { icon: "/icons/air-conditioning.svg", text: "Air Conditioning" },
    { icon: "/icons/cables.svg", text: "Cable" },
    { icon: "/icons/power-cable.svg", text: "Electricity" },
    { icon: "/icons/thermometer.svg", text: "Heat" },
    { icon: "/images/svg/kitchen.svg", text: "Kitchen" },
    { icon: "/images/svg/linens.svg", text: "Linens Provided" },
    { icon: "/images/svg/microwave.svg", text: "Microwave" },
    { icon: "/icons/private-bathroom.svg", text: "Private Bathroom" },
    { icon: "/icons/monitor.svg", text: "TV" },
    { icon: "/icons/wifi-rounded-border.svg", text: "Wi-Fi" },
  ],
  faqItems: [
    {
      question: "Where is the Lake Cabin located within the park?",
      answer: (
        <>
          The Lake Cabin is located on the{" "}
          <strong>banks of a lake on the property</strong> and includes a{" "}
          <strong>private deck over the water</strong>, described as a{" "}
          <strong>secluded lakeside space</strong>.
        </>
      ),
    },
    {
      question:
        "What is the main difference between the Lake Cabin and other cabins?",
      answer: (
        <>
          The Lake Cabin highlights a{" "}
          <strong>secluded, peaceful log cabin setting by the lake</strong>,
          with <strong>panoramic views and a large deck over the water</strong>{" "}
          while still being part of the same all-inclusive off-road resort
          experience.
        </>
      ),
    },
    {
      question: "Does the Lake Cabin have a private outdoor space?",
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
      question: "Does the Lake Cabin have a kitchenette or kitchen setup?",
      answer: (
        <>
          It includes an <strong>open concept kitchenette</strong> with a{" "}
          <strong>microwave</strong>.
        </>
      ),
    },
    {
      question: "Does the Lake Cabin include a private bathroom?",
      answer: (
        <>
          Yes. It includes a <strong>private bathroom with a shower</strong>.
        </>
      ),
    },
    {
      question: "Is Wi-Fi available in the Lake Cabin?",
      answer: (
        <>
          Yes. The cabin includes <strong>strong Wi-Fi</strong>, and the
          description notes it can <strong>support working from home</strong>{" "}
          during your stay.
        </>
      ),
    },
    {
      question: "Does the Lake Cabin have air conditioning and heat?",
      answer: (
        <>
          Yes. It includes <strong>central air conditioning and heat</strong>.
        </>
      ),
    },
    {
      question:
        "What does 'Polaris UTV Fleet – Reserve a time, check out a machine, and drive!' mean?",
      answer: (
        <>
          The cabin highlights access to the <strong>Polaris UTV fleet</strong>,
          where guests can{" "}
          <strong>reserve a time, check out a machine, and drive</strong> as
          part of the all-inclusive experience.
        </>
      ),
    },
    {
      question: "What is included with a Lake Cabin stay?",
      answer: (
        <>
          The Lake Cabin is part of AOA Park&apos;s fully all-inclusive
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
      question: "Who typically chooses the Lake Cabin?",
      answer: (
        <>
          Guests choose the Lake Cabin for its{" "}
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
  mapImage: "/images/stays/map.jpeg",
  mapAlt: "Located on the banks of a lake",
  highlights: [
    {
      title: "All-Inclusive Price",
      description: "All-you-can-eat, all-you-can-play, all-you-can-adventure",
    },
    {
      title: "Polaris UTV Fleet",
      description: "Reserve a time, check out a machine, and drive!",
    },
    {
      title: "Private Deck Over the Water",
      description: "Your own serene lakeside sanctuary",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Stays", href: "/stays" },
    { label: "Lake Cabin" },
  ],
};

const Page = () => {
  return <StayDetailPage data={lakeCabinData} />;
};

export default Page;
