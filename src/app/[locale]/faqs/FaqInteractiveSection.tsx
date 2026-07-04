"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import FaqSearch from "@/components/faqs/FaqSearch";
import FaqSidebar from "@/components/faqs/FaqSidebar";

import {
  faqCategories,
  getFaqAnswerSearchText,
} from "@/lib/constants/faq-data";
import type { FAQCategory, FaqPageCategory } from "@/types/faq";

export default function FaqInteractiveSection() {
  const [searchQuery, setSearchQuery] = useState("");

  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const handleNavigate = (id: string) => {
    const section = sectionRefs.current[id];
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const [activeSection, setActiveSection] = useState<string>(
    faqCategories[0].id
  );

  const filteredCategories = useMemo(() => {
    if (!searchQuery.trim()) {
      return faqCategories;
    }

    const searchWords = searchQuery
      .toLowerCase()
      .split(/\s+/)
      .filter((word) => word.length > 0);

    if (searchWords.length === 0) {
      return faqCategories;
    }

    const filtered: FaqPageCategory[] = faqCategories
      .map((category) => {
        const filteredItems = category.items.filter((item) => {
          const questionLower = item.question.toLowerCase();
          const answerLower = getFaqAnswerSearchText(item.answer).toLowerCase();
          const combinedText = `${questionLower} ${answerLower}`;
          return searchWords.every((word) => combinedText.includes(word));
        });

        if (filteredItems.length > 0) {
          return {
            ...category,
            items: filteredItems,
          };
        }
        return null;
      })
      .filter((cat): cat is FaqPageCategory => cat !== null);

    return filtered;
  }, [searchQuery]);

  useEffect(() => {
    if (filteredCategories.length > 0) {
      const isActiveSectionValid = filteredCategories.some(
        (cat) => cat.id === activeSection
      );
      if (!isActiveSectionValid) {
        setActiveSection(filteredCategories[0].id);
      }
    }
  }, [filteredCategories, activeSection]);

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
    <section>
      <div className="max-w-7xl mx-auto px-4 md:px-6 md:mt-16">
        <div className="md:flex md:items-start gap-10 md:mt-10">
          <div className="hidden md:block md:sticky md:top-24 md:self-start">
            <FaqSearch value={searchQuery} onChange={setSearchQuery} />
            <FaqSidebar
              categories={faqCategories as FAQCategory[]}
              onNavigate={handleNavigate}
              activeId={activeSection}
            />
          </div>

          <div className="flex-1 w-full">
            <div className="block sm:hidden">
              <FaqSearch value={searchQuery} onChange={setSearchQuery} />
            </div>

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
    </section>
  );
}
