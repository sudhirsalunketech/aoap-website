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
  iconSrc = "/icons/arrow_forward.svg",
}) => {
  return (
    <Link
      href={href}
      className="group read-more-link text-xs text-[#E48109] flex items-center gap-1"
    >
      <span className="text-[#E48109] group-hover:underline underline-offset-4 transition-all duration-300">
        {label}
      </span>

      {/* ✅ THIS SPAN WILL ROTATE */}
      <span className="w-5 h-5 flex items-center justify-center border border-[#E48109] rounded-full">
        <Image
          src={iconSrc}
          alt={label}
          width={10}
          height={10}
          className="arrow-rotate object-cover w-[10px] h-[10px]"
        />
      </span>
    </Link>
  );
};

export default ReadMoreLink;
