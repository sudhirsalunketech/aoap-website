import { cn } from "@/lib/utils";
import { IconProps } from "@/types/common";

export function CartDeleteIcon({ size, className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      className={cn("size-5", className)}
      viewBox="0 0 16 16"
      fill="none"
    >
      <mask
        id="mask0_795_49056"
        style={{ maskType: "alpha" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="16"
        height="16"
      >
        <rect width="16" height="16" fill="currentColor" />
      </mask>
      <g mask="url(#mask0_795_49056)">
        <path
          d="M4.87183 13.6668C4.53939 13.6668 4.25539 13.549 4.01983 13.3136C3.78439 13.078 3.66667 12.794 3.66667 12.4616V4.0001H3V3.0001H6V2.41043H10V3.0001H13V4.0001H12.3333V12.4616C12.3333 12.7984 12.2167 13.0834 11.9833 13.3168C11.75 13.5501 11.4649 13.6668 11.1282 13.6668H4.87183ZM11.3333 4.0001H4.66667V12.4616C4.66667 12.5215 4.68589 12.5707 4.72433 12.6091C4.76278 12.6475 4.81194 12.6668 4.87183 12.6668H11.1282C11.1795 12.6668 11.2265 12.6454 11.2692 12.6026C11.3119 12.5599 11.3333 12.5129 11.3333 12.4616V4.0001ZM6.26933 11.3334H7.26917V5.33343H6.26933V11.3334ZM8.73083 11.3334H9.73067V5.33343H8.73083V11.3334Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
