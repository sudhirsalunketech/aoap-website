import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";

const familyCabinData: StayDetailData = {
  id: "family-cabins",
  title: "Family Cabin",
  subtitle: "All-Inclusive Family Getaway",
  description:
    "Nowhere else delivers an all-inclusive off-road resort experience built to thrill the whole family. At first light, the kids press up to the windows to watch the sun skim across five freshly groomed dirt tracks—then, just minutes later (after fixing one helmet that somehow went on sideways), you’re rolling out together and the first laughs and screams of the day fill the air. This is your home base for shared adventure: a warm log-and-wood retreat designed for time together, with space to regroup between rides, meals, and activities. Before you arrive, our team customizes the plan around your family—coordinating dining, guided excursions, and reserved Polaris UTV sessions so your days run smoothly from the moment you check in. Move at your own pace: ride freestyle across the property, take a coached racing clinic, explore the iconic “Green Country” terrain near Grand Lake, or cap the night with a guided glow-whip ride under Oklahoma stars. It’s a trip built around freedom, adrenaline, and the kind of memories your family will talk about all year. The Family Cabin is part of AOA Park’s fully all-inclusive experience, which includes cabin lodging, all meals, guided excursions and activities, Polaris riding time with fuel and insurance included, and resort amenities and family activities. Note: The pool, splash pad, and some water amenities are typically closed seasonally from October 15 through March 15.",
  mediaItems: [
    {
      src: "/images/stays/family-cabin-1.jpg",
      type: "image",
      alt: "Family cabin exterior",
    },
    {
      src: "/images/stays/family-cabin-2.jpg",
      type: "image",
      alt: "Family cabin interior",
    },
    {
      src: "/images/cabin-images/cabin-image-2.png",
      type: "image",
      alt: "Family cabin living area",
    },
    {
      src: "/images/cabin-images/cabin-image-3.png",
      type: "image",
      alt: "Family cabin bedroom",
    },
  ],
  info: {
    checkIn: "15:00",
    checkOut: "11:00",
    cabinSize: "800 sqft",
    occupancy: "Std. 4 | Max 4",
    bedType: "2 King",
  },
  essentials: [
    { icon: "/icons/air-conditioning.svg", text: "Air Conditioning" },
    { icon: "/icons/power-cable.svg", text: "Electricity" },
    { icon: "/icons/thermometer.svg", text: "Heat" },
    { icon: "/icons/wifi-rounded-border.svg", text: "Wi-Fi" },
  ],
  specials: [
    {
      icon: "/icons/private-bathroom.svg",
      text: "Full bathroom with private shower and a generous vanity",
    },
    { icon: "/images/svg/fridge.svg", text: "Full-Size Refrigerator" },
    { icon: "/images/svg/kitchen.svg", text: "Kitchen / Kitchenette" },
    { icon: "/images/svg/microwave.svg", text: "Microwave" },
    {
      icon: "/icons/monitor.svg",
      text: "TV and shared living space with a large couch",
    },
    { icon: "/images/svg/linens.svg", text: "Linens Provided" },
    { icon: "/icons/outdoor.svg", text: "Outdoor patio space" },
  ],
  faqItems: [
    {
      question: "Where is the Family Cabin located within the park?",
      answer:
        "The Family Cabin is centrally located, offering easy walking access to the tracks, dining, and the seasonal pool complex.",
    },
    {
      question: "How many bedrooms and bathrooms does the cabin have?",
      answer:
        "The Family Cabin features two real bedrooms, one full bathroom with a private shower, and a shared family living room.",
    },
    {
      question: "Does the Family Cabin have a kitchen?",
      answer:
        "Yes. It includes an open-concept kitchen and dining area, along with a full-size refrigerator and microwave.",
    },
    {
      question: "Is Wi-Fi available in the Family Cabin?",
      answer:
        "Yes. Strong Wi-Fi is included to keep the whole family connected during your stay.",
    },
    {
      question: "What outdoor space is included?",
      answer:
        "The cabin includes outdoor patio space. Some units feature a private hot tub and sauna, while others feature patio furniture for lounging.",
    },
    {
      question: "What makes the Family Cabin different from other cabins?",
      answer:
        "The Family Cabin is designed specifically for families staying together, combining multiple bedrooms, shared living space, and central access to park amenities within the all-inclusive experience.",
    },
    {
      question: "What is included with a Family Cabin stay?",
      answer:
        "The Family Cabin is part of AOA Park’s fully all-inclusive experience, which includes: Cabin lodging, All meals, Guided excursions and activities, Polaris riding time with fuel and insurance included, Resort amenities and family activities.",
    },
    {
      question: "How are Polaris machines handled for this cabin?",
      answer:
        "Polaris machines are reserved and checked out for scheduled sessions. The pre-arrival team coordinates check-in times, ride schedules, and excursions before your stay. Both 2-seat and 4-seat machines are available based on inventory.",
    },
    {
      question: "Are there any seasonal notes guests should know about?",
      answer:
        "Yes. The pool, splash pad, and some water amenities are typically closed seasonally from October 15 through March 15.",
    },
    {
      question: "Who typically chooses the Family Cabin?",
      answer:
        "Guests choose the Family Cabin for its two-bedroom layout, shared living space, and central location, making it well-suited for families who want to experience the park together.",
    },
    {
      question: "Who might prefer a different cabin?",
      answer:
        "Guests looking for a more secluded or lakeside setting, or a different cabin layout, may prefer another cabin option within the park.",
    },
  ],
  mapImage: "/images/green-bg-map.png",
  mapAlt: "Centrally located close to tracks, pool, and dining",
  highlights: [
    {
      title: "All-Inclusive Family Getaway",
      description: "One nightly total for: food, excursions, activities, more",
    },
    {
      title: "Polaris UTV Racing Adventure",
      description: "Book a time and enjoy! Gas & insurance included",
    },
    {
      title: "Close To The Action",
      description: "Centrally located, close to tracks, pool, and dining",
    },
  ],
  breadcrumbs: [
    { label: "Home", href: "/" },
    { label: "Stays", href: "/stays" },
    { label: "Family Cabin" },
  ],
};

const Page = () => {
  return <StayDetailPage data={familyCabinData} />;
};

export default Page;
