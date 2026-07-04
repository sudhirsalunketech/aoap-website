"use client";

import Image from "next/image";
import Link from "next/link";
import React, { type ReactNode } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import type { FaqListAnswer } from "@/types/faq";

const answerTextClass =
  "font-[poppins] text-base font-normal leading-[1.6] text-black";

function isFaqListAnswer(answer: unknown): answer is FaqListAnswer {
  return (
    typeof answer === "object" &&
    answer !== null &&
    "listItems" in answer &&
    "introduction" in answer
  );
}

function FaqListAnswerContent({ answer }: { answer: FaqListAnswer }) {
  const { paragraph } = answer;

  return (
    <div className="flex flex-col gap-3">
      <p className={answerTextClass}>{answer.introduction}</p>

      <ul className={`${answerTextClass} my-2 list-disc space-y-1 pl-5`}>
        {answer.listItems.map((item) => (
          <li key={item.heading}>
            <strong>{item.heading}</strong> – {item.description}
          </li>
        ))}
      </ul>

      <p className={answerTextClass}>
        {paragraph.openingText}
        <Link
          href={paragraph.linkUrl}
          className="font-bold text-black underline hover:opacity-80"
        >
          {paragraph.linkLabel}
        </Link>
        {paragraph.closingText}
      </p>
    </div>
  );
}

/**
 * Splits text by **bold** markers and returns React elements.
 */
function formatBoldInText(text: string): ReactNode {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <span key={i} className="font-bold">
          {part.slice(2, -2)}
        </span>
      );
    }
    return part;
  });
}

/**
 * Handles the logic for splitting strings into multiple <p> tags.
 */
export function FaqAnswerBody({
  answer,
}: {
  answer: string | FaqListAnswer | ReactNode;
}) {
  if (isFaqListAnswer(answer)) {
    return <FaqListAnswerContent answer={answer} />;
  }

  if (typeof answer !== "string") {
    return <>{answer}</>;
  }

  // Split by double newlines or single newlines to ensure paragraphs break[cite: 1]
  const paragraphs = answer
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) return null;

  return (
    <div className="flex flex-col gap-3">
      {paragraphs.map((para, i) => (
        <p
          key={i}
          className="leading-relaxed text-sm text-black font-[poppins]"
        >
          {formatBoldInText(para)}
        </p>
      ))}
    </div>
  );
}

interface AccordionFAQProps {
  items: Array<{
    question: string;
    answer: string | FaqListAnswer | React.ReactNode;
  }>;
  showHelpIcon?: boolean;
  value?: string;
  onValueChange?: (value: string) => void;
}

export default function AccordionFAQ({
  items,
  showHelpIcon = true,
  value,
  onValueChange,
}: AccordionFAQProps) {
  return (
    <Accordion
      type="single"
      collapsible
      value={value}
      onValueChange={onValueChange}
      className="space-y-4 mt-2"
    >
      {items.map((item, index) => (
        <AccordionItem
          key={index}
          value={`item-${index}`}
          className="border-none rounded-xl bg-[#FFF6EF] px-5"
        >
          <AccordionTrigger className="group flex w-full items-center justify-between py-3 text-base font-medium hover:no-underline">
            <div className="flex min-w-0 flex-1 items-center gap-2 md:gap-4">
              {showHelpIcon && (
                <Image src="/icons/help.svg" alt="" width={26} height={26} />
              )}
              <span className="text-left text-sm font-semibold text-black md:text-base font-[poppins]">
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

          <AccordionContent className="pb-4">
            {/* The Body component now handles the paragraph logic internally[cite: 1] */}
            <FaqAnswerBody answer={item.answer} />
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
