import CouplesIcon from "@/components/icons/itineraries/CouplesIcon";
import FamilyIcon from "@/components/icons/itineraries/FamilyIcon";
import ThrillSeekerIcon from "@/components/icons/itineraries/ThrillSeekerIcon";
import { ItineraryCategory } from "@/types/itinerary";

export const CATEGORY_TABS = [
  {
    id: ItineraryCategory.ThrillSeekers,
    label: "For Thrill Seekers",
    Icon: ThrillSeekerIcon,
  },
  {
    id: ItineraryCategory.Family,
    label: "For Family",
    Icon: FamilyIcon,
  },
  {
    id: ItineraryCategory.Couples,
    label: "For Couples",
    Icon: CouplesIcon,
  },
] as const;
