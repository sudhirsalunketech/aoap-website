"use client";

import React from "react";
import Image from "next/image";
import grundeBorderStyle from "@/styles/scss/foodSection.module.scss";

interface ActivitiesSidebarProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

const sections = [
  {
    id: "all-inclusive-adventures",
    label: "Adventures",
    prefix: "All-Inclusive",
  },
  { id: "premium", label: "Activities", prefix: "All-Inclusive" },
  {
    id: "all-inclusive-amenities",
    label: "Amenities",
    prefix: "All-Inclusive",
  },
  { id: "family", label: "Add-ons", prefix: "Paid" },
  { id: "example-itineraries", label: "Itineraries", prefix: "Example" },
];

const ActivitiesSidebar: React.FC<ActivitiesSidebarProps> = ({
  activeSection,
  onNavigate,
}) => {
  return (
    <div className="relative w-full md:w-[260px] md:sticky md:top-20 md:self-start">
      {/* Top grunge border */}
      <Image
        src="/images/amenities/grunge-border-top.png"
        alt="Top border"
        width={600}
        height={40}
        className="w-full object-contain block -mb-[1px]"
        priority
      />

      {/* Sidebar body with background and lines */}
      <aside
        className={`relative w-full overflow-hidden py-5 flex items-center justify-center !bg-[var(--accent-green)] bg-[url('/images/svg/itineraries/lines.svg')] ${grundeBorderStyle.grungeContainer}`}
      >
        {/* Centered content */}
        <ul className="relative mx-auto z-10 grid grid-cols-2 gap-y-6 gap-x-10 md:flex md:flex-col md:items-start md:gap-y-8 md:h-full p-4 md:p-0">
          {sections.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li
                key={item.id}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onNavigate(item.id);
                }}
                onMouseDown={(e) => {
                  // Fallback handler in case onClick doesn't fire
                  if (e.button === 0) {
                    e.preventDefault();
                    e.stopPropagation();
                    onNavigate(item.id);
                  }
                }}
                className="group cursor-pointer transition-all flex items-start gap-2 relative z-20 select-none w-full"
                style={{ pointerEvents: "auto", userSelect: "none" }}
              >
                {/* Orange double arrow icon for active item or on hover */}
                <span
                  className={`flex  items-start transition-opacity duration-200 flex-shrink-0 pt-0.5 ${
                    isActive
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                >
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 18 18"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M17.8473 8.59925L12.4476 2.59958C12.3324 2.47239 12.1716 2.40039 12.0012 2.40039H8.40142C8.16504 2.40039 7.95025 2.53958 7.85305 2.75557C7.75706 2.97276 7.79666 3.22595 7.95505 3.40114L12.9936 9.00003L7.95505 14.5977C7.79666 14.7741 7.75586 15.0273 7.85305 15.2433C7.95025 15.4605 8.16504 15.5997 8.40142 15.5997H12.0012C12.1716 15.5997 12.3324 15.5265 12.4476 15.4017L17.8473 9.40201C18.0525 9.17402 18.0525 8.82604 17.8473 8.59925Z"
                      fill="var(--brand-orange)"
                    />
                    <path
                      d="M10.0465 8.59925L4.64682 2.59958C4.53163 2.47239 4.37084 2.40039 4.20045 2.40039H0.600642C0.364255 2.40039 0.149467 2.53958 0.0522719 2.75557C-0.0437229 2.97276 -0.00412505 3.22595 0.154266 3.40114L5.19279 9.00003L0.154266 14.5977C-0.00412505 14.7741 -0.0449228 15.0273 0.0522719 15.2433C0.149467 15.4605 0.364255 15.5997 0.600642 15.5997H4.20045C4.37084 15.5997 4.53163 15.5265 4.64682 15.4017L10.0465 9.40201C10.2517 9.17402 10.2517 8.82604 10.0465 8.59925Z"
                      fill="var(--brand-orange)"
                    />
                  </svg>
                </span>

                {/* Text content - left aligned */}
                <div className="flex flex-col pointer-events-none text-left">
                  {item.prefix && (
                    <p
                      className={`!left-label text-md ${
                        isActive
                          ? "text-[color:var(--brand-orange)]"
                          : "text-white"
                      }`}
                    >
                      {item.prefix}
                    </p>
                  )}
                  <p
                    className={`left-label !text-2xl mt-[-2px] ${
                      isActive
                        ? "text-[color:var(--brand-orange)]"
                        : "text-white"
                    }`}
                  >
                    {item.label}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* Bottom grunge border */}
      <Image
        src="/images/amenities/grunge-border-bottom.png"
        alt="Bottom border"
        width={600}
        height={40}
        className="w-full object-cover block -mt-[1px]"
        priority
      />
    </div>
  );
};

export default ActivitiesSidebar;
