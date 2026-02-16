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
import type { FAQCategory, FAQItem } from "@/lib/constants/faq-data";
import { offersFaqCategories } from "@/lib/constants/offers-faq-data";

// Two-column accordion layout for offers page
const OffersAccordionFAQ: React.FC<{ items: FAQItem[] }> = ({ items }) => {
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
          className="border-none rounded-xl bg-[#FFF6EF] px-5"
        >
          <AccordionTrigger className="group flex w-full items-center justify-between py-3 text-base font-medium hover:no-underline">
            <div className="flex items-center gap-2 md:gap-4">
              <Image src="/icons/help.svg" alt="" width={26} height={26} />
              <span className="md:text-base text-sm font-semibold font-[poppins]">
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

          <AccordionContent className="pb-4 text-sm text-black">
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

const OffersFaq: React.FC = () => {
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const handleNavigate = (id: string) => {
    const section = sectionRefs.current[id];
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const [activeSection, setActiveSection] = useState<string>(
    offersFaqCategories[0]?.id ?? ""
  );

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
    <section className="pb-4">
      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-[var(--brand-black)]">
            Everything You Need to Know Before You Hit the Water.
          </h2>
          <p className="mt-2 text-xs md:text-sm text-gray-600 max-w-2xl mx-auto">
            We want you to arrive ready for the hunt. Here&apos;s exactly how we
            handle the logistics of your free $1,000 fishing adventure and
            answers to the questions we hear most.
          </p>
        </div>

        <div className="md:flex md:items-start gap-10 md:mt-6">
          {/* Sidebar (desktop) */}
          <div className="hidden md:block md:sticky md:top-24 md:self-start">
            <FaqSidebar
              categories={offersFaqCategories}
              onNavigate={handleNavigate}
              activeId={activeSection}
            />
          </div>

          {/* Content */}
          <div className="flex-1 w-full">
            {/* FAQ list */}
            <div className="mt-4 md:mt-0 space-y-10 pr-0 md:pr-4">
              {offersFaqCategories.map((cat) => (
                <div
                  key={cat.id}
                  data-id={cat.id}
                  ref={(el) => {
                    sectionRefs.current[cat.id] = el;
                  }}
                >
                  <h3 className="text-lg sm:text-xl font-semibold text-black font-[poppins]">
                    {cat.title}
                  </h3>
                  <OffersAccordionFAQ items={cat.items} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OffersFaq;
