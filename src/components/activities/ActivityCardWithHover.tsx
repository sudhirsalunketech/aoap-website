"use client";

import ActivityCard from "@/components/amenities/ActivityCard";
import React, { useState } from "react";
import { CardData } from "@/lib/constants/activitiesData";

interface ActivityCardWithHoverProps {
  card: CardData;
  cardId: string;
}

const ActivityCardWithHover: React.FC<ActivityCardWithHoverProps> = ({
  card,
  cardId,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group h-full flex flex-col"
    >
      {/* ===== SMOKE BACKGROUND ===== */}
      <div
        className={`absolute left-1/2 top-1/2 w-[120%] h-[120%] -translate-x-1/2 -translate-y-1/2 bg-no-repeat bg-center bg-cover transition-all duration-300 ease-out pointer-events-none
          ${isHovered ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
        style={{
          backgroundImage: `url('/images/amenities/smoke-bg.png')`,
          zIndex: 0,
        }}
      />

      {/* ===== CARD LAYER ===== */}
      <div className="relative z-10 h-full flex flex-col flex-1">
        <ActivityCard
          image={card.image}
          title={card.title}
          subtitle={card.subtitle}
          optionalLine={card.optionalLine}
          description={card.description}
          descriptionLeadBold={card.descriptionLeadBold}
          cta={card.cta}
          details={card.details}
          comingSoonImage={card.comingSoonImage}
          hideSubtitleAndCTA={card.hideSubtitleAndCTA}
          hideCTA={card.hideCTA}
          href={card.href}
        />
      </div>
    </div>
  );
};

export default ActivityCardWithHover;
