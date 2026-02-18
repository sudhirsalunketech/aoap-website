import type { AmenityCode } from "@/config/amenityIconMap";
import { AMENITY_ICON_MAP } from "@/config/amenityIconMap";
import Image from "next/image";

type Props = {
  code: AmenityCode;
};

const AmenityItem = ({ code }: Props) => {
  const amenity = AMENITY_ICON_MAP[code];

  if (!amenity) return null;

  const { iconSrc, label } = amenity;

  return (
    <div className="flex items-center gap-2 text-sm text-neutral-700">
      <Image
        src={iconSrc}
        alt={label}
        width={16}
        height={16}
        className="h-4 w-4"
      />
      <span>{label}</span>
    </div>
  );
};

export default AmenityItem;
