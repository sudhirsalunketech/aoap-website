import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export const TVIcon: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <path
      d="M12.832 21.001V25.5584H17.168V20.8408"
      stroke="#AC8D56"
      strokeMiterlimit="22.9256"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M0.878906 2.64819C11.8985 3.38542 18.1038 3.38044 29.1211 2.64819V21.1638C18.1057 20.436 11.8944 20.4356 0.878906 21.1638V2.64819Z"
      stroke="#AC8D56"
      strokeMiterlimit="22.9256"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.7869 25.4998L5.87402 27.352"
      stroke="#AC8D56"
      strokeMiterlimit="22.9256"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M17.2119 25.4998L24.1248 27.352"
      stroke="#AC8D56"
      strokeMiterlimit="22.9256"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
