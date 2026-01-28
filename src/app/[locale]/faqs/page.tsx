"use client";

import FaqHero from "@/components/faqs/FaqHero";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import Image from "next/image";

import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import FaqSearch from "@/components/faqs/FaqSearch";
import FaqSidebar from "@/components/faqs/FaqSidebar";
import { faqCategories } from "@/lib/constants/faq-data";

import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import { useEffect, useRef, useState } from "react";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";

export default function FAQPage() {
  const isMobile = useMobile();

  // Type-safe refs
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const handleNavigate = (id: string) => {
    const section = sectionRefs.current[id];
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // ⭐ NEW — Active section for scroll spy
  const [activeSection, setActiveSection] = useState<string>(
    faqCategories[0].id
  );

  // ⭐ NEW — Scroll spy observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-id");
            if (id) setActiveSection(id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0,
      }
    );

    const sections = Object.values(sectionRefs.current).filter(
      (el): el is HTMLDivElement => el !== null
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* HERO HEADER (RESPONSIVE, SAME AS AOAP) */}
      <HeroHeaderV2
        bgImage="/images/faq/faq-hero-bg.png"
        vectorText="FAQs"
        heading="Everything You Need to Know for an Epic Adventure!"
        description="Got Questions? We’ve Got Answers! Find everything you need to know about your upcoming adventure. From bookings to activities, we’re here to help!"
      />

      {/* FAQ MAIN */}
      <section>
        <div className="max-w-7xl mx-auto px-4 md:px-6 mt-16">
          <div className="md:flex gap-10 mt-10">
            {/* SIDEBAR — DESKTOP ONLY */}
            <div className="hidden md:block">
              <FaqSearch />
              <FaqSidebar
                categories={faqCategories}
                onNavigate={handleNavigate}
                activeId={activeSection}
              />
            </div>

            {/* CONTENT */}
            <div className="flex-1 w-full">
              {/* SEARCH */}
              <div className="block sm:hidden">
                <FaqSearch />
              </div>

              {/* FAQ LIST */}
              <div className="mt-6 space-y-10 pr-0 md:pr-4">
                {faqCategories.map((cat) => (
                  <div
                    key={cat.id}
                    data-id={cat.id}
                    ref={(el) => {
                      sectionRefs.current[cat.id] = el;
                    }}
                  >
                    <h2 className="text-lg sm:text-xl md:text-xl font-semibold md:font-semibold text-black font-[poppins]">
                      {cat.title}
                    </h2>

                    <AccordionFAQ items={cat.items} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-0">
          <ScenicFooterBlock />
        </div>
      </section>
    </>
  );
}
