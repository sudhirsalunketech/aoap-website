"use client";
import BackButton from "@/components/common/BackButton";
import MainNavbarV2 from "@/components/common/MainNavbarV2/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import styles from "@/styles/scss/cabindetails.module.scss";
import { use } from "react";
import AboutCabin from "../aboutThisCabins/page";
import AmenitiesSection from "../AmenitiesSection";
import CabinGallery from "../CabinGallery";
import CabinMeta from "../CabinMeta";
import GuestFavouriteCard from "../GuestFavouriteCard";
import CabinSections from "../LinkComponent";
import MapComponent from "../MapComponent";
import ReviewsComponent from "../ReviewsComponent";
import StickyCTA from "../StickyCTA";

type CabinDetailsPageProps = {
  params: Promise<{ id: string }>;
};

const CabinDetailsPage = ({ params }: CabinDetailsPageProps) => {
  const { id } = use(params);

  return (
    <>
      {/* Header - Responsive with mobile drawer */}
      <MainNavbarV2
        stickyShowsNavLinks={false}
        stickyByDefault={true}
        showFiltersButton={true}
        hideCta
        hideAuth
        hideBookingWidget={true}
      />

      {/* Main Content */}
      <main className={`${styles.mainLayoutBackground} p-2 md:p-4`}>
        <section className="mx-2 mx-auto md:max-w-7xl">
          {/* Back Button - Desktop only (mobile back is overlaid on carousel) */}
          <div className="hidden md:block mb-4">
            <BackButton />
          </div>

          <div id="photos" className={styles["cabin-scroll"]}>
            {/* Hero Gallery - Full width on all screens */}
            <CabinGallery
              mobileMetaSlot={<CabinMeta />}
              mobileGuestFavSlot={<GuestFavouriteCard />}
            />
          </div>

          {/* Two-column layout: Main content + Booking Sidebar */}
          <div className="lg:grid lg:grid-cols-[1fr_380px] lg:gap-8">
            {/* Left Column - Main Content */}
            <div className="w-full min-w-0">
              {/* Cabin Meta - Desktop only (mobile shown inside CabinGallery) */}
              <div className="hidden md:block">
                <CabinMeta />
              </div>

              {/* Guest Favourite Card - Desktop only (mobile shown inside CabinGallery white card) */}
              <div className="hidden md:block">
                <GuestFavouriteCard />
              </div>

              {/* Navigation Tabs */}
              <CabinSections />

              {/* Highlights and All Inclusive Section */}
              <div id="highlights" className={styles["cabin-scroll"]}>
                <AmenitiesSection />
              </div>

              {/* About This Cabin Section */}
              <div id="about" className={styles["cabin-scroll"]}>
                <AboutCabin />
              </div>

              {/* Reviews */}
              <div id="reviews" className={styles["cabin-scroll"]}>
                <ReviewsComponent />
              </div>

              {/* Map */}
              <div id="map" className={styles["cabin-scroll"]}>
                <MapComponent />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Sticky CTA for mobile */}
      {/* <StickyCTA /> */}

      {/* Footer */}
      <footer>
        <ScenicFooterBlock />
      </footer>
    </>
  );
};

export default CabinDetailsPage;
