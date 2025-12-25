import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export const PhotoSessionIcon: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <mask
      id="mask0_6814_13869"
      style={{ maskType: "luminance" }}
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="30"
      height="30"
    >
      <path d="M0 1.90735e-06H30V30H0V1.90735e-06Z" fill="white" />
    </mask>
    <g mask="url(#mask0_6814_13869)">
      <path
        d="M13.8279 21.6849H5.15473V9.88779H0.878906V5.25888L7.49848 2.32914L16.7019 2.32961L23.32 5.25888V9.88779H19.0457V16.875"
        stroke="#454545"
        strokeMiterlimit="22.926"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.0167 2.32943C15.9418 4.42053 14.2083 6.10791 12.0997 6.10791C9.991 6.10791 8.25732 4.42029 8.18262 2.32902"
        stroke="#454545"
        strokeMiterlimit="22.926"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26.0397 24.082L29.1204 25.8606C28.153 27.5361 26.1717 28.2178 24.3687 27.1768L19.8711 24.5801"
        stroke="#454545"
        strokeMiterlimit="22.926"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.9229 16.9308C23.2744 16.9308 26.0165 19.673 26.0165 23.0246V24.3018H13.8291V23.0246C13.8291 19.673 16.5713 16.9308 19.9229 16.9308Z"
        stroke="#454545"
        strokeMiterlimit="22.926"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.4453 24.3018V20.9619C21.4453 19.6795 22.2603 18.5814 23.3987 18.1589"
        stroke="#454545"
        strokeMiterlimit="22.926"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);
