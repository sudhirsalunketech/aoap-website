import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;
type AmenityIconProps = IconProps & {
  code?: string;
};

const REQUIRED_AMENITY_CODES = [
  "STAY_ACC_SITE_AMENITIES_AC",
  "STAY_ACC_SITE_AMENITIES_ELECTRICITY",
  "STAY_ACC_SITE_AMENITIES_HEAT",
  "STAY_ACC_SITE_AMENITIES_MINI_FRIDGE",
  "STAY_ACC_SITE_AMENITIES_PVT_BATHROOM",
  "STAY_ACC_SITE_AMENITIES_PVT_SHOWER",
  "STAY_ACC_SITE_AMENITIES_REFRIGERATOR",
  "STAY_ACC_SITE_AMENITIES_WIFI",
  "STAY_ACC_SITE_AMENITIES_KITCHEN",
  "STAY_ACC_SITE_AMENITIES_TV_CABLE",
  "STAY_ACC_SITE_AMENITIES_LINENS_PROVIDED",
  "STAY_ACC_SITE_AMENITIES_TRACKSIDE",
  "STAY_ACC_SITE_AMENITIES_OVEN",
  "STAY_ACC_SITE_AMENITIES_STOVE",
  "STAY_ACC_SITE_AMENITIES_MICROWAVE",
  "STAY_ACC_SITE_AMENITIES_4_PEOPLE",
  "STAY_ACC_SITE_AMENITIES_6_BUNDLES",
  "STAY_ACC_SITE_AMENITIES_KING_SIZE_BED",
  "STAY_ACC_SITE_AMENITIES_CEILING_FAN",
  "STAY_ACC_SITE_AMENITIES_CEILING_CABLE",
] as const;

type AmenityCode = (typeof REQUIRED_AMENITY_CODES)[number];

const AirConditioningSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <mask
      id="mask0_6814_14032"
      style={{ maskType: "luminance" }}
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="30"
      height="30"
    >
      <path d="M0 1.90735e-06H30V30H0V1.90735e-06Z" fill="white" />
    </mask>
    <g mask="url(#mask0_6814_14032)">
      <path
        d="M27.3633 15.8789H2.63672C1.66594 15.8789 0.878906 15.0919 0.878906 14.1211V5.33203C0.878906 4.36125 1.66594 3.57422 2.63672 3.57422H27.3633C28.3341 3.57422 29.1211 4.36125 29.1211 5.33203V14.1211C29.1211 15.0919 28.3341 15.8789 27.3633 15.8789Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.39453 12.3633H25.6055"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.9688 8.84766C22.9688 9.33305 22.5752 9.72656 22.0898 9.72656C21.6045 9.72656 21.2109 9.33305 21.2109 8.84766C21.2109 8.36221 21.6045 7.96875 22.0898 7.96875C22.5752 7.96875 22.9688 8.36221 22.9688 8.84766Z"
        fill="#AC8D56"
      />
      <path
        d="M26.4844 8.84766C26.4844 9.33305 26.0909 9.72656 25.6055 9.72656C25.1201 9.72656 24.7266 9.33305 24.7266 8.84766C24.7266 8.36221 25.1201 7.96875 25.6055 7.96875C26.0909 7.96875 26.4844 8.36221 26.4844 8.84766Z"
        fill="#AC8D56"
      />
      <path
        d="M4.45312 26.4258C6.60768 25.3485 7.96875 23.1463 7.96875 20.7374V19.3945"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.0312 19.3945V20.7374C22.0312 23.1463 23.3923 25.3485 25.5469 26.4258"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15 19.3945V26.4258"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.5156 19.3945V26.4258"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.4844 19.3945V26.4258"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);

const WifiSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_6814_14176)">
      <mask
        id="mask0_6814_14176"
        style={{ maskType: "luminance" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="30"
        height="30"
      >
        <path d="M0 1.90735e-06H30V30H0V1.90735e-06Z" fill="white" />
      </mask>
      <g mask="url(#mask0_6814_14176)">
        <path
          d="M22.9687 1.17188H7.03125C3.79518 1.17188 1.17188 3.79518 1.17188 7.03125V22.9688C1.17188 26.2048 3.79518 28.8281 7.03125 28.8281H22.9687C26.2048 28.8281 28.8281 26.2048 28.8281 22.9688V7.03125C28.8281 3.79518 26.2048 1.17188 22.9687 1.17188Z"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M21.1702 15.6023C19.4329 13.8554 17.2228 12.9492 14.9797 12.9492C12.7366 12.9493 10.526 13.8555 8.78906 15.6023"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18.1592 18.7671C17.3068 17.9156 16.0886 17.4021 15.0004 17.4023H14.9455C13.8574 17.4021 12.6239 17.9156 11.7715 18.7671"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 20.8008C15.809 20.8008 16.4648 21.4566 16.4648 22.2656C16.4648 23.0746 15.809 23.7305 15 23.7305C14.191 23.7305 13.5352 23.0746 13.5352 22.2656C13.5352 21.4566 14.191 20.8008 15 20.8008Z"
          fill="#AC8D56"
        />
        <path
          d="M23.9512 12.4612C21.4617 9.79007 18.231 8.55468 15.0004 8.55474C11.7698 8.5548 8.53928 9.79013 6.0498 12.4612"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
    <defs>
      <clipPath id="clip0_6814_14176">
        <rect width="30" height="30" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const CeilingFanSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_6814_14235)">
      <path
        d="M15 16.3184C15.7281 16.3184 16.3184 15.7281 16.3184 15C16.3184 14.2719 15.7281 13.6816 15 13.6816C14.2719 13.6816 13.6816 14.2719 13.6816 15C13.6816 15.7281 14.2719 16.3184 15 16.3184Z"
        stroke="#AC8D56"
        strokeMiterlimit="2.6131"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.4482 8.56519C19.4282 9.31864 20.951 10.9416 21.5771 12.9654"
        stroke="#AC8D56"
        strokeMiterlimit="2.6131"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.56543 12.5514C9.31889 10.5714 10.9419 9.04862 12.9656 8.42261"
        stroke="#AC8D56"
        strokeMiterlimit="2.6131"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5517 21.4346C10.5717 20.6811 9.04887 19.0581 8.42285 17.0344"
        stroke="#AC8D56"
        strokeMiterlimit="2.6131"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.4344 17.4485C20.6809 19.4285 19.0579 20.9513 17.0342 21.5773"
        stroke="#AC8D56"
        strokeMiterlimit="2.6131"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.8173 17.8174C19.3733 16.2614 19.3733 13.7386 17.8173 12.1826C16.2613 10.6267 13.7386 10.6267 12.1826 12.1826C10.6266 13.7386 10.6266 16.2614 12.1826 17.8174C13.7386 19.3733 16.2613 19.3733 17.8173 17.8174Z"
        stroke="#AC8D56"
        strokeMiterlimit="2.6131"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.3446 11.1215C12.6594 6.58085 13.7389 2.66075 19.2304 1.48126L22.6572 0.745207C27.2394 -0.239051 27.5663 6.31378 23.7489 6.48095L20.3221 6.63107C18.1012 6.72833 16.5164 8.78187 16.2741 10.9601"
        stroke="#AC8D56"
        strokeMiterlimit="2.6131"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.1215 16.6553C6.58085 17.3405 2.66075 16.261 1.48126 10.7695L0.745206 7.34274C-0.239051 2.76047 6.31378 2.43358 6.48101 6.25096L6.63112 9.67776C6.72839 11.8987 8.78192 13.4835 10.9601 13.7258"
        stroke="#AC8D56"
        strokeMiterlimit="2.6131"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.6557 18.8787C17.341 23.4193 16.2614 27.3394 10.77 28.5189L7.34323 29.2549C2.76096 30.2392 2.43407 23.6863 6.25145 23.5191L9.67825 23.369C11.8992 23.2717 13.484 21.2182 13.7263 19.04"
        stroke="#AC8D56"
        strokeMiterlimit="2.6131"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.8789 13.3446C23.4195 12.6594 27.3396 13.7389 28.5191 19.2304L29.2552 22.6572C30.2394 27.2394 23.6866 27.5663 23.5194 23.7489L23.3692 20.3221C23.272 18.1012 21.2184 16.5164 19.0402 16.2741"
        stroke="#AC8D56"
        strokeMiterlimit="2.6131"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_6814_14235">
        <rect width="30" height="30" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const CableSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_6814_14571)">
      <path
        d="M3.22951 14.3555H2.04393C1.40051 14.3555 0.878906 13.8339 0.878906 13.1904V5.56641H4.39453V13.1904C4.39453 13.8339 3.87293 14.3555 3.22951 14.3555Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0.996094 10.8398H4.23891"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.63672 0.878906V5.39062"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.07518 14.3555H10.2608C10.9042 14.3555 11.4258 13.8339 11.4258 13.1904V5.56641H7.91016V13.1904C7.91016 13.8339 8.43176 14.3555 9.07518 14.3555Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.3082 10.8398H8.06543"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.66797 0.878906V5.39062"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.292 14.3555H16.1064C15.463 14.3555 14.9414 13.8339 14.9414 13.1904V5.56641H18.457V13.1904C18.457 13.8339 17.9354 14.3555 17.292 14.3555Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.0586 10.8398H18.3014"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16.6992 0.878906V5.39062"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.5297 29.1211H21.3609H16.6992H14.3297C11.7551 29.1211 9.66797 27.034 9.66797 24.4594V14.3555"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21.5297 29.1211H21.3609C18.7863 29.1211 16.6992 27.034 16.6992 24.4594V14.3555"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.9492 12.3633H24.4336V15.8789H27.9492V12.3633Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.4099 20.5664H24.9729C24.0278 20.5664 23.2617 19.8003 23.2617 18.8552V15.8789H29.1211V18.8552C29.1211 19.8003 28.355 20.5664 27.4099 20.5664Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.61719 14.3555V24.4593C2.61719 27.0339 4.70436 29.1211 7.27897 29.1211H16.6989H21.5293C24.1039 29.1211 26.1911 27.0339 26.1911 24.4593V20.5664"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_6814_14571">
        <rect width="30" height="30" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const PrivateShowerSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_6814_14348)">
      <path
        d="M22.9792 28.6667H6.97925C3.3042 28.6667 0.3125 25.675 0.3125 22V16H29.6458V22C29.6458 25.675 26.6541 28.6667 22.9792 28.6667ZM1.64575 17.3333V22C1.64575 24.9417 4.0376 27.3333 6.97925 27.3333H22.9792C25.9209 27.3333 28.3125 24.9417 28.3125 22V17.3333H1.64575Z"
        fill="#AC8D56"
      />
      <path
        d="M8.3125 27.9998H9.64575V29.9998H8.3125V27.9998Z"
        fill="#AC8D56"
      />
      <path
        d="M20.3125 27.9998H21.6458V29.9998H20.3125V27.9998Z"
        fill="#AC8D56"
      />
      <path
        d="M5.64575 16.6667H4.3125V4.66675C4.3125 2.09155 6.40405 0 8.97925 0C11.5542 0 13.6458 2.09155 13.6458 4.66675V5.33325H12.3125V4.66675C12.3125 2.82495 10.8208 1.33325 8.97925 1.33325C7.13745 1.33325 5.64575 2.82495 5.64575 4.66675V16.6667Z"
        fill="#AC8D56"
      />
      <path
        d="M17.6458 10.6667H8.3125V9.33325C8.3125 6.7583 10.4041 4.66675 12.9792 4.66675C15.5542 4.66675 17.6458 6.7583 17.6458 9.33325V10.6667ZM9.64575 9.33325H16.3125C16.3125 7.4917 14.8208 6 12.9792 6C11.1375 6 9.64575 7.4917 9.64575 9.33325Z"
        fill="#AC8D56"
      />
    </g>
    <defs>
      <clipPath id="clip0_6814_14348">
        <rect width="30" height="30" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const MiniFridgeSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_6814_14453)">
      <mask
        id="mask0_6814_14453"
        style={{ maskType: "luminance" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="30"
        height="30"
      >
        <path d="M0 1.90735e-06H30V30H0V1.90735e-06Z" fill="white" />
      </mask>
      <g mask="url(#mask0_6814_14453)">
        <path
          d="M20.2734 25.6055V29.1211H23.7891V25.6055H25.5469C26.5177 25.6055 27.3047 24.8184 27.3047 23.8477V2.63672C27.3047 1.66588 26.5177 0.878908 25.5469 0.878908H4.45312C3.48229 0.878908 2.69531 1.66588 2.69531 2.63672V23.8477C2.69531 24.8184 3.48229 25.6055 4.45312 25.6055H6.21094V29.1211H9.72656V25.6055"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.21094 25.6055H23.7891"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23.7891 6.21094V13.2422"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 9.72656V16.7578"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.2422 18.5156L15 16.7578L16.7578 18.5156"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.2422 7.96875L15 9.72656L16.7578 7.96875"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11.4844 13.2422H18.5156"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20.2734 15L18.5156 13.2422L20.2734 11.4844"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9.72656 15L11.4844 13.2422L9.72656 11.4844"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
    <defs>
      <clipPath id="clip0_6814_14453">
        <rect width="30" height="30" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const RefrigeratorSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_16175_71251)">
      <mask
        id="mask0_16175_71251"
        style={{ maskType: "luminance" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="30"
        height="30"
      >
        <path d="M0 1.90735e-06H30V30H0V1.90735e-06Z" fill="white" />
      </mask>
      <g mask="url(#mask0_16175_71251)">
        <path
          d="M9.35156 29.1211V27.2383"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20.6484 29.1211V27.2383"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23.4727 2.76174C23.4727 1.72194 22.6296 0.878949 21.5899 0.878949H8.41014C7.37039 0.878949 6.52734 1.72194 6.52734 2.76174V25.3555C6.52734 26.3953 7.37039 27.2383 8.41014 27.2383H21.5899C22.6296 27.2383 23.4727 26.3953 23.4727 25.3555V2.76174Z"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.52734 10.293H23.4727"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19.707 6.52734V4.64455"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M19.707 18.7656V14.0586"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
    <defs>
      <clipPath id="clip0_16175_71251">
        <rect width="30" height="30" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const KingSizeBedSvg: React.FC<IconProps> = (props) => (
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

const KitchenSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <path
      d="M9.779 21.5039H3.22266V25.4883H9.779V21.5039Z"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinejoin="round"
    />
    <path
      d="M12.3574 16.3477V28.0664"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinejoin="round"
    />
    <path
      d="M18.75 16.3477H0.644531V28.0664H18.75V16.3477Z"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinejoin="round"
    />
    <path
      d="M29.3555 6.21094H18.75V28.0664H29.3555V6.21094Z"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinejoin="round"
    />
    <path
      d="M9.10979 5.71057H3.89166L0.803711 8.67647H12.1977L9.10979 5.71057Z"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M9.10973 1.93359H3.8916V5.71061H9.10973V1.93359Z"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="3.22266" cy="18.9258" r="0.644531" fill="#AC8D56" />
    <circle cx="5.80078" cy="18.9258" r="0.644531" fill="#AC8D56" />
    <path
      d="M9.779 18.9258H8.37891"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M18.75 14.6484H29.3555"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinejoin="round"
    />
    <path
      d="M18.7503 20.2539H12.3574"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinejoin="round"
    />
    <path
      d="M18.7503 24.1602H12.3574"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinejoin="round"
    />
    <path
      d="M21.3281 10.4883V11.0742"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M21.3281 18.2227V18.8086"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const LinensSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_16175_37610)">
      <path
        d="M4.39453 22.0898H25.6055"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <mask
        id="mask0_16175_37610"
        style={{ maskType: "luminance" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="30"
        height="30"
      >
        <path d="M0 1.90735e-06H30V30H0V1.90735e-06Z" fill="white" />
      </mask>
      <g mask="url(#mask0_16175_37610)">
        <path
          d="M2.63672 25.6055C1.66992 25.6055 0.878906 26.3965 0.878906 27.3633C0.878906 28.3301 1.66992 29.1211 2.63672 29.1211H25.6055C27.5471 29.1211 29.1211 27.5471 29.1211 25.6055"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25.6055 25.6055H2.63672"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4.39453 25.6055C2.45291 25.6055 0.878906 24.0315 0.878906 22.0898C0.878906 20.1482 2.45291 18.5742 4.39453 18.5742H22.0898C22.0898 16.6406 23.6719 15.0586 25.6055 15.0586C27.5391 15.0586 29.1211 16.6406 29.1211 18.5742C29.1211 20.5078 27.5391 22.0898 25.6055 22.0898"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22.0898 18.5742H25.6055"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M0.878906 22.0898V7.91016C0.878906 5.96854 2.45291 4.39453 4.39453 4.39453H22.09L22.0898 18.5742"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22.0898 4.39453C22.0898 2.45291 23.6638 0.878909 25.6055 0.878909C27.5471 0.878909 29.1211 2.45291 29.1211 4.39453V18.5742"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25.6055 22.0898C27.5471 22.0898 29.1211 23.6638 29.1211 25.6055"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </g>
    <defs>
      <clipPath id="clip0_16175_37610">
        <rect width="30" height="30" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const TrackSideSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="31"
    viewBox="0 0 30 31"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_16175_48324)">
      <mask
        id="mask0_16175_48324"
        style={{ maskType: "luminance" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="30"
        height="31"
      >
        <path d="M0 0.666748H30V30.6667H0V0.666748Z" fill="white" />
      </mask>
      <g mask="url(#mask0_16175_48324)">
        <path
          d="M0.585938 23.068V8.26548C0.585938 4.39858 3.73184 1.25268 7.59879 1.25268H16.9588C20.5451 1.25268 23.4628 4.1703 23.4628 7.75659C23.4628 11.3428 20.5451 14.2605 16.9588 14.2605H15.9046C15.1292 14.2605 14.4983 14.8913 14.4983 15.6667C14.4983 16.4421 15.1292 17.073 15.9046 17.073H22.9102C26.4964 17.073 29.4141 19.9906 29.4141 23.5769C29.4141 27.1631 26.4964 30.0808 22.9102 30.0808H7.59879C3.73184 30.0808 0.585938 26.9349 0.585938 23.068Z"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M5.27344 18.3109V23.068C5.27344 24.3502 6.31658 25.3933 7.59879 25.3933H22.9102C23.9118 25.3933 24.7266 24.5785 24.7266 23.5769C24.7266 22.5754 23.9118 21.7605 22.9102 21.7605H15.9046C12.5445 21.7605 9.81082 19.0269 9.81082 15.6667C9.81082 12.3067 12.5445 9.573 15.9046 9.573H16.9588C17.9604 9.573 18.7753 8.75819 18.7753 7.75659C18.7753 6.75505 17.9604 5.94019 16.9588 5.94019H7.59879C6.31658 5.94019 5.27344 6.98333 5.27344 8.26554V13.0375"
          stroke="#AC8D56"
          strokeMiterlimit="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16.9588 11.9167H15.9046C13.8335 11.9167 12.1546 13.5957 12.1546 15.6667C12.1546 17.7378 13.8335 19.4167 15.9046 19.4167H22.9102C25.2077 19.4167 27.0703 21.2793 27.0703 23.5769C27.0703 25.8745 25.2077 27.7371 22.9102 27.7371H7.59879C5.02014 27.7371 2.92969 25.6467 2.92969 23.068V8.26548C2.92969 5.68683 5.02014 3.59644 7.59879 3.59644H16.9588C19.2564 3.59644 21.119 5.45901 21.119 7.75659C21.119 10.0542 19.2564 11.9167 16.9588 11.9167Z"
          stroke="#AC8D56"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="27.25 76.31"
        />
      </g>
    </g>
    <defs>
      <clipPath id="clip0_16175_48324">
        <rect width="30" height="31" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const OvenSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_16175_71354)">
      <path
        d="M29.1208 0.879517H0.879883V29.1205H29.1208V0.879517Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M7.21867 7.65195C8.2121 7.65195 9.01743 6.84662 9.01743 5.8532C9.01743 4.85977 8.2121 4.05444 7.21867 4.05444C6.22525 4.05444 5.41992 4.85977 5.41992 5.8532C5.41992 6.84662 6.22525 7.65195 7.21867 7.65195Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.0107 7.65195C16.0041 7.65195 16.8094 6.84662 16.8094 5.8532C16.8094 4.85977 16.0041 4.05444 15.0107 4.05444C14.0172 4.05444 13.2119 4.85977 13.2119 5.8532C13.2119 6.84662 14.0172 7.65195 15.0107 7.65195Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.8027 7.65195C23.7961 7.65195 24.6014 6.84662 24.6014 5.8532C24.6014 4.85977 23.7961 4.05444 22.8027 4.05444C21.8092 4.05444 21.0039 4.85977 21.0039 5.8532C21.0039 6.84662 21.8092 7.65195 22.8027 7.65195Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0.904297 10.6595H29.1188"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.38281 10.6604V25.7305H25.6188V10.6604"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.00684 14.265H21.0149"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M4.39258 19.1133H25.6183"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_16175_71354">
        <rect width="30" height="30" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const StoveSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <mask
      id="mask0_16175_5702"
      style={{ maskType: "luminance" }}
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="30"
      height="30"
    >
      <path d="M0 1.90735e-06H30V30H0V1.90735e-06Z" fill="white" />
    </mask>
    <g mask="url(#mask0_16175_5702)">
      <path
        d="M29.1172 26.9238H0.875V3.07617H29.1172V26.9238Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
      <path
        d="M11.6433 10.8895C11.6433 12.5304 10.3131 13.8606 8.67223 13.8606C7.03137 13.8606 5.70117 12.5304 5.70117 10.8895C5.70117 9.24857 7.03137 7.91837 8.67223 7.91837C10.3131 7.91837 11.6433 9.24857 11.6433 10.8895Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
      <path
        d="M13.2343 15.4521L10.7725 12.9903"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
      <path
        d="M6.57119 8.7887L4.10938 6.32688"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
      <path
        d="M13.2343 6.32688L10.7725 8.7887"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
      <path
        d="M6.57119 12.9905L4.10938 15.4523"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
      <path
        d="M24.2996 10.8895C24.2996 12.5304 22.9694 13.8606 21.3285 13.8606C19.6876 13.8606 18.3574 12.5304 18.3574 10.8895C18.3574 9.24857 19.6876 7.91837 21.3285 7.91837C22.9694 7.91837 24.2996 9.24857 24.2996 10.8895Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
      <path
        d="M25.8905 15.4521L23.4287 12.9903"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
      <path
        d="M19.2274 8.7887L16.7656 6.32688"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
      <path
        d="M25.8905 6.32688L23.4287 8.7887"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
      <path
        d="M19.2274 12.9905L16.7656 15.4523"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
      <path d="M0.875 18.7258H29.1172" stroke="#AC8D56" strokeMiterlimit="10" />
      <path
        d="M3.47852 22.8096H5.23633"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
      <path
        d="M6.99414 22.8096H8.75195"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
      <path
        d="M21.2324 22.8096H22.9902"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
      <path
        d="M24.748 22.8096H26.5059"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
      <path
        d="M12.3633 22.8096H17.6367"
        stroke="#AC8D56"
        strokeMiterlimit="10"
      />
    </g>
  </svg>
);

const MicrowaveSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <path
      d="M28.125 4.99976H1.875C0.841231 4.99976 0 5.84099 0 6.87476V23.1247C0 24.1585 0.841231 24.9997 1.875 24.9997H28.125C29.1588 24.9997 30 24.1585 30 23.1247V6.87476C30 5.84104 29.1588 4.99976 28.125 4.99976ZM22.5 23.7498H1.875C1.53 23.7498 1.24998 23.4685 1.24998 23.1247V6.87476C1.24998 6.52976 1.53 6.24974 1.875 6.24974H22.5V23.7498ZM28.75 23.1248C28.75 23.4686 28.47 23.7498 28.125 23.7498H23.75V6.24979H28.125C28.47 6.24979 28.75 6.52981 28.75 6.87481V23.1248Z"
      fill="#AC8D56"
    />
    <path
      d="M26.25 9.99996C26.9403 9.99996 27.5 9.44033 27.5 8.74998C27.5 8.05963 26.9403 7.5 26.25 7.5C25.5596 7.5 25 8.05963 25 8.74998C25 9.44033 25.5596 9.99996 26.25 9.99996Z"
      fill="#AC8D56"
    />
    <path
      d="M26.25 13.75C26.9403 13.75 27.5 13.1903 27.5 12.5C27.5 11.8096 26.9403 11.25 26.25 11.25C25.5596 11.25 25 11.8096 25 12.5C25 13.1903 25.5596 13.75 26.25 13.75Z"
      fill="#AC8D56"
    />
    <path
      d="M26.25 17.5C26.9403 17.5 27.5 16.9403 27.5 16.25C27.5 15.5596 26.9403 15 26.25 15C25.5596 15 25 15.5596 25 16.25C25 16.9403 25.5596 17.5 26.25 17.5Z"
      fill="#AC8D56"
    />
    <path
      d="M4.37502 21.2498H19.375C19.72 21.2498 20 20.9698 20 20.6248V9.37478C20 9.02978 19.72 8.74976 19.375 8.74976H4.37502C4.03002 8.74976 3.75 9.02978 3.75 9.37478V20.6248C3.75 20.9698 4.03002 21.2498 4.37502 21.2498ZM4.99998 9.9998H18.75V19.9998H4.99998V9.9998Z"
      fill="#AC8D56"
    />
  </svg>
);

const FourPeopleSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <mask
      id="mask0_16175_8258"
      style={{ maskType: "luminance" }}
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="30"
      height="30"
    >
      <path d="M0 1.90735e-06H30V30H0V1.90735e-06Z" fill="white" />
    </mask>
    <g mask="url(#mask0_16175_8258)">
      <path
        d="M12.6562 26.6895C11.51 24.7101 9.36779 23.3783 6.91406 23.3783C4.46033 23.3783 2.31814 24.7101 1.17188 26.6895"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.2289 20.0724C10.2289 18.2418 8.7449 16.7578 6.91426 16.7578C5.08361 16.7578 3.59961 18.2418 3.59961 20.0724C3.59961 21.9031 5.08361 23.3871 6.91426 23.3871C8.7449 23.3871 10.2289 21.9031 10.2289 20.0724Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.3438 26.6895C18.49 24.7101 20.6322 23.3783 23.0859 23.3783C25.5397 23.3783 27.6819 24.7101 28.8281 26.6895"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.7715 20.0724C19.7715 18.2418 21.2555 16.7578 23.0861 16.7578C24.9168 16.7578 26.4008 18.2418 26.4008 20.0724C26.4008 21.9031 24.9168 23.3871 23.0861 23.3871C21.2555 23.3871 19.7715 21.9031 19.7715 20.0724Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M1.25781 13.2422C2.40402 11.2608 4.54627 9.92754 7 9.92754C9.45373 9.92754 11.5959 11.2608 12.7422 13.2422"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.68555 6.62173C3.68555 4.79302 5.16955 3.31054 7.0002 3.31054C8.83084 3.31054 10.3148 4.79302 10.3148 6.62173C10.3148 8.45038 8.83084 9.93286 7.0002 9.93286C5.16955 9.93286 3.68555 8.45038 3.68555 6.62173Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.2578 13.2422C18.404 11.2608 20.5463 9.92754 23 9.92754C25.4537 9.92754 27.5959 11.2608 28.7422 13.2422"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.6855 6.62173C19.6855 4.79302 21.1696 3.31054 23.0002 3.31054C24.8308 3.31054 26.3148 4.79302 26.3148 6.62173C26.3148 8.45038 24.8308 9.93286 23.0002 9.93286C21.1696 9.93286 19.6855 8.45038 19.6855 6.62173Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);

const TwoBedroomsSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="31"
    height="30"
    viewBox="0 0 31 30"
    fill="none"
    {...props}
  >
    <mask
      id="mask0_16175_70389"
      style={{ maskType: "luminance" }}
      maskUnits="userSpaceOnUse"
      x="0"
      y="0"
      width="31"
      height="30"
    >
      <path d="M0 1.90735e-06H31V30H0V1.90735e-06Z" fill="white" />
    </mask>
    <g mask="url(#mask0_16175_70389)">
      <path
        d="M0.43457 27.4475V29.2675C0.43457 29.4292 0.564241 29.5604 0.724142 29.5604H2.27961C2.43951 29.5604 2.56918 29.4292 2.56918 29.2675V27.4475H0.43457Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.4746 27.4477V29.2676C20.4746 29.4294 20.6043 29.5605 20.7642 29.5605H22.3196C22.4796 29.5605 22.6092 29.4294 22.6092 29.2676V27.4477H20.4746Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M0.43457 27.4476H22.609V25.1299H0.43457V27.4476Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.2234 12.7242H19.3162C19.9559 12.7242 20.4745 13.2489 20.4745 13.8961V19.1498H2.56934V13.8961C2.56934 13.2489 3.0879 12.7242 3.72762 12.7242H10.2234Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M22.609 21.4781V20.3217C22.609 19.6745 22.0904 19.1499 21.4507 19.1499H1.59286C0.953136 19.1499 0.43457 19.6745 0.43457 20.3217V25.1299H22.609V21.4781Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5771 19.1498H4.69531V17.1089C4.69531 16.4617 5.21388 15.937 5.8536 15.937H9.41881C10.0585 15.937 10.5771 16.4617 10.5771 17.1089V19.1498Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.3477 19.1498H12.4658V17.1089C12.4658 16.4617 12.9844 15.937 13.6241 15.937H17.1894C17.829 15.937 18.3477 16.4617 18.3477 17.1089V19.1498Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M27.582 27.4818V12.7241"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30.5272 11.927L29.255 8.59766C29.1687 8.37184 28.9541 8.22301 28.7148 8.22301H26.4515C26.2122 8.22301 25.9976 8.37184 25.9114 8.59766L24.6391 11.927C24.4924 12.3109 24.7724 12.7242 25.1793 12.7242H29.987C30.3939 12.7242 30.674 12.3109 30.5272 11.927Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28.9604 29.5605H26.2036C26.0437 29.5605 25.9141 29.4294 25.9141 29.2676V27.7749C25.9141 27.6131 26.0437 27.4819 26.2036 27.4819H28.9604C29.1203 27.4819 29.2499 27.6131 29.2499 27.7749V29.2676C29.2499 29.4294 29.1203 29.5605 28.9604 29.5605Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.2176 3.40914L14.1523 5.45459"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14.1532 5.45453L7.41406 3.40907"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.99594 3.23341L2.24707 5.078"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.8951 8.84564H2.82621C2.50641 8.84564 2.24707 8.58326 2.24707 8.2597V1.02525C2.24707 0.701638 2.50641 0.439314 2.82621 0.439314H19.8951C20.2149 0.439314 20.4743 0.701638 20.4743 1.02525V8.2597C20.4743 8.58326 20.2149 8.84564 19.8951 8.84564Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);

const TvWifiSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
    {...props}
  >
    <path
      d="M23.8975 22.4733L25.5565 25.3043"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M6.10336 22.4733L4.44434 25.3043"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M29.1211 4.69568H0.878906V22.4007H29.1211V4.69568Z"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="15" cy="18.9385" r="0.878906" fill="#AC8D56" />
    <path
      d="M7.45605 10.7432C11.8976 7.33903 18.1017 7.33903 22.5432 10.7432"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M20.4047 13.5335C17.2278 11.0986 12.7717 11.0986 9.59473 13.5335"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12.1172 16.0556C13.8708 14.9399 16.1293 14.9399 17.8829 16.0556"
      stroke="#AC8D56"
      strokeMiterlimit="10"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const HeatSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="30"
    height="30"
    viewBox="0 0 30 30"
    fill="none"
  >
    <path
      d="M11.4844 24.1406C12.7788 24.1406 13.8281 23.0913 13.8281 21.7969C13.8281 20.5025 12.7788 19.4531 11.4844 19.4531C10.19 19.4531 9.14062 20.5025 9.14062 21.7969C9.14062 23.0913 10.19 24.1406 11.4844 24.1406Z"
      stroke="#AC8D56"
      stroke-miterlimit="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M16.836 17.2726C16.4398 16.8083 16.1719 16.249 16.1719 15.6385V5.85938C16.1719 3.27041 14.0732 1.17188 11.4844 1.17188C8.89559 1.17188 6.79688 3.27041 6.79688 5.85938V15.6385C6.79688 16.249 6.52893 16.8082 6.13271 17.2726C5.09086 18.4934 4.45312 20.0654 4.45312 21.7969C4.45312 25.6801 7.60113 28.8281 11.4844 28.8281C15.3676 28.8281 18.5156 25.6801 18.5156 21.7969C18.5156 20.0654 17.8779 18.4934 16.836 17.2726Z"
      stroke="#AC8D56"
      stroke-miterlimit="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M11.4844 5.85938V19.4531"
      stroke="#AC8D56"
      stroke-miterlimit="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M20.8594 1.17188H25.5469"
      stroke="#AC8D56"
      stroke-miterlimit="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M20.8594 5.85938H23.2031"
      stroke="#AC8D56"
      stroke-miterlimit="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M20.8594 10.5469H25.5469"
      stroke="#AC8D56"
      stroke-miterlimit="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M20.8594 15.2344H23.2031"
      stroke="#AC8D56"
      stroke-miterlimit="10"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const DefaultSvg: React.FC<IconProps> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="33"
    height="30"
    viewBox="0 0 33 30"
    fill="none"
    {...props}
  >
    <g clipPath="url(#clip0_16175_47654)">
      <path
        d="M7.80927 16.9023H0.644531V28.6335H7.80927V16.9023Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M23.9388 20.6923L28.5175 16.2391C29.417 15.3644 30.8511 15.3892 31.7203 16.2958C32.5872 17.1994 32.566 18.6435 31.6639 19.5212L24.7625 26.2328C24.0385 26.9368 23.0715 27.3302 22.0652 27.3302H7.80957"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.529 22.768H22.0012C23.0873 22.768 23.9676 21.868 23.9421 20.7659C23.9174 19.6983 23.0231 18.8576 21.9617 18.8576H15.5296C14.786 18.8576 14.0638 18.6334 13.4321 18.2378C11.6574 17.1281 9.31455 17.3768 7.80957 18.9234"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20.8475 13.1338C23.2485 10.7159 23.2485 6.79577 20.8475 4.37788C18.4466 1.95999 14.5539 1.95999 12.153 4.37788C9.75201 6.79577 9.75201 10.7159 12.153 13.1338C14.5539 15.5517 18.4466 15.5517 20.8475 13.1338Z"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.7334 9.45262L15.1167 10.8457L19.2666 6.6665"
        stroke="#AC8D56"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_16175_47654">
        <rect width="33" height="30" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const amenityIconByCode: Record<AmenityCode, React.ComponentType<IconProps>> = {
  STAY_ACC_SITE_AMENITIES_AC: AirConditioningSvg,
  STAY_ACC_SITE_AMENITIES_ELECTRICITY: CableSvg,
  STAY_ACC_SITE_AMENITIES_HEAT: HeatSvg,
  STAY_ACC_SITE_AMENITIES_MINI_FRIDGE: MiniFridgeSvg,
  STAY_ACC_SITE_AMENITIES_PVT_BATHROOM: PrivateShowerSvg,
  STAY_ACC_SITE_AMENITIES_PVT_SHOWER: PrivateShowerSvg,
  STAY_ACC_SITE_AMENITIES_REFRIGERATOR: RefrigeratorSvg,
  STAY_ACC_SITE_AMENITIES_WIFI: WifiSvg,
  STAY_ACC_SITE_AMENITIES_KITCHEN: KitchenSvg,
  STAY_ACC_SITE_AMENITIES_TV_CABLE: TvWifiSvg,
  STAY_ACC_SITE_AMENITIES_LINENS_PROVIDED: LinensSvg,
  STAY_ACC_SITE_AMENITIES_TRACKSIDE: TrackSideSvg,
  STAY_ACC_SITE_AMENITIES_OVEN: OvenSvg,
  STAY_ACC_SITE_AMENITIES_STOVE: StoveSvg,
  STAY_ACC_SITE_AMENITIES_MICROWAVE: MicrowaveSvg,
  STAY_ACC_SITE_AMENITIES_4_PEOPLE: FourPeopleSvg,
  STAY_ACC_SITE_AMENITIES_6_BUNDLES: TwoBedroomsSvg,
  STAY_ACC_SITE_AMENITIES_KING_SIZE_BED: KingSizeBedSvg,
  STAY_ACC_SITE_AMENITIES_CEILING_FAN: CeilingFanSvg,
  STAY_ACC_SITE_AMENITIES_CEILING_CABLE: CableSvg,
};

export const AmenityIcon: React.FC<AmenityIconProps> = ({ code, ...props }) => {
  const Icon = code ? amenityIconByCode[code as AmenityCode] : null;
  if (Icon) return <Icon {...props} />;
  return <DefaultSvg {...props} />;
};
