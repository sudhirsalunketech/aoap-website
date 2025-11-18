import React from "react";

type ArrowCircleRightProps = {
  className?: string;
  width?: number;
  height?: number;
};

export default function ArrowCircleRight({
  className = "",
  width = 20,
  height = 20,
}: ArrowCircleRightProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle
        cx="11"
        cy="11"
        r="10"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M8 11L14 11M14 11L11 8M14 11L11 14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
