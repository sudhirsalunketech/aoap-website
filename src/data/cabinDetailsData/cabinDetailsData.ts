import { AmenityCode } from "@/config/amenityIconMap";
import awardIcon from "../../../public/images/award-badge-heart.jpg";
import cabinImage1 from "../../../public/images/cabin-images/cabin-image-1.webp";
import cabinImage2 from "../../../public/images/cabin-images/cabin-image-2.webp";
import cabinImage3 from "../../../public/images/cabin-images/cabin-image-3.png";
import cabinImage4 from "../../../public/images/cabin-images/cabin-image-4.webp";
import cabinImage5 from "../../../public/images/cabin-images/cabin-image-5.webp";
import groupIcon from "../../../public/images/svg/groups-icon.svg";

export const cabinDetailsData = {
  id: "blue-duplex-d",
  title: "Blue Duplex D Cabins",
  subtitle: "Rustic Trackside Cabin with Firepit & Scenic Views",

  rating: {
    value: 4.9,
    totalReviews: 3,
    badgeIcon: awardIcon,
    badgeText: "Guest Favourite",
  },

  capacity: {
    guests: 10,
    bedrooms: 2,
    bathrooms: 1,
    icon: groupIcon,
  },

  images: {
    main: cabinImage1,
    gallery: [cabinImage2, cabinImage3, cabinImage4, cabinImage5],
  },

  pricing: {
    perNight: 2200,
    currency: "₹",
    totalPrice: 6600,
    nights: 3,
    discountText: "Flat 10% off",
  },

  highlights: [
    {
      title: "Self check-in",
      description: "Check yourself in with the smartlock.",
    },
    {
      title: "Extra spacious",
      description: "Guests love this cabin’s spaciousness.",
    },
    {
      title: "All-inclusive package",
      description: "Meals & experiences included.",
    },
  ],

  allInclusive: {
    food: [
      "All-you-can-eat breakfast, lunch & dinner",
      "Charcuterie board",
      "S'mores session",
    ],
    activities: [
      "Guided excursion ticket",
      "RC rentals",
      "Cigar lounge access",
      "Limited edition merch package",
    ],
  },

  about: {
    shortText:
      "Escape to AOAP’s Blue Duplex Cabin for a modern getaway designed for comfort and adventure.",
    fullText:
      "Each cabin is equipped with a cozy living space, kitchenette, and direct access to trails and recreation. Perfect for families, couples, or explorers seeking nature without compromising comfort.",
  },

  sleepingArrangements: [
    {
      // title: "Bedroom 1",
      // bedType: "King size bed",
      image: cabinImage2,
    },
    {
      title: "Bedroom 2",
      bedType: "King size bed",
      image: cabinImage3,
    },
  ],

  amenities: {
    description:
      "These duplex-style cabins are one-room each. They each have one king bed, heat/AC, a TV and a ceiling fan. Each cabin also has a shower, toilet & sink. Blue Cabin max occupancy: 2 people. If you plan on riding our trails during your stay, don’t forget to grab your day pass today! These are available in the add-on section at checkout.",

    essentials: [
      "AIR_CONDITIONING",
      "ELECTRICITY",
      "WIFI",
      "CEILING_FAN",
      "KING_BED",
    ] satisfies AmenityCode[],

    specials: [
      "PRIVATE_BATHROOM",
      "PRIVATE_SHOWER",
      "MICROWAVE",
      "MINI_FRIDGE",
      "TV",
      "CABLE",
    ] satisfies AmenityCode[],
  },
  reviews: [
    {
      id: 1,
      name: "Sharla Thirkill",
      date: "Oct 23, 2024",
      rating: 5,
      comment:
        "Our stay at AOAP was outstanding! The cabin was cozy, clean, and had incredible views.",
    },
    {
      id: 2,
      name: "Sharla Thirkill",
      date: "Oct 16, 2024",
      rating: 5,
      comment: "The staff went above and beyond. Perfect getaway for families.",
    },
  ],

  location: {
    name: "Trackside Dink House",
    mapLabel: "The Blue Duplex D",
    latitude: 36.0719,
    longitude: -95.9328,
  },

  bookingRules: {
    maxGuests: 10,
    petsAllowed: false,
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
  },
};
