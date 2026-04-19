"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

import FaqSidebar from "@/components/faqs/FaqSidebar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FAQItem } from "@/lib/constants/faq-data";
import { shootingFaqCategories } from "@/lib/constants/shootingFaqData";

const createSectionObserver = (
  onSectionIntersect: (id: string) => void
): IntersectionObserver =>
  new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute("data-id");
        if (id) onSectionIntersect(id);
      });
    },
    {
      root: null,
      rootMargin: "-40% 0px -40% 0px",
      threshold: 0,
    }
  );

// Two-column accordion layout for shooting page
const ShootingAccordionFAQ: React.FC<{ items: FAQItem[] }> = ({ items }) => {
  const leftColumn: FAQItem[] = [];
  const rightColumn: FAQItem[] = [];

  items.forEach((item, index) => {
    if (index % 2 === 0) {
      leftColumn.push(item);
    } else {
      rightColumn.push(item);
    }
  });

  const renderColumn = (columnItems: FAQItem[], columnIndex: number) => (
    <Accordion
      key={columnIndex}
      type="single"
      collapsible
      className="space-y-4 mt-2"
    >
      {columnItems.map((item, index) => (
        <AccordionItem
          key={`col-${columnIndex}-item-${index}`}
          value={`col-${columnIndex}-item-${index}`}
          className="border-none rounded-xl bg-[var(--light-orange-100)] px-5"
        >
          <AccordionTrigger className="group flex w-full items-center justify-between py-3 text-base font-medium hover:no-underline">
            <div className="flex items-center gap-2 md:gap-4">
              <Image src="/icons/help.svg" alt="help" width={26} height={26} />
              <span className="text-lg md:text-base 2xl:text-lg font-semibold">
                {item.question}
              </span>
            </div>

            <div className="relative h-6 w-6 shrink-0 flex items-center justify-center ml-2 md:ml-0">
              <Image
                src="/icons/add-circle.svg"
                alt="plus"
                width={24}
                height={24}
                className="group-data-[state=open]:opacity-0 transition-opacity"
              />
              <Image
                src="/icons/minus-circle.svg"
                alt="minus"
                width={24}
                height={24}
                className="absolute opacity-0 group-data-[state=open]:opacity-100 transition-opacity"
              />
            </div>
          </AccordionTrigger>

          <AccordionContent className="whitespace-pre-line pb-4 text-base md:text-sm 2xl:text-base text-black">
            {item.answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );

  return (
    <div className="mt-2 grid grid-cols-1 md:grid-cols-2 gap-4">
      {renderColumn(leftColumn, 0)}
      {rightColumn.length > 0 && renderColumn(rightColumn, 1)}
    </div>
  );
};

const ShootingFaq: React.FC = () => {
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const handleNavigate = (id: string) => {
    const section = sectionRefs.current[id];
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const [activeSection, setActiveSection] = useState<string>(
    shootingFaqCategories[0]?.id ?? ""
  );

  useEffect(() => {
    const observer = createSectionObserver(setActiveSection);
    const sections = Object.values(sectionRefs.current).filter(
      (el): el is HTMLDivElement => el !== null
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl font-bold text-[var(--brand-black)]">
            Everything You Need to Know Before You Hit the Range.
          </h2>
          <p className="mt-2 text-base text-[var(--brand-black)] max-w-2xl mx-auto">
            From logistics and safety to gear and scheduling, here&apos;s
            exactly what to expect from your 3-Gun experience.
          </p>
        </div>

        <div className="md:flex md:items-start gap-10 md:mt-6">
          {/* Sidebar (desktop) */}
          <div className="hidden md:block md:sticky md:top-24 md:self-start">
            <FaqSidebar
              categories={shootingFaqCategories}
              onNavigate={handleNavigate}
              activeId={activeSection}
            />
          </div>

          {/* Content */}
          <div className="flex-1 w-full">
            {/* FAQ list */}
            <div className="mt-4 md:mt-0 space-y-10 pr-0 md:pr-4">
              {shootingFaqCategories.map((cat) => (
                <div
                  key={cat.id}
                  data-id={cat.id}
                  ref={(el) => {
                    sectionRefs.current[cat.id] = el;
                  }}
                >
                  <h3 className="text-xl font-semibold text-black">
                    {cat.title}
                  </h3>
                  <ShootingAccordionFAQ items={cat.items} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShootingFaq;
