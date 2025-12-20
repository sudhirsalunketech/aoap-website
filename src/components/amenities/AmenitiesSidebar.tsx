"use client";

import React from "react";
import Image from "next/image";

interface AmenitiesSidebarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

const sections = [
  { id: "water", label: "Water and Relaxation" },
  { id: "adventure", label: "Adventure & Activities" },
  { id: "food", label: "Food and Drinks" },
  { id: "facilities", label: "Facilities and Perks" },
];

const AmenitiesSidebar: React.FC<AmenitiesSidebarProps> = ({
  activeSection,
  onNavigate,
}) => {
  return (
    <aside className="relative w-full h-[450px] md:w-[280px] md:h-[450px] md:sticky md:top-10 bg-white overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/amenities/sidebar-bg.png"
        alt="Sidebar Background"
        fill
        className="object-contain z-0"
        priority
      />

      {/* Centered content */}
      <ul className="relative z-10 flex flex-col items-center justify-center h-full gap-12 text-center">
        {sections.map((item) => (
          <li
            key={item.id}
            onClick={() => onNavigate(item.id)}
            className={`cursor-pointer font-poppins text-[16px] transition-all ${
              activeSection === item.id
                ? "text-[color:var(--brand-orange)] font-medium"
                : "text-white font-regular"
            }`}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default AmenitiesSidebar;
