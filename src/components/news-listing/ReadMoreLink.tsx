import React from "react";
import Image from "next/image";
import Link from "next/link";

interface ReadMoreLinkProps {
  href?: string;
  label?: string;
  iconSrc?: string;
}

const ReadMoreLink: React.FC<ReadMoreLinkProps> = ({
  href = "#",
  label = "Read More",
  iconSrc = "/icons/read-more.svg",
}) => {
  return (
    <>
      <Link
        href={href}
        className="group text-xs text-[#E48109] flex items-center gap-1"
      >
        {/* ✅ Text underline on hover */}
        <span className="text-[#E48109] group-hover:underline underline-offset-4 transition-all duration-300">
          {label}
        </span>

        {/* ✅ ONLY arrow rotates horizontally 360° */}
        <span className="inline-block arrow-rotate">
          <Image
            src={iconSrc}
            alt={label}
            width={18}
            height={18}
            className="object-cover w-[18px] h-[18px]"
          />
        </span>
      </Link>

      {/* ✅ SAME FILE STYLE (No external CSS needed) */}
      <style jsx>{`
        .arrow-rotate {
          transition: transform 0.7s ease-in-out;
          transform-style: preserve-3d;
        }

        .group:hover .arrow-rotate {
          transform: rotateY(360deg);
        }
      `}</style>
    </>
  );
};

export default ReadMoreLink;
