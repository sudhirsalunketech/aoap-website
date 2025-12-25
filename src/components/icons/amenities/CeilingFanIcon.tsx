import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export const CeilingFanIcon: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_6814_14100)">
      <mask
        id="mask0_6814_14100"
        style={{ maskType: "luminance" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="30"
        height="30"
      >
        <path d="M0 1.90735e-06H30V30H0V1.90735e-06Z" fill="white" />
      </mask>
      <g mask="url(#mask0_6814_14100)">
        <path
          d="M10.293 0.878887H5.58594V10.293H10.293C12.8926 10.293 15.0001 8.18553 15.0001 5.58596C15.0001 2.98633 12.8926 0.878887 10.293 0.878887Z"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M0.878906 3.23242H5.58586"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.58586 7.93945H0.878906"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 5.58598H23.2372C26.4869 5.58598 29.1211 8.22024 29.1211 11.4697C29.1211 14.7193 26.4869 17.3535 23.2372 17.3535H6.76266C3.51311 17.3535 0.878906 19.9878 0.878906 23.2373C0.878906 26.4868 3.51311 29.1211 6.76266 29.1211H29.1211"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
    <defs>
      <clipPath id="clip0_6814_14100">
        <rect width="30" height="30" fill="white" />
      </clipPath>
    </defs>
  </svg>
);
