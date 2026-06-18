import { cn } from "@/lib/utils";
import { IconProps } from "@/types/common";

export function CartEditIcon({ className, size = 16, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      className={cn("shrink-0", className)}
      {...props}
    >
      <mask
        id="mask0_795_49053"
        style={{ maskType: "alpha" }}
        maskUnits="userSpaceOnUse"
        x="0"
        y="0"
        width="14"
        height="14"
      >
        <rect width="14" height="14" fill="currentColor" />
      </mask>
      <g mask="url(#mask0_795_49053)">
        <path
          d="M1.16699 13.9998V12.2498H12.8337V13.9998H1.16699ZM3.50033 9.57439H4.22162L9.06328 4.74162L8.69651 4.36931L8.3331 4.01143L3.50033 8.8531V9.57439ZM2.62533 10.4494V8.48064L9.16435 1.95066C9.24883 1.86617 9.34474 1.80225 9.45208 1.75889C9.55931 1.71553 9.67092 1.69385 9.78691 1.69385C9.90299 1.69385 10.0154 1.71553 10.1241 1.75889C10.2328 1.80225 10.3324 1.86919 10.4229 1.9597L11.1241 2.66977C11.2146 2.75425 11.28 2.85104 11.3203 2.96012C11.3607 3.0691 11.3809 3.18179 11.3809 3.29816C11.3809 3.40724 11.3604 3.5157 11.3195 3.62351C11.2785 3.73143 11.2134 3.83006 11.1241 3.91941L4.59408 10.4494H2.62533ZM9.06328 4.74162L8.69651 4.36931L8.3331 4.01143L9.06328 4.74162Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}
