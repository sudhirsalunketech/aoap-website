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

  return (
    <nav className={`sticky top-0 z-50 p-4 mt-8 ${styles.TextLabel}`}>
      {links.map((link) => (
        <button
          key={link.id}
          onClick={() => scrollToSection(link.id)}
          className={`${styles.navItem} ${activeId === link.id ? styles.active : ""}`}
        >
          {link.name}
        </button>
      ))}
    </nav>
  );
};

export default LinkComponent;
