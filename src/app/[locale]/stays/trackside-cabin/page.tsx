import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";

const tracksideCabinData: StayDetailData = {
  id: "trackside-cabin",
  title: "Trackside Standard Cabin",
  subtitle: "Steps From The Start Lines",
  description:
    "Wake up to the sound of engines and the first light brushing across five freshly groomed dirt race tracks—just steps from your door. This is the only cabin at AOA Park located trackside, designed for guests who want to maximize ride time without giving up comfort. Step outside, gear up, and roll straight onto the track before most resorts have finished brewing coffee. Your stay is fully all-inclusive, blending immersive off-road adventure with curated resort luxury. Before you arrive, our pre-arrival team plans your entire experience around your preferences—coordinating meals, guided trail rides, racing clinics, night rides, and reserved Polaris UTV time so every day flows effortlessly. From freestyle riding across the property to exploring the legendary “Green Country” terrain near Grand Lake, this cabin delivers an experience that’s built around motion, freedom, and adrenaline—without sacrificing ease or service. This cabin is part of AOA Park’s fully all-inclusive experience, which includes cabin lodging, all meals, guided trail rides, racing clinics, night rides, resort amenities, and Polaris RZR riding time with gas, gear, and insurance included.",
  mediaItems: [
    {
      src: "/images/stays/track-cabin-1.png",
      type: "image",
      alt: "Trackside cabin exterior near track",
    },
    {
      src: "/images/stays/trackside-cabin-2.jpg",
      type: "image",
      alt: "Trackside cabin interior",
    },
    {
      src: "/images/stays/track-cabin-2.jpg",
      type: "image",
      alt: "Trackside cabin living area",
    },
    {
      src: "/images/stays/trackside-cabin-4.jpg",
      type: "image",
      alt: "Trackside cabin bedroom",
    },
    {
      src: "/images/stays/track-cabin-3.jpg",
      type: "image",
      alt: "Trackside cabin bedroom",
    },
    {
      src: "/images/stays/track-cabin-4.jpg",
      type: "image",
      alt: "Trackside cabin bedroom",
    },
  ],
  info: {
    checkIn: "15:00",
    checkOut: "11:00",
    occupancy: "Std. 2 | Max 2-4",
    bedType: "1-2 King",
  },
  amenities: [
    { icon: "/icons/air-conditioning.svg", text: "Air Conditioning" },
    { icon: "/icons/thermometer.svg", text: "Heat" },
    { icon: "/icons/wifi-rounded-border.svg", text: "Strong Wi-Fi" },
    { icon: "/icons/power-cable.svg", text: "Electricity" },

    {
      icon: "/icons/private-bathroom.svg",
      text: "Private bathroom with a full-pressure shower",
    },
    {
      icon: "/images/svg/fridge.svg",
      text: "Mini fridge ideal for drinks, snacks, and leftovers",
    },
    { icon: "/images/svg/microwave.svg", text: "Microwave" },
    { icon: "/icons/cables.svg", text: "Cable" },
    { icon: "/images/svg/linens.svg", text: "Linens Provided" },
  ],
  faqItems: [
    {
      question: "How many guests can stay in this cabin?",
      answer:
        "The Trackside Standard Cabin comfortably sleeps up to 4 guests with two king-sized beds, offering plenty of space to relax.",
    },
    {
      question: "Where is this cabin located within the park?",
      answer:
        "The Trackside Standard Cabin is located right next to the dirt race tracks, offering panoramic views of the track area and easy access to track activities.",
    },
    {
      question: "Does this cabin include a private bathroom?",
      answer:
        "Yes. The cabin includes a private bathroom with a full-pressure shower.",
    },
    {
      question: "Does the cabin have a kitchen?",
      answer:
        "There is no full kitchen, but the cabin includes a mini fridge and microwave, ideal for drinks, snacks, and leftovers.",
    },
    {
      question: "Is Wi-Fi available in this cabin?",
      answer:
        "Yes. The cabin offers strong Wi-Fi, allowing guests to stay connected during their stay.",
    },
    {
      question: "Does the cabin have air conditioning and heat?",
      answer:
        "Yes. The cabin includes air conditioning and heat for comfort in different weather conditions.",
    },
    {
      question: "What is included with this cabin stay?",
      answer:
        "This cabin is part of AOA Park’s fully all-inclusive experience, which includes cabin lodging, all meals, guided trail rides, racing clinics, night rides, resort amenities, and Polaris RZR riding time with gas, gear, and insurance included.",
    },
    {
      question: "Who typically chooses this cabin?",
      answer:
        "Guests choose this cabin for its trackside location, spacious layout, and two king-bed setup, especially those who want to stay close to the racing action.",
    },
    {
      question: "Who might prefer a different cabin?",
      answer:
        "Guests who prefer staying farther from the track area may choose a cabin located in a different part of the park.",
    },
  ],
  mapImage: "/images/green-bg-map.png",
  mapAlt: "Located right next to the dirt race tracks",
  highlights: [
    {
      title: "All-Inclusive Pricing",
      description:
        "One price covers all food, excursions, activities, and luxuries",
    },
    {
      title: "Reserve Your Polaris UTV",
      description: "Book a time and ride to your heart’s content!",
    },
    {
      title: "Steps From The Start Lines",
      description: "Wake up and ride; steps from the start lines",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Stays", href: "/stays" },
    { label: "Trackside Standard Cabin" },
  ],
};

const Page = () => {
  return <StayDetailPage data={tracksideCabinData} />;
};

export default Page;
