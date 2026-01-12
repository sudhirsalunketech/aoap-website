type ThrillSeekerIconProps = {
  color?: string;
  className?: string;
};

export default function ThrillSeekerIcon({
  color = "currentColor",
  className = "",
}: ThrillSeekerIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      className={className}
    >
      <g clipPath="url(#clip0_thrill)">
        <path
          d="M12.5936 32C12.4691 32 12.3431 31.9751 12.2227 31.9232C11.8014 31.7415 11.5735 31.2816 11.6841 30.8363L14.8544 18.0752H6.31252C6.00334 18.0752 5.71402 17.9228 5.53921 17.6677C5.3644 17.4127 5.32659 17.0879 5.43815 16.7995L11.7045 0.59931C11.8442 0.238124 12.1916 0 12.5788 0H21.2013C21.5182 0 21.8135 0.159999 21.9866 0.425373C22.1596 0.690747 22.187 1.02556 22.0593 1.31549L18.3487 9.73796H25.6874C26.0303 9.73796 26.3458 9.92515 26.5102 10.2261C26.6746 10.527 26.6616 10.8936 26.4763 11.1821L13.3828 31.569C13.2057 31.8447 12.9046 32 12.5936 32Z"
          fill={color}
        />
      </g>
      <defs>
        <clipPath id="clip0_thrill">
          <rect width="32" height="32" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}
