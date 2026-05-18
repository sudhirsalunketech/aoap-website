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
    },
    { text: "One guided excursion ticket", iconKey: "GuidedExcursion" },
    { text: "Private Cabana", iconKey: "PrivateCabana" },
    { text: "Charcuterie Board", iconKey: "CharcuterieBoard" },
    { text: "1-hour photo session", iconKey: "PhotoSession" },
    {
      text: "Full concierge service for your entire stay",
      iconKey: "ConciergeService",
    },
    { text: "RC Rental", iconKey: "RCRental" },
    {
      text: "Enjoy your first cigar & drink on us. Opening in 2026 (21+ only).",
      iconKey: "CigarLounge",
    },
    { text: "Limited edition merch package", iconKey: "MerchPackage" },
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
