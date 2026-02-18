export interface StayMapPin {
  label: string;
  left: string;
  top: string;
  color: string;
  path: string;
}

export const STAY_MAP_PINS: StayMapPin[] = [
  {
    label: "Family Cabins",
    left: "12%",
    top: "70%",
    color: "#2F3E4A",
    path: "/stays/family-cabins",
  },
  {
    label: "Duplex Cabins",
    left: "22%",
    top: "73%",
    color: "#F1C40F",
    path: "/stays/standard-one-bedrooms",
  },
  {
    label: "Trackside cabins",
    left: "30%",
    top: "68%",
    color: "#5B3FA3",
    path: "/stays/trackside-cabin",
  },
  {
    label: "Pond Cabin",
    left: "85%",
    top: "80%",
    color: "#6BB7E8",
    path: "/stays/pond-cabin",
  },
];
