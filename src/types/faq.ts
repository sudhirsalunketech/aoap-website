import type { ReactNode } from "react";

export interface FaqListItem {
  heading: string;
  description: string;
}

export interface FaqParagraphWithLink {
  openingText: string;
  linkLabel: string;
  linkUrl: string;
  closingText: string;
}

export interface FaqListAnswer {
  introduction: string;
  listItems: FaqListItem[];
  paragraph: FaqParagraphWithLink;
}

export type FaqAnswer = string | FaqListAnswer;

export interface FAQItem {
  question: string;
  answer: string | ReactNode;
}

export interface FAQCategory {
  id: string;
  title: string;
  items: FAQItem[];
}

export type FaqPageCategory = {
  id: string;
  title: string;
  items: Array<{ question: string; answer: FaqAnswer }>;
};
