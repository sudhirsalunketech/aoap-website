import { type Media } from "@/components/amenities/mediaCarousel";

/* ---------------- Highlights ---------------- */
export interface HighlightItem {
  title: string;
  description?: string;
}

/* ---------------- Quick Info Panel ---------------- */
export interface ExperienceInfo {
  time: string; // e.g. "4 Hours"
  sessionTimes: string; // e.g. "AM / NOON"
  driversAge: string; // e.g. "21+ or Permit with 21+ Guardian"
  passengersAge: string; // e.g. "12+"
  vehicle: string;
  cost: string;
}

/* ---------------- Included With Stay ---------------- */
export interface IncludedItem {
  title: string;
  description: string;
}

/* ---------------- Additional Opportunities ---------------- */
export interface AdditionalOpportunity {
  title: string;
  description: string;
  image: Media;
}

/* ---------------- Rules ---------------- */
export interface ExperienceRules {
  ageRequirement: string;
  hoursOfOperation: string;
}

/* ---------------- FAQ ---------------- */
export interface FAQItem {
  question: string;
  /** Wrap text in **double asterisks** for bold; use blank lines for new paragraphs (see AccordionFAQ). */
  answer: string;
}

/* ---------------- Breadcrumb ---------------- */
export interface BreadcrumbItem {
  label: string;
  href?: string;
}

/* ---------------- Main Experience Detail ---------------- */
export interface ExperienceDetailData {
  id: string;
  title: string;
  subtitle: string;
  description: string[];
  /** Shown in bold before the first description paragraph (optional). */
  descriptionLeadBold?: string;
  mediaItems: Media[];

  highlights: HighlightItem[];

  info: ExperienceInfo;

  includedWithStay: IncludedItem[];

  additionalOpportunities?: AdditionalOpportunity[];

  rules: ExperienceRules;

  faqItems: FAQItem[];

  breadcrumbs?: BreadcrumbItem[];
}
