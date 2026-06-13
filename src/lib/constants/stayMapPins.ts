export interface StayMapPin {
  label: string;
  left: string;
  top: string;
  color: string;
  path?: string;
  labelPosition?: "above" | "below";
}

export const STAY_MAP_PINS: StayMapPin[] = [
  {
    label: "Luxury Family Cabins",
    left: "12%",
    top: "70%",
    color: "#2F3E4A",
    path: "/accommodations/family-cabins",
  },
  {
    label: "Premium One Bedrooms",
    left: "16%",
    top: "62%",
    color: "#F1C40F",
    path: "/accommodations/premium-one-bedrooms",
    labelPosition: "above",
  },
  // {
  //   label: "Premium two King Bed Cabins",
  //   left: "22%",
  //   top: "64%",
  //   color: "#FF6B6B",
  //   labelPosition: "below",
  //   // path: "/accommodations/premium-one-bedrooms",
  // },
  {
    label: "Trackside cabins",
    left: "30%",
    top: "68%",
    color: "#5B3FA3",
    path: "/accommodations/trackside-cabin",
  },
  {
    label: "Pond Cabin",
    left: "85%",
    top: "80%",
    color: "#6BB7E8",
    path: "/accommodations/pond-cabin",
  },
  // {
  //   label: "Standard Bedroom",
  //   left: "15%",
  //   top: "78%",
  //   color: "#6BB7E8",
  //   path: "/accommodations/standard-one-bedrooms",
  // },
  // {
  //   label: "RV Site",
  //   left: "19%",
  //   top: "90%",
  //   color: "#F1C40F",
  //   // path: "/accommodations/rv-site",
  // },
];
