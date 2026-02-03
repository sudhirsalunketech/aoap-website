export default function MobileWave() {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className="absolute inset-0 w-full h-full pointer-events-none"
    >
      <defs>
        <clipPath id="mobileWave" clipPathUnits="objectBoundingBox">
          <path
            d=" M0,0.035
                        C0.25,0.015 0.4,0.015 0.5,0.03
                        C0.6,0.045 0.75,0.045 1,0.035
                        L1,0.965
                        C0.75,0.985 0.6,0.985 0.5,0.97
                        C0.4,0.955 0.25,0.955 0,0.965
                        Z"
          />
        </clipPath>
      </defs>
    </svg>
  );
}
