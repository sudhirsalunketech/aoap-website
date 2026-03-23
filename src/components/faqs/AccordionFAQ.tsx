"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import Image from "next/image";
import React from "react";

interface AccordionFAQProps {
  items: Array<{
    question: string;
    answer: string | React.ReactNode;
  }>;
  /** Default true. Set false for Rules & Policies (title + plus only). */
  showHelpIcon?: boolean;
}

export default function AccordionFAQ({
  items,
  showHelpIcon = true,
}: AccordionFAQProps) {
  return (
    <Accordion type="single" collapsible className="space-y-4 mt-2">
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          value={`item-${index}`}
          className="border-none rounded-xl bg-[#FFF6EF] px-5"
        >
          <AccordionTrigger className="group flex w-full items-center justify-between py-3 text-base font-medium hover:no-underline">
            {/* LEFT ICON + TEXT */}
            <div className="flex min-w-0 flex-1 items-center gap-2 md:gap-4">
              {showHelpIcon ? (
                <Image src="/icons/help.svg" alt="" width={26} height={26} />
              ) : null}
              <span className="text-left text-sm font-semibold text-black md:text-base font-[poppins]">
                {item.question}
              </span>
            </div>

            {/* RIGHT — PLUS / MINUS */}
            <div className="relative h-6 w-6 shrink-0 flex items-center justify-center ml-2 md:ml-0">
              {/* PLUS ICON */}
              <Image
                src="/icons/add-circle.svg"
                alt="plus"
                width={24}
                height={24}
                className="group-data-[state=open]:opacity-0 transition-opacity"
              />

              {/* MINUS ICON */}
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
}
