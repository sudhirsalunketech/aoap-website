export interface IncludedItem {
  text: string;
  iconKey:
    | "AllYouCanEat"
    | "GuidedExcursion"
    | "PrivateCabana"
    | "RCRental"
    | "CharcuterieBoard"
    | "CigarLounge"
    | "PhotoSession"
    | "MerchPackage"
    | "ConciergeService";
  iconSrc: string;
}

export interface AddressData {
  addressLine1: string;
  cityStateZip: string;
  phone: string;
  email: string;
  disclaimer: string;
}

export interface ThingsToKnowData {
  includedItems: IncludedItem[];
  address: AddressData;
}

export const thingsToKnowData: ThingsToKnowData = {
  includedItems: [
    {
      text: "All-you-can-eat (BREAKFAST, LUNCH, DINNER)",
      iconKey: "AllYouCanEat",
      iconSrc: "/images/cabin-images/eat.svg",
    },
    {
      text: "One guided excursion ticket",
      iconKey: "GuidedExcursion",
      iconSrc: "/images/cabin-images/excrusion-ticket.svg",
    },
    {
      text: "Private Cabana",
      iconKey: "PrivateCabana",
      iconSrc: "/icons/private-cabana-icon.svg",
    },
    {
      text: "RC Rental",
      iconKey: "RCRental",
      iconSrc: "/images/cabin-images/rc-track.svg",
    },
    {
      text: "Charcuterie Board",
      iconKey: "CharcuterieBoard",
      iconSrc: "/images/svg/charcuterie-1.svg",
    },
    {
      text: "Enjoy your first cigar & drink on us. Opening in 2026 (21+ only).",
      iconKey: "CigarLounge",
      iconSrc: "/images/cabin-images/cigar-lounge.svg",
    },
    {
      text: "1-hour photo session",
      iconKey: "PhotoSession",
      iconSrc: "/images/svg/video-camera-1.svg",
    },
    {
      text: "Limited edition merch package",
      iconKey: "MerchPackage",
      iconSrc: "/images/svg/merchandising-1.svg",
    },
    {
      text: "Full concierge service for your entire stay",
      iconKey: "ConciergeService",
      iconSrc: "/images/svg/employee-1.svg",
    },
  ],
  address: {
    addressLine1: "503 S 884-099, Lake Ave",
    cityStateZip: "California, United States, Zip Code: 90000",
    phone: "00-000-0000",
    email: "support@awa.com",
    disclaimer:
      "Disclaimer: Google Maps is provided for general information only. AWA makes no guarantees...",
  },
};
