import React, { ReactNode } from "react";

interface RulesPolicyBlockProps {
  title: string;
  titleClassName?: string;
  items: {
    subtitle: string;
    points?: (string | ReactNode)[];
    para?: string;
  }[];
}

export default function RulesPolicyBlock({
  title,
  titleClassName = "font-bold",
  items,
}: RulesPolicyBlockProps) {
  return (
    <div className="flex flex-col gap-[10px]">
      <div className="my-5">
        <h2
          className={`text-2xl py-1 ${titleClassName} bg-[#FFF5EA] text-[#E48109] text-center`}
        >
          {title}
        </h2>
      </div>

      {items.map((item, index) => (
        <div key={index} className="flex flex-col gap-4">
          <p className="text-lg font-bold text-[#333]">{item.subtitle}</p>

          {/* Render PARA only if it exists */}
          {item.para && (
            <p className="text-base text-[#555] leading-relaxed">{item.para}</p>
          )}

          {/* Render POINTS only if they exist */}
          {item.points && item.points.length > 0 && (
            <ul className="list-none text-base space-y-1.5">
              {item.points.map((point, idx) => (
                <li
                  key={idx}
                  className="relative pl-4 text-[#555] leading-relaxed before:content-['•'] before:absolute before:left-0 before:top-0 before:text-[#333] before:font-bold"
                >
                  {point}
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
