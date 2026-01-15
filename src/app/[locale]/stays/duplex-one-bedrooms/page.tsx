import StayDetailPage from "@/components/stays/StayDetailPage";
import { type StayDetailData } from "@/lib/constants/stayDetailTypes";

const duplexOneBedroomData: StayDetailData = {
  id: "duplex-one-bedrooms",
  title: "Duplex One Bedrooms",
  subtitle: "Your Secluded Escape Awaits",
  description:
    "Duplex F Cabins offers a peaceful and private retreat surrounded by nature. Perfect for couples or solo travelers, it&apos;s equipped with cozy furnishings and essential amenities for a comfortable stay. Relax, recharge, and enjoy the serenity that F Cabins provides.",
  mediaItems: [
    {
      src: "/images/stays/duplex-one-bedroom.png",
      type: "image",
      alt: "Duplex One Bedrooms Exterior",
    },
    {
      src: "/images/stays/duplex-one-bedroom-1.jpg",
      type: "image",
      alt: "Duplex One Bedrooms Interior",
    },
    {
      src: "/images/stays/duplex-one-bedroom-2.jpg",
      type: "image",
      alt: "Duplex One Bedrooms Living Area",
    },
    {
      src: "/images/stays/duplex-one-bedroom-3.jpg",
      type: "image",
      alt: "Duplex One Bedrooms Bedroom",
    },
    {
      src: "/images/stays/duplex-one-bedroom-4.jpg",
      type: "image",
      alt: "Duplex One Bedrooms Cabin View",
    },
  ],
  info: {
    checkIn: "15:00",
    checkOut: "12:00",
    cabinSize: "800 sq.Ft.",
    occupancy: "6 to 8",
    bedType: "King Size",
  },
  discount: {
    percentage: 10,
    description: "Save 10% on All Cabin Stays – Book online before",
    deadline: "Sept 30th",
    additionalText:
      "We can&apos;t wait to welcome you to an adventure like no other. Whether it&apos;s your first visit or your tenth, there&apos;s always something new to discover.",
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
    { label: "Duplex One Bedrooms" },
  ],
};

const Page = () => {
  return <StayDetailPage data={duplexOneBedroomData} />;
};

export default Page;
