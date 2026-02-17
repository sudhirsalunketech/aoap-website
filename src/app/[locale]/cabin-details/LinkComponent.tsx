"use client";
import styles from "@/styles/scss/cabindetails.module.scss";
import React, { useEffect, useRef, useState } from "react";

const links = [
  { name: "Photos", id: "photos" },
  { name: "Highlights", id: "highlights" },
  { name: "All Inclusive", id: "all-inclusive" },
  { name: "About This Space", id: "about" },
  { name: "Amenities", id: "amenities" },
  { name: "Reviews", id: "reviews" },
  { name: "Map", id: "map" },
];

const LinkComponent = () => {
  const [activeId, setActiveId] = useState("photos");
  const isScrolling = useRef(false);
  const navRef = useRef<HTMLElement>(null);
  const activeButtonRef = useRef<HTMLButtonElement>(null);

  // 1. CLICK TO SCROLL
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      isScrolling.current = true;
      setActiveId(id); // Immediate UI feedback

      const offset = 100; // Adjust based on your header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      // Duration should match your smooth scroll time
      setTimeout(() => {
        isScrolling.current = false;
      }, 1000);
    }
  };

  // 2. OBSERVER LOGIC
  useEffect(() => {
    const observerOptions = {
      // This detects when the section hits the top 20% of the screen
      rootMargin: "-120px 0px -70% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      // If we are currently mid-click-scroll, don't let the observer fight the state
      if (isScrolling.current) return;

      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    }, observerOptions);

    links.forEach((link) => {
      const el = document.getElementById(link.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // 3. SCROLL ACTIVE TAB INTO VIEW ON MOBILE
  useEffect(() => {
    if (activeButtonRef.current && navRef.current) {
      const button = activeButtonRef.current;
      const nav = navRef.current;
      const buttonLeft = button.offsetLeft;
      const buttonWidth = button.offsetWidth;
      const navWidth = nav.offsetWidth;
      const scrollLeft = nav.scrollLeft;

      // Center the active button in the nav
      const targetScroll = buttonLeft - navWidth / 2 + buttonWidth / 2;

      nav.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
    }
  }, [activeId]);

  return (
    <nav
      ref={navRef}
      className={`
        sticky top-[70px] md:top-[94px] z-40 mt-4 md:mt-4
        ${styles.TextLabel}
        overflow-x-auto
        px-2 md:px-4 py-3 md:py-4
        -mx-4 md:mx-0
        border-b border-gray-100 md:border-b md:border-gray-200
      `}
      style={{
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      <style jsx>{`
        nav::-webkit-scrollbar {
          display: none;
        }
        @media (max-width: 767px) {
          nav {
            display: none !important;
          }
        }
      `}</style>
      {links.map((link) => (
        <button
          key={link.id}
          ref={activeId === link.id ? activeButtonRef : null}
          onClick={() => scrollToSection(link.id)}
          className={`
            ${styles.navItem} 
            ${activeId === link.id ? styles.active : ""}
            flex-shrink-0
            text-xs md:text-sm
            px-3 md:px-4
          `}
        >
          {link.name}
        </button>
      ))}
    </nav>
  );
};

export default LinkComponent;
