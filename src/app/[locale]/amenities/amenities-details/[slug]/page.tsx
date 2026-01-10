"use client";

import { useParams, notFound } from "next/navigation";
import React, { useState } from "react";
import Image from "next/image";
import { useMobile } from "@/hooks/useMobile";
import { useTranslations } from "next-intl";

import AccountBreadcrumb from "@/components/account/AccountBreadcrumb";
import MediaCarousel from "@/components/amenities/mediaCarousel";
import MainNavBar from "@/components/ui/MainNavBar";
import AccordionFAQ from "@/components/faqs/AccordionFAQ";
import CarButton from "@/components/common/CarButton";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import AnnouncementBar from "@/components/ui/AnnouncementBar";
import { Link } from "@/i18n/navigation";

import { amenitiesFaqItems } from "@/lib/constants/amenities-faq";
import { AMENITY_DATA } from "@/lib/constants/amenities";

export default function Page() {
  const params = useParams();
  const isMobile = useMobile();
  const t = useTranslations("AmenitiesFaqs");

  const [isGalleryOpen, setIsGalleryOpen] = useState(true);
  const [initialMediaIndex] = useState(0);

  const data = Object.values(AMENITY_DATA).find(
    (item) => item.slug === params.slug
  );

  if (!data) return notFound();

  return <>{/* NAVBAR */}</>;
}
