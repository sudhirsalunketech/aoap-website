"use client";

import FaqHero from "@/components/faqs/FaqHero";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import Image from "next/image";

import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import { faqCategories } from "@/components/faqs/faq-data";
import FaqSearch from "@/components/faqs/FaqSearch";
import FaqSidebar from "@/components/faqs/FaqSidebar";

import { useRef } from "react";

export default function FAQPage() {
  const isMobile = useMobile();

  // Type-safe refs for scrolling
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const handleNavigate = (id: string) => {
    const section = sectionRefs.current[id];
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* NAVBAR FIXED */}
      <div className="fixed top-0 left-0 right-0 z-[999] transition-transform duration-300">
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{ text: "", bgColor: "" }}
          onOpenMobileMenu={() => {}}
          isScrolledPastGearhead={false}
          activeMenu={null}
          onActiveMenuChange={() => {}}
        />
      </div>

      {/* HERO SECTION */}
      <section className="relative">
        <Image
          className="w-screen"
          src="/images/faq/faq-hero-bg.png"
          width={1920}
          height={600}
          alt="FAQ Hero Background"
        />

        <FaqHero />
      </section>

      {/* FAQ MAIN SECTION (SEARCH + SIDEBAR + ACCORDIONS) */}
      <section className="max-w-7xl mx-auto px-6 mt-20">
        <div className="flex gap-10 mt-10">
          {/* LEFT SIDEBAR */}
          <FaqSidebar categories={faqCategories} onNavigate={handleNavigate} />

          {/* RIGHT CONTENT (SEARCH + ACCORDIONS) */}
          <div className="flex-1">
            <FaqSearch/>

            {/* RIGHT SIDE – SCROLL ENABLED BUT SCROLLBAR HIDDEN */}
            <div
              className="
                flex-1 space-y-12 h-[80vh] overflow-y-scroll pr-4 
                scrollbar-hide
              "
            >
              {faqCategories.map((cat) => (
                <div
                  key={cat.id}
                  ref={(el) => {
                    sectionRefs.current[cat.id] = el;
                  }}
                >
                  <h2 className="text-xl font-bold mb-4">{cat.title}</h2>

                  {/* Only your accordion, unchanged */}
                  <AccordionFAQ items={cat.items} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
