"use client";
import React, { useEffect, useRef, useState } from "react";

interface SectionNavProps {
  links: { name: string; id: string }[];
  offset?: number;
  className?: string;
  activeClassName?: string;
  itemClassName?: string;
}

const SectionNav = ({
  links,
  offset = 100,
  className = "",
  activeClassName = "",
  itemClassName = "",
}: SectionNavProps) => {
  const [activeId, setActiveId] = useState<string>(String(links[0]?.id || ""));
  const isScrolling = useRef(false);
  const activeIdRef = useRef(activeId);

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    isScrolling.current = true;
    setActiveId(id);

    const bodyTop = document.body.getBoundingClientRect().top;
    const elementTop = element.getBoundingClientRect().top;

    window.scrollTo({
      top: elementTop - bodyTop - offset,
      behavior: "smooth",
    });

    setTimeout(() => {
      isScrolling.current = false;
    }, 1000);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isScrolling.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const newId = entry.target.id;
            if (newId !== activeIdRef.current) {
              setActiveId(newId);
            }
          }
        });
      },
      { rootMargin: `-${offset}px 0px -70% 0px`, threshold: 0 }
    );

    links.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [links, offset]);

  const baseStyles = universalCSSParser(itemClassName);
  const activeStyles = universalCSSParser(activeClassName);

  return (
    <nav className={className}>
      {links.map((link) => {
        const isActive = activeId === link.id;

        return (
          <button
            key={link.id}
            onClick={() => scrollToSection(link.id)}
            style={{
              ...baseStyles,
              ...(isActive ? activeStyles : {}),
              cursor: "pointer",
              border: "none",
              background: "none",
            }}
          >
            {link.name}
          </button>
        );
      })}
    </nav>
  );
};

export default SectionNav;

/**
 * universalCSSParser
 * Converts standard CSS strings into React-safe CSSProperties
 */
export const universalCSSParser = (cssString: string): React.CSSProperties => {
  const styleObj: Record<string, string> = {};
  if (!cssString) return styleObj as React.CSSProperties;

  cssString.split(";").forEach((rule) => {
    const [property, value] = rule.split(":");
    if (!property || !value) return;

    const prop = property.trim().toLowerCase();
    const val = value.trim();

    // Border shorthand
    if (prop === "border") {
      ["Top", "Right", "Bottom", "Left"].forEach((side) => {
        styleObj[`border${side}`] = val;
      });
      return;
    }

    // Padding / Margin shorthand
    if (prop === "padding" || prop === "margin") {
      const sides = val.split(/\s+/);
      const [t, r, b, l] =
        sides.length === 1
          ? [val, val, val, val]
          : sides.length === 2
            ? [sides[0], sides[1], sides[0], sides[1]]
            : sides.length === 3
              ? [sides[0], sides[1], sides[2], sides[1]]
              : [sides[0], sides[1], sides[2], sides[3]];

      styleObj[`${prop}Top`] = t;
      styleObj[`${prop}Right`] = r;
      styleObj[`${prop}Bottom`] = b;
      styleObj[`${prop}Left`] = l;
      return;
    }

    // kebab-case → camelCase
    const camelCaseProp = prop.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

    styleObj[camelCaseProp] = val;
  });

  return styleObj as React.CSSProperties;
};
