import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";

const lakeCabinData: StayDetailData = {
  id: "lakehouse-cabin",
  title: "Lake Cabin",
  subtitle: "Private Deck Over the Water",
  description:
    "Begin your day on a private deck overlooking the water as the sun rises across the lake, calm and still—while just beyond, the curves and jumps of AOA Park’s race tracks hint at the adrenaline ahead. This lakeside cabin offers a rare balance: a peaceful, secluded retreat paired with one of the most immersive all-inclusive off-road experiences in the country. Your stay includes everything in a single price, with a pre-arrival team and personal concierge helping tailor each day around your family’s preferences. Choose between freestyle trail and track riding, professionally guided racing clinics, scenic excursions through the rolling hills of Oklahoma’s “Green Country,” or unforgettable night rides under the stars. With reserved Polaris UTV access, guided experiences, meals, and resort amenities handled for you, the Lake Cabin delivers adventure by day—and serenity by night. The Lake Cabin is part of AOA Park’s fully all-inclusive experience, which includes cabin lodging, meals, guided experiences/activities, and access to resort amenities included in a single price. Note: Pool/Splash Pad is typically closed seasonally from October 15th through March 15th.",
  mediaItems: [
    {
      src: "/images/lakehouse-cabin.png",
      type: "image",
      alt: "Lakehouse cabin exterior",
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
    cabinSize: "800 sqft.",
    occupancy: "Std. 2 | Max 2",
    bedType: "1 King",
  },
  essentials: [
    { icon: "/icons/air-conditioning.svg", text: "Central Air Conditioning" },
    { icon: "/icons/thermometer.svg", text: "Central Heat" },
    {
      icon: "/icons/wifi-rounded-border.svg",
      text: "Strong Wi-Fi (Supports WFH)",
    },
    { icon: "/icons/power-cable.svg", text: "Electricity" },
  ],
  specials: [
    {
      icon: "/icons/private-bathroom.svg",
      text: "Private bathroom with a shower",
    },
    { icon: "/images/svg/kitchen.svg", text: "Open concept kitchenette" },
    { icon: "/images/svg/microwave.svg", text: "Microwave" },
    { icon: "/icons/monitor.svg", text: "TV and Cable" },
    { icon: "/images/svg/linens.svg", text: "Linens Provided" },
  ],
  faqItems: [
    {
      question: "Where is the Lake Cabin located?",
      answer:
        "The Lake Cabin is located on the banks of a lake on the property, providing peaceful water views away from the main track area.",
    },
    {
      question: "What makes the deck special?",
      answer:
        "The cabin features a large private outdoor deck over the water with patio lounge chairs, ideal for enjoying sunsets and the stars.",
    },
    {
      question: "How many guests can stay in the Lake Cabin?",
      answer:
        "The cabin features a secluded log cabin setting with one king-sized bed. Guests are encouraged to inquire for specific occupancy details.",
    },
    {
      question: "Does the Lake Cabin have a kitchen?",
      answer:
        "The layout includes an open concept kitchenette with a microwave.",
    },
    {
      question: "Does the Lake Cabin include a private bathroom?",
      answer: "Yes. It includes a private bathroom with a shower.",
    },
    {
      question: "Is Wi-Fi available in the Lake Cabin?",
      answer:
        "Yes. The cabin includes strong Wi-Fi, and the description notes it can support working from home during your stay.",
    },
    {
      question: "Does the Lake Cabin have air conditioning and heat?",
      answer: "Yes. It includes central air conditioning and heat.",
    },
    {
      question:
        "What does “Polaris UTV Fleet - Reserve a time, check out a machine, and drive!” mean?",
      answer:
        "The cabin highlights access to the Polaris UTV fleet, where guests can reserve a time and check out a machine as part of the all-inclusive experience.",
    },
    {
      question: "What is included with a Lake Cabin stay?",
      answer:
        "The Lake Cabin is part of AOA Park’s fully all-inclusive experience, which includes cabin lodging, meals, guided experiences/activities, and access to resort amenities included in a single price.",
    },
    {
      question: "Are there any seasonal notes guests should know about?",
      answer:
        "Yes. The description notes the Pool/Splash Pad is typically closed seasonally from October 15th through March 15th.",
    },
    {
      question: "Who typically chooses the Lake Cabin?",
      answer:
        "Guests choose the Lake Cabin for its secluded lakeside setting, private deck over the water, and the combination of peaceful views with the all-inclusive off-road adventure resort experience.",
    },
    {
      question: "Who might prefer a different cabin?",
      answer:
        "Guests who prefer staying in a location closer to the track area or want a different cabin style may choose another cabin option.",
    },
  ],
  mapImage: "/images/green-bg-map.png",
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
