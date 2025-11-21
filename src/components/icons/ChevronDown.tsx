import React from "react";

type ChevronDownProps = {
  className?: string;
  width?: number | string;
  height?: number | string;
  style?: React.CSSProperties;
};

export default function ChevronDown({
  className = "",
  width = 16,
  height = 16,
  style,
}: ChevronDownProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 16 16"
      fill="none"
      className={className}
      style={style}
    >
      <path
        d="M13.2807 6.96594L8.93404 11.3126C8.4207 11.8259 7.5807 11.8259 7.06737 11.3126L2.7207 6.96594"
        stroke="#494745"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

