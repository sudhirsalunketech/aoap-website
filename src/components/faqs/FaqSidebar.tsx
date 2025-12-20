"use client";

import Image from "next/image";
import { FAQCategory } from "../../lib/constants/faq-data";

interface FaqSidebarProps {
  categories: FAQCategory[];
  onNavigate: (id: string) => void;
  activeId: string;
}

export default function FaqSidebar({
  categories,
  onNavigate,
  activeId,
}: FaqSidebarProps) {
  const handleClick = (id: string) => {
    onNavigate(id);
  };

  return (
    <div className="w-90 bg-white rounded-2xl shadow-sm p-4 md:sticky top-24 h-fit space-y-2">
      {categories.map((cat, index) => {
        const isActive = activeId === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => handleClick(cat.id)}
            className={`
              w-full flex items-center justify-between px-5 py-3 rounded-xl 
              text-left font-semibold transition-all
              ${
                isActive
                  ? "bg-[#F4A64C] !text-white"
                  : "text-black hover:bg-[#F4A64C] hover:!text-white"
              }
            `}
          >
            <span className="text-base">
              {index + 1}. {cat.title}
            </span>

            <Image
              src="/icons/arrow-back.svg"
              alt="arrow"
              width={18}
              height={18}
              className={`
                transition-all
                ${
                  isActive
                    ? "brightness-0 invert"
                    : "brightness-0 hover:brigthness-1"
                }
              `}
            />
          </button>
        );
      })}
    </div>
  );
}
