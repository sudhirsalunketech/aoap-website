import type { AmenityCode } from "@/config/amenityIconMap";
import { AMENITY_ICON_MAP } from "@/config/amenityIconMap";

type Props = {
  code: AmenityCode;
};

const AmenityItem = ({ code }: Props) => {
  const amenity = AMENITY_ICON_MAP[code];

  if (!amenity) return null;

  const { Icon, label } = amenity;

  return (
    <div className="flex items-center gap-2 text-sm text-neutral-700">
      <Icon className="h-4 w-4 text-neutral-600" />
      <span>{label}</span>
    </div>
  );
};

export default AmenityItem;
