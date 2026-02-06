import React from "react";

type IconProps = React.SVGProps<SVGSVGElement>;

export default function UserAvatarSmallIcon(props: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="15"
      height="17"
      viewBox="0 0 15 17"
      fill="none"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path
        d="M3.33333 3.95833C3.33333 1.77583 5.10917 0 7.29167 0C9.47417 0 11.25 1.77583 11.25 3.95833C11.25 6.14083 9.47417 7.91667 7.29167 7.91667C5.10917 7.91667 3.33333 6.14083 3.33333 3.95833ZM9.79167 9.16667H4.79167C2.15 9.16667 0 11.3167 0 13.9583C0 15.2225 1.0275 16.25 2.29167 16.25H12.2917C13.5558 16.25 14.5833 15.2225 14.5833 13.9583C14.5833 11.3167 12.4333 9.16667 9.79167 9.16667Z"
        fill="currentColor"
      />
    </svg>
  );
}
