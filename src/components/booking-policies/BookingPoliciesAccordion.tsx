"use client";

import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import {
  bookingCancellationPoliciesRaw,
  type PolicyBody,
  type PolicyListItem,
  type PolicyNode,
} from "@/lib/constants/booking-cancellation-policies-data";
import type { ReactNode } from "react";

/** Overrides globals `ul { list-style: none; padding: 0 }` so disc bullets render. */
const policyUlClass = "list-outside !list-disc !pl-5 space-y-2";

const gap =
  "space-y-3 text-left [&_ul]:mb-2 [&_ul]:list-outside [&_ul]:!list-disc [&_ul]:!pl-5 [&_ul]:space-y-1";

function PolicyNote({ text }: { text: string }) {
  return (
    <aside
      role="note"
      className="mt-4 rounded-r-lg border-l-[6px] border-[var(--brand-orange-200)] bg-[var(--light-orange-200)] px-4 py-3 text-sm font-normal italic leading-relaxed text-[var(--brand-orange-200)]"
    >
      <strong className="font-semibold">Note: </strong>
      {text}
    </aside>
  );
}

function PolicyUl({ items }: { items: PolicyListItem[] }) {
  return (
    <ul className={policyUlClass}>
      {items.map((li, j) => (
        <li key={j}>
          {li.label ? (
            <>
              <strong>{li.label}</strong>{" "}
            </>
          ) : null}
          {li.text}
        </li>
      ))}
    </ul>
  );
}

function renderPolicyNode(node: PolicyNode, key: number): ReactNode {
  switch (node.type) {
    case "p":
      return (
        <p key={key} className="leading-relaxed">
          {node.text}
        </p>
      );
    case "pItalic":
      return (
        <p key={key} className="italic leading-relaxed text-[var(--gray-333)]">
          {node.text}
        </p>
      );
    case "subheading":
      return (
        <p key={key} className="mt-3 font-semibold text-black first:mt-0">
          {node.text}
        </p>
      );
    case "pWithLead":
      return (
        <p key={key} className="leading-relaxed">
          <strong>{node.lead}</strong> {node.text}
        </p>
      );
    case "ul":
      return <PolicyUl key={key} items={node.items} />;
    case "note":
      return <PolicyNote key={key} text={node.text} />;
    default:
      return null;
  }
}

function renderPolicyBody(body: PolicyBody): ReactNode {
  return (
    <div className={gap}>
      {body.map((node, i) => renderPolicyNode(node, i))}
    </div>
  );
}

const policyAccordionItems = bookingCancellationPoliciesRaw.items.map(
  (item) => ({
    question: item.question,
    answer: renderPolicyBody(item.body),
  })
);

const policyIntro = policyAccordionItems[0]?.answer ?? null;
const policyAccordionItemsRest = policyAccordionItems.slice(1);

/**
 * Rules & Policies: Booking & Cancellation Policies (data from
 * `booking-cancellation-policies-data.ts`).
 */
export default function BookingPoliciesAccordion() {
  return (
    <section
      className="mt-10"
      aria-labelledby="booking-cancellation-policies-heading"
    >
      <p
        id="booking-cancellation-policies-heading"
        className="rounded-xl bg-[var(--light-orange-100)] px-4 py-4 text-center font-poppins text-xl font-bold text-[var(--brand-orange-200)] shadow-sm sm:text-2xl"
      >
        {bookingCancellationPoliciesRaw.title}
      </p>
      <div className="mt-4 flex flex-col gap-5">
        <div className="font-poppins text-sm leading-relaxed text-[var(--gray-333)]">
          {policyIntro}
        </div>
        <AccordionFAQ items={policyAccordionItemsRest} showHelpIcon={false} />
      </div>
    </section>
  );
}
