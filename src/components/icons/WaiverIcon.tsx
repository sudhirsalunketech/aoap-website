import React from "react";

type WaiverIconProps = {
  className?: string;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
};

export default function WaiverIcon({
  className = "",
  width = 24,
  height = 24,
  style,
}: WaiverIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={width}
      height={height}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      style={style}
    >
      <g clipPath="url(#clip0_2480_25382)">
        <path
          d="M7.3125 10.125H16.6875"
          stroke="white"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.3125 13.875H16.6875"
          stroke="white"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7.3125 17.625H12.9375"
          stroke="white"
          strokeWidth="1.5"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <mask
          id="mask0_2480_25382"
          style={{ maskType: "luminance" }}
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="24"
          height="24"
        >
          <path
            d="M0 1.90735e-06H24V24H0V1.90735e-06Z"
            fill="white"
          />
        </mask>
        <g mask="url(#mask0_2480_25382)">
          <path
            d="M20.4375 21.1875C20.4375 22.223 19.598 23.0625 18.5625 23.0625H5.4375C4.40198 23.0625 3.5625 22.223 3.5625 21.1875V2.8125C3.5625 1.77699 4.40198 0.937502 5.4375 0.937502H16.6875C18.7586 0.937502 20.4375 2.61642 20.4375 4.6875V21.1875Z"
            stroke="white"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M20.4375 6.5625V6.56222C20.4375 5.52656 19.5982 4.6875 18.5625 4.6875H16.6875V2.8125C16.6875 1.77698 15.848 0.9375 14.8125 0.9375"
            stroke="white"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
      <defs>
        <clipPath id="clip0_2480_25382">
          <rect width="24" height="24" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

