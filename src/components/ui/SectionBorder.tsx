import React from "react";

interface SectionBorderProps {
  /**
   * Whether to show the top border
   */
  top?: boolean;
  /**
   * Whether to show the bottom border
   */
  bottom?: boolean;
  /**
   * Whether to repeat the border pattern horizontally (default: true)
   * If false, the border will stretch to fill the width
   */
  repeat?: boolean;
  /**
   * Custom className to add to the wrapper
   */
  className?: string;
  /**
   * Children to render inside the bordered section
   */
  children?: React.ReactNode;
}

/**
 * Component that adds decorative SVG borders at the top and/or bottom of a section
 */
export default function SectionBorder({
  top = false,
  bottom = false,
  repeat = true,
  className = "",
  children,
}: SectionBorderProps) {
  // Determine which CSS class to use based on props
  let borderClass = "";

  if (top && bottom) {
    borderClass = repeat ? "section-border-both" : "section-border-both-single";
  } else if (top) {
    borderClass = repeat ? "section-border-top" : "section-border-top-single";
  } else if (bottom) {
    borderClass = repeat
      ? "section-border-bottom"
      : "section-border-bottom-single";
  }

  // If no borders are specified, just return children without wrapper
  if (!top && !bottom) {
    return <>{children}</>;
  }

  return <div className={`${borderClass} ${className}`}>{children}</div>;
}

/**
 * Standalone border divider components
 */
export function BorderTopDivider({
  repeat = true,
  className = "",
}: Omit<SectionBorderProps, "children" | "top" | "bottom">) {
  const borderClass = repeat
    ? "section-border-top"
    : "section-border-top-single";

  return (
    <div
      className={`${borderClass} ${className}`}
      style={{ paddingBottom: 0, minHeight: "56px" }}
    >
      {/* Empty div to trigger the ::before pseudo-element */}
    </div>
  );
}

export function BorderBottomDivider({
  repeat = true,
  className = "",
}: Omit<SectionBorderProps, "children" | "top" | "bottom">) {
  const borderClass = repeat
    ? "section-border-bottom"
    : "section-border-bottom-single";

  return (
    <div
      className={`${borderClass} ${className}`}
      style={{ paddingTop: 0, minHeight: "48px" }}
    >
      {/* Empty div to trigger the ::after pseudo-element */}
    </div>
  );
}
