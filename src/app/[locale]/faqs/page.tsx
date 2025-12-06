"use client";

import FaqHero from "@/components/faqs/FaqHero";
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";
import Image from "next/image";

import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import { faqCategories } from "@/components/faqs/faq-data";
import FaqSearch from "@/components/faqs/FaqSearch";
import FaqSidebar from "@/components/faqs/FaqSidebar";

import Footer from "@/components/ui/Footer";
import { useEffect, useRef, useState } from "react";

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
        <FaqHero
          h1="FAQs"
          h2="Everything You Need to Know for an Epic Adventure!"
          paragraph="Got Questions? We’ve Got Answers! Find everything you need to know about your upcoming adventure. From bookings to activities, we’re here to help! Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
          bgImage="/images/faq/faqs-bg.png"
          topEdgeImage="/images/faq/top-edge.png"
          bottomEdgeImage="/images/faq/bottom-edge.png"
        />
      </section>

      {/* FAQ MAIN SECTION */}
      <section>
        <div className="max-w-7xl mx-auto px-6 mt-20">
          <div className="md:flex gap-10 mt-10">
            {/* LEFT SIDEBAR */}
            <FaqSidebar
              categories={faqCategories}
              onNavigate={handleNavigate}
              activeId={activeSection} // ⭐ NEW
            />

            {/* RIGHT CONTENT */}
            <div className="flex-1">
              <FaqSearch />

              <div className="flex-1 space-y-12 pr-4 scrollbar-hide">
                {faqCategories.map((cat) => (
                  <div
                    key={cat.id}
                    data-id={cat.id} // ⭐ NEW
                    ref={(el) => {
                      sectionRefs.current[cat.id] = el;
                    }}
                  >
                    <h2 className="text-xl font-bold mb-4">{cat.title}</h2>
                    <AccordionFAQ items={cat.items} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-40">
          <Footer />
        </div>
      </section>
    </>
  );
}
