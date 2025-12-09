import React from "react";

interface RulesPolicyBlockProps {
  title: string;
  items: {
    subtitle: string;
    points?: string[]; // OPTIONAL
    para?: string; // OPTIONAL
  }[];
}

export default function RulesPolicyBlock({
  title,
  items,
}: RulesPolicyBlockProps) {
  return (
    <div className="flex flex-col gap-[10px]">
      <div className="my-5">
        <h2 className="text-2xl py-1 font-semibold text-[#d28500] bg-[#FFF5EA] text-[#E48109] text-center">
          {title}
        </h2>
      </div>

      {items.map((item, index) => (
        <div key={index} className="flex flex-col gap-[20px]">
          <p className="text-lg font-bold">{item.subtitle}</p>

          {/* Render PARA only if it exists */}
          {item.para && <p>{item.para}</p>}

          {/* Render POINTS only if they exist */}
          {item.points && item.points.length > 0 && (
            <ul className="list-disc text-base">
              {item.points.map((p, idx) => (
                <li key={idx}>{p}</li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
