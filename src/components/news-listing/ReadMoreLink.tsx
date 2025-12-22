import React from "react";
import Image from "next/image";
import Link from "next/link";

interface ReadMoreLinkProps {
  href?: string;
  label?: string;
  iconSrc?: string;

  className?: string;
  labelClassName?: string;
  arrowWrapperClassName?: string;
  arrowClassName?: string;
}

const ReadMoreLink: React.FC<ReadMoreLinkProps> = ({
  href = "#",
  label = "Read More",
  iconSrc = "/icons/arrow_forward.svg",

  className = "",
  labelClassName = "",
  arrowWrapperClassName = "",
  arrowClassName = "",
}) => {
  return (
    <Link
      href={href}
      className={`group flex items-center gap-2 text-xs text-[#E48109] ${className}`}
    >
      {/* LABEL */}
      <span
        className={`group-hover:underline underline-offset-4 transition-all duration-300 ${labelClassName}`}
      >
        {label}
      </span>

      {/* ARROW WRAPPER */}
      <span
        className={`relative w-6 h-6 overflow-hidden border border-[#E48109] rounded-full flex items-center justify-center ${arrowWrapperClassName}`}
      >
        {/* Arrow going out */}
        <Image
          src={iconSrc}
          alt="arrow"
          width={10}
          height={10}
          className={`absolute transition-all duration-300 group-hover:translate-x-6 group-hover:opacity-0 ${arrowClassName}`}
        />

        {/* Arrow coming in */}
        <Image
          src={iconSrc}
          alt="arrow"
          width={10}
          height={10}
          className={`absolute -translate-x-6 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 ${arrowClassName}`}
        />
      </span>
    </Link>
  );
};

export default ReadMoreLink;
