import React from "react";

type ArrowDropDownProps = {
  className?: string;
};

export default function ArrowDropDown({ className = "" }: ArrowDropDownProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 12 6"
      fill="none"
      className={className}
      style={{
        width: "0.75rem",
        height: "0.375rem",
        aspectRatio: "2/1",
      }}
    >
      <path d="M6 6L0 0H12L6 6Z" fill="currentColor" />
    </svg>
  );
}

