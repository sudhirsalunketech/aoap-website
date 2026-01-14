import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";

const luxuryOneBedroomData: StayDetailData = {
  id: "luxury-one-bedrooms",
  title: "Luxury One Bedrooms",
  subtitle: "Cozy Comfort Meets Rustic Charm",
  description:
    "Discover the perfect blend of relaxation and convenience in our Duplex Cabins. Ideal for families or groups, each unit offers a cozy retreat with all the essentials. Enjoy peaceful surroundings, comfortable accommodations, and a true home-away-from-home experience.",
  mediaItems: [
    {
      src: "/images/cabin-images/cabin-image-4.png",
      type: "image",
      alt: "Blue Duplex D Cabins Entrance",
    },
    {
      src: "/images/cabin-images/cabin-image-5.png",
      type: "image",
      alt: "Blue Duplex D Cabins Entrance",
    },
    {
      src: "/images/discover-ways-to-stay.jpg",
      type: "image",
      alt: "Blue Duplex D Cabins Entrance",
    },
    {
      src: "/images/cabin-images/cabin-image-1.png",
      type: "image",
      alt: "Blue Duplex D Cabins Entrance",
    },
    {
      src: "/images/cabin-images/cabin-image-2.png",
      type: "image",
      alt: "Blue Duplex D Cabins Entrance",
    },
  ],
  info: {
    checkIn: "15:00",
    checkOut: "12:00",
    cabinSize: "800 sq.Ft.",
    occupancy: "Std. 2 | Maximum 4",
    bedType: "King Size",
  },
  discount: {
    percentage: 10,
    description: "Save 10% on All Cabin Stays – Book online before",
    deadline: "Sept 30th",
    additionalText:
      "We can't wait to welcome you to an adventure like no other. Whether it's your first visit or your tenth, there's always something new to discover.",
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
      icon: "/images/svg/bathtub.svg",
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
    {
      icon: "/icons/cables.svg",
      text: "Cable",
    },
  ],
  mapImage: "/images/green-bg-map.png",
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
    { label: "Stays", href: "/stays" },
    { label: "Luxury One Bedrooms" },
  ],
};

const Page = () => {
  return <StayDetailPage data={luxuryOneBedroomData} />;
};

export default Page;
