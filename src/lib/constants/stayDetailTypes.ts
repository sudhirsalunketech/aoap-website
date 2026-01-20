import { type Media } from "@/components/amenities/mediaCarousel";
import React from "react";

export interface AmenityItem {
  icon: string;
  text: string;
}

export interface HighlightItem {
  title: string;
  description: string;
}

export interface StayDetailInfo {
  checkIn: string;
  checkOut: string;
  cabinSize?: string;
  occupancy: string;
  bedType: string;
}

export interface DiscountInfo {
  percentage: number;
  description: string;
  deadline?: string;
  additionalText?: string;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface StayDetailData {
  id?: string;
  title?: string;
  subtitle?: string;
  description?: string | string[];
  mediaItems?: Media[];
  tabs?: string[];
  info?: StayDetailInfo;
  discount?: DiscountInfo;
  amenities?: AmenityItem[];
  essentials?: AmenityItem[];
  specials?: AmenityItem[];
  mapImage?: string;
  mapAlt?: string;
  faqItems?: Array<{ question: string; answer: string | React.ReactNode }>;
  breadcrumbs?: BreadcrumbItem[];
  highlights?: HighlightItem[];
}
