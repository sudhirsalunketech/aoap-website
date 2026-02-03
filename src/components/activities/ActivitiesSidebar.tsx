"use client";

import React from "react";
import Image from "next/image";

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
  { id: "family", label: "Add-ons", prefix: null },
  { id: "example-itineraries", label: "Itineraries", prefix: "Example" },
];

const ActivitiesSidebar: React.FC<ActivitiesSidebarProps> = ({
  activeSection,
  onNavigate,
}) => {
  return (
    <aside className="relative w-full px-4 md:min-h-[400px] md:w-[240px] md:h-[450px] md:sticky md:top-15 md:self-start bg-white overflow-hidden">
      {/* Background Image */}
      <Image
        src="/images/amenities/sidebar-bg.png"
        alt="Sidebar Background"
        fill
        className="w-full md:object-cover z-0"
        priority
      />

      {/* Centered content */}
      <ul className="relative z-10 flex flex-wrap md:flex md:flex-col items-center md:justify-center content-center min-h-[300px] md:min-h-[400px] md:h-full  md:gap-x-3 gap-y-6 md:gap-8 p-4 md:p-0">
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
              className="group cursor-pointer transition-all flex items-center gap-2 relative z-20 select-none justify-center md:justify-start w-[calc(50%-6px)] md:w-auto"
              style={{ pointerEvents: "auto", userSelect: "none" }}
            >
              {/* Orange double arrow icon for active item or on hover */}
              <span
                className={`flex items-center transition-opacity duration-200 ${
                  isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                }`}
              >
                <svg
                  width="18"
                  height="18"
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

              {/* Text content */}
              <div className="flex flex-col pointer-events-none">
                {item.prefix && (
                  <span
                    className={`font-poppins text-md font-normal ${
                      isActive
                        ? "text-[color:var(--brand-orange)]"
                        : "text-white"
                    }`}
                  >
                    {item.prefix}
                  </span>
                )}
                <span
                  className={`font-poppins text-xl font-medium ${
                    isActive ? "text-[color:var(--brand-orange)]" : "text-white"
                  }`}
                >
                  {item.label}
                </span>
              </div>
            </li>
          );
        })}
      </ul>
    </aside>
  );
};

export default ActivitiesSidebar;
