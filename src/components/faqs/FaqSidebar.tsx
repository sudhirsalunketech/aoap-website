"use client";

import Image from "next/image";
import { useState } from "react";
import { FAQCategory } from "./faq-data";

interface FaqSidebarProps {
  categories: FAQCategory[];
  onNavigate: (id: string) => void;
}

export default function FaqSidebar({
  categories,
  onNavigate,
}: FaqSidebarProps) {
  const [activeId, setActiveId] = useState<string>(categories[0]?.id ?? "");

  const handleClick = (id: string) => {
    setActiveId(id);
    onNavigate(id);
  };

  return (
    <div
      className="
        w-72 bg-white rounded-2xl shadow-sm p-4 
        sticky top-24 h-fit space-y-2
      "
    >
      {categories.map((cat, index) => {
        const isActive = activeId === cat.id;

        return (
          <button
            key={cat.id}
            onClick={() => handleClick(cat.id)}
            className={`
              w-full flex items-center justify-between px-5 py-3 rounded-xl 
              text-left font-semibold transition-all
              ${isActive ? "bg-[#F4A64C] text-white" : "text-[#4A4A4A]"}
            `}
          >
            {/* TEXT → white if active, black otherwise */}
            <span className="text-[12px]">
              {index + 1}. {cat.title}
            </span>

            {/* ICON → white if active, black otherwise */}
            <Image
              src="/images/faq/arrow-back.svg"
              alt="arrow"
              width={18}
              height={18}
              className={`
                transition-all
                ${isActive ? "invert brightness-200" : ""}
              `}
            />
          </button>
        );
      })}
    </div>
  );
}
