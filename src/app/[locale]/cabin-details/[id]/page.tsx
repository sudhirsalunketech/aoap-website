"use client";
import BackButton from "@/components/common/BackButton";
import HeaderBookingSection from "@/components/common/HeaderBookingSection";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import styles from "@/styles/scss/cabindetails.module.scss";
import AboutCabin from "../aboutThisCabins/page";
import AmenitiesSection from "../AmenitiesSection";
import CabinGallery from "../CabinGallery";
import CabinMeta from "../CabinMeta";
import GuestFavouriteCard from "../GuestFavouriteCard";
import CabinSections from "../LinkComponent";
import MapComponent from "../MapComponent";
import ReviewsComponent from "../ReviewsComponent";
import StickyCTA from "../StickyCTA";
import { use } from "react";

type CabinDetailsPageProps = {
  params: Promise<{ id: string }>;
};

const CabinDetailsPage = ({ params }: CabinDetailsPageProps) => {
  const { id } = use(params);

  return (
    <>
      {/* Header - Responsive with mobile drawer */}
      <HeaderBookingSection />

      {/* Main Content */}
      <main className={`${styles.mainLayoutBackground} p-2 md:p-4`}>
        {/* 
          Responsive layout:
          - Mobile (<768px): Single column, full width
          - Desktop (>=1024px): 2-column grid (Main content 2/3 | Sidebar/Map 1/3)
        */}
        <section className="mx-2 mx-auto md:max-w-7xl">
          {/* Back Button */}
          <div className="mb-2 md:mb-4">
            <BackButton />
          </div>

          {/* Hero Gallery - Full width on all screens */}
          <CabinGallery />

          {/* Cabin Meta - Full width */}
          <CabinMeta />

          {/* Guest Favourite Card - Full width */}
          <GuestFavouriteCard />

          {/* 
            CSS Grid Layout:
            - Mobile: display: block (single column)
            - Desktop (lg+): grid with 2fr 1fr columns
          */}
          <div className="lg:grid lg:grid-cols-[2fr_1fr] lg:gap-8">
            {/* Main Content Column */}
            <div className="w-full">
              {/* Navigation Tabs - Sticky, horizontally scrollable on mobile */}
              <CabinSections />

              {/* Highlights and All Inclusive Section */}
              <AmenitiesSection />

              {/* About This Cabin Section - With clamped text on mobile */}
              <AboutCabin />

              {/* Reviews - Stacked vertically on mobile */}
              <ReviewsComponent />

              {/* Map - Full width on mobile, in sidebar on desktop */}
              <div>
                <MapComponent />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer - Not modified as per requirements */}
      <footer>
        <ScenicFooterBlock />
      </footer>
    </>
  );
};

export default CabinDetailsPage;
