import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export const WifiIcon: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <mask
      id="mask0_6814_14264"
      style={{ maskType: "luminance" }}
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="30"
      height="30"
    >
      <path d="M29.5 29.5V0.5H0.5V29.5H29.5Z" fill="white" stroke="white" />
    </mask>
    <g mask="url(#mask0_6814_14264)">
      <path
        d="M6.21094 26.7188H2.69531V23.2031H6.21094V26.7188Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.7891 26.7188H27.3047V23.2031H23.7891V26.7188Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M26.7773 13.2422H3.22266C1.92826 13.2422 0.878906 14.2915 0.878906 15.5859V23.2031H29.1211V15.5859C29.1211 14.2915 28.0718 13.2422 26.7773 13.2422Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24.375 3.28125H5.625C4.33061 3.28125 3.28125 4.33061 3.28125 5.625V13.2422H26.7187V5.625C26.7187 4.33061 25.6695 3.28125 24.375 3.28125Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M29.1211 19.6875H0.878906V23.2031H29.1211V19.6875Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.2422 13.2422H6.79688V11.0959C6.79688 10.3396 7.40994 9.72656 8.16621 9.72656H11.8729C12.6291 9.72656 13.2422 10.3396 13.2422 11.0959V13.2422Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.7578 13.2422H23.2031V11.0959C23.2031 10.3396 22.5901 9.72656 21.8338 9.72656H18.1271C17.3709 9.72656 16.7578 10.3396 16.7578 11.0959V13.2422Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);
