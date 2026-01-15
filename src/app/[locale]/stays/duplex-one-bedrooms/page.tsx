import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";

const duplexCabinData: StayDetailData = {
  id: "duplex-cabins",
  title: "Duplex Cabins",
  subtitle: "All-Inclusive Adventure Getaway",
  description:
    "Everything you need for an unforgettable off-road getaway, wrapped into one smart, all-inclusive stay. As morning light filters through the trees, the sound of warm-up laps sets the tone for the day. Coffee, a hot all-you-can-eat breakfast, and within minutes you’re geared up—visor down, gloves tight, and launching your first jump in a Polaris RZR. Designed for couples or solo travelers, the Duplex Cabin puts you steps from everything that matters. Dining, trails, tracks, and the seasonal pool complex are all within easy walking distance, making it effortless to move from ride time to relaxation and back again. Before you arrive, our pre-arrival team customizes your schedule—coordinating Polaris reservations, guided clinics, trail excursions, and meals so your days stay simple and your throttle time stays high. Ride freestyle across the property, sharpen your skills on the track, explore the rolling terrain of Oklahoma’s “Green Country,” or join a glow-whip night ride beneath a clear night sky. It’s all included—and always within reach. The Duplex Cabin is part of AOA Park’s fully all-inclusive experience, which includes cabin lodging, meals, guided rides and excursions, Polaris RZR riding time with fuel and insurance included, and access to resort amenities. Guests choose the Duplex Cabin for its single-room simplicity, close proximity to dining and activities, and efficient layout, especially couples or solo guests who want everything within arm’s reach.",
  mediaItems: [
    {
      src: "/images/stays/duplex-one-bedroom.png",
      type: "image",
      alt: "Duplex One Bedroom exterior view",
    },
    {
      src: "/images/stays/duplex-one-bedroom-1.jpg",
      type: "image",
      alt: "Duplex One Bedroom interior",
    },
    {
      src: "/images/stays/duplex-one-bedroom-2.jpg",
      type: "image",
      alt: "Duplex One Bedroom living area",
    },
    {
      src: "/images/stays/duplex-one-bedroom-3.jpg",
      type: "image",
      alt: "Duplex One Bedroom bedroom",
    },
    {
      src: "/images/stays/duplex-one-bedroom-4.jpg",
      type: "image",
      alt: "Duplex One Bedroom cabin surroundings",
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
    { icon: "/icons/air-conditioning.svg", text: "Efficient air conditioning" },
    { icon: "/icons/thermometer.svg", text: "Efficient heat" },
    { icon: "/icons/wifi-rounded-border.svg", text: "Strong Wi-Fi" },
    { icon: "/icons/power-cable.svg", text: "Electricity" },
  ],
  specials: [
    {
      icon: "/icons/private-bathroom.svg",
      text: "Private bathroom with a shower",
    },
    {
      icon: "/images/svg/fridge.svg",
      text: "Mini fridge ideal for cold drinks and snacks",
    },
    { icon: "/images/svg/microwave.svg", text: "Microwave" },
    { icon: "/icons/cables.svg", text: "Cable" },
    { icon: "/images/svg/linens.svg", text: "Linens Provided" },
  ],
  faqItems: [
    {
      question: "Where are the Duplex Cabins located within the park?",
      answer:
        "The Duplex Cabins are located near the restaurant and within short walking distance to dining, the seasonal pool complex, trails, and tracks.",
    },
    {
      question: "How many bedrooms and bathrooms does the cabin have?",
      answer:
        "The Duplex Cabin features a single-room layout with one king-sized bed and a private bathroom with a shower.",
    },
    {
      question: "Does the Duplex Cabin have a kitchen?",
      answer:
        "There is no full kitchen. The cabin includes a mini fridge, ideal for cold drinks and snacks.",
    },
    {
      question: "Is Wi-Fi available in the Duplex Cabin?",
      answer:
        "Yes. The cabin includes strong Wi-Fi, suitable for uploading photos or staying connected during your stay.",
    },
    {
      question: "Does the cabin have air conditioning and heat?",
      answer:
        "Yes. The Duplex Cabin includes efficient air conditioning and heat for climate control.",
    },
    {
      question: "What is included with a Duplex Cabin stay?",
      answer:
        "The Duplex Cabin is part of AOA Park’s fully all-inclusive experience, which includes cabin lodging, meals, guided rides and excursions, Polaris RZR riding time with fuel and insurance included, and access to resort amenities.",
    },
    {
      question: "Who typically chooses the Duplex Cabin?",
      answer:
        "Guests choose the Duplex Cabin for its single-room simplicity, close proximity to dining and activities, and efficient layout, especially couples or solo guests who want everything within arm’s reach.",
    },
    {
      question: "Who might prefer a different cabin?",
      answer:
        "Guests traveling with more than two people or looking for a multi-room cabin layout may prefer a different cabin option.",
    },
  ],
  mapImage: "/images/green-bg-map.png",
  mapAlt: "Located near the restaurant and tracks",
  highlights: [
    {
      title: "All-Inclusive Adventure Getaway",
      description: "Everything you see is included in the price",
    },
    {
      title: "Polaris UTV Reservations",
      description: "Easy check-out, safety test, and you’re good to drive!",
    },
    {
      title: "Walk-To-Everything",
      description:
        "Dining, pool (seasonal), trails & tracks just a stroll away",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Stays", href: "/stays" },
    { label: "Duplex Cabins" },
  ],
};

const Page = () => {
  return <StayDetailPage data={duplexCabinData} />;
};

export default Page;
