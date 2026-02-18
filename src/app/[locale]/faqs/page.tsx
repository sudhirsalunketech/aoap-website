"use client";

import { useMobile } from "@/hooks/useMobile";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import FaqSearch from "@/components/faqs/FaqSearch";
import FaqSidebar from "@/components/faqs/FaqSidebar";
import { faqCategories } from "@/lib/constants/faq-data";

import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import { useEffect, useRef, useState, useMemo } from "react";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { FAQCategory } from "@/lib/constants/faq-data";
import Image from "next/image";

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("");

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

  // Search functionality - filters FAQs based on search query
  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) {
      return faqCategories;
    }

    // Split search query into words and filter out empty strings
    const searchWords = searchQuery
      .toLowerCase()
      .split(/\s+/)
      .filter((word) => word.length > 0);

    if (searchWords.length === 0) {
      return faqCategories;
    }

    // Filter categories and their items
    const filtered: FAQCategory[] = faqCategories
      .map((category) => {
        // Filter items within this category
        const filteredItems = category.items.filter((item) => {
          const questionLower = item.question.toLowerCase();
          const answerLower =
            typeof item.answer === "string" ? item.answer.toLowerCase() : "";
          const combinedText = `${questionLower} ${answerLower}`;

          // Check if all search words appear in either question or answer
          return searchWords.every((word) => combinedText.includes(word));
        });

        // Only include category if it has matching items
        if (filteredItems.length > 0) {
          return {
            ...category,
            items: filteredItems,
          };
        }
        return null;
      })
      .filter((cat): cat is FAQCategory => cat !== null);

    return filtered;
  }, [searchQuery]);

  // Update active section when filtered categories change
  useEffect(() => {
    if (filteredCategories.length > 0) {
      // Check if current active section is still in filtered results
      const isActiveSectionValid = filteredCategories.some(
        (cat) => cat.id === activeSection
      );

      // If not valid, set to first category
      if (!isActiveSectionValid) {
        setActiveSection(filteredCategories[0].id);
      }
    }
  }, [filteredCategories, activeSection]);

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
  }, [filteredCategories]);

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
        <div className="max-w-7xl mx-auto px-4 md:px-6 md:mt-16">
          <div className="md:flex md:items-start gap-10 md:mt-10">
            {/* SIDEBAR — DESKTOP ONLY */}
            <div className="hidden md:block md:sticky md:top-24 md:self-start">
              <FaqSearch value={searchQuery} onChange={setSearchQuery} />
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
                <FaqSearch value={searchQuery} onChange={setSearchQuery} />
              </div>

              {/* FAQ LIST */}
              <div className="mt-6 md:mt-0 space-y-10 pr-0 md:pr-4">
                {filteredCategories.length === 0 ? (
                  <div className="flex flex-col justify-center items-center py-12">
                    <div className="relative w-full h-auto mb-4 flex justify-center">
                      <Image
                        src="/images/faq/no-result-found.svg"
                        alt="No results found"
                        width={400}
                        height={300}
                        className="w-[155px] h-auto"
                      />
                    </div>
                    <div className="w-full max-w-[400px] text-center">
                      <p className="text-gray-600 text-lg">
                        No FAQs found matching{" "}
                        <span className="font-bold">
                          &quot;{searchQuery}&quot;
                        </span>
                      </p>
                      <p className="text-gray-500 text-sm mt-2">
                        Try searching with different keywords
                      </p>
                    </div>
                  </div>
                ) : (
                  filteredCategories.map((cat) => (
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
                  ))
                )}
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
