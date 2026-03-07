import listStyles from "@/styles/scss/foodSection.module.scss";
import Image from "next/image";

import React from "react";

interface OfferActivityCardProps {
  image: string;
  title: string;
  description?: string;
  list?: string[];
}

const OfferActivityCard: React.FC<OfferActivityCardProps> = ({
  image,
  title,
  description,
  list,
}) => {
  return (
    <div className="relative rounded-2xl overflow-visible group h-full flex flex-col">
      <div className="flex flex-col flex-1">
        {/* Top Image */}
        <div className="relative w-full h-[220px] sm:h-[250px] 2xl:h-[320px] rounded-2xl overflow-hidden flex-shrink-0">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          />
        </div>

        {/* Overlapping Content Card */}
        <div className="relative flex flex-col items-center gap-2 -mt-16 mx-4 bg-white rounded-xl px-4 py-4 text-center z-10 shadow-md flex-1 w-[90%] mx-auto">
          <p className="text-lg sm:text-xl font-bold text-black font-[syne] leading-snug">
            {title}
          </p>

          {description && (
            <p className="text-sm md:text-xs leading-relaxed text-black">
              {description}
            </p>
          )}

          {list && list.length > 0 && (
            <ul
              className={`text-xs text-left list-inside ${listStyles.decimalList}`}
            >
              {list.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

export default OfferActivityCard;
