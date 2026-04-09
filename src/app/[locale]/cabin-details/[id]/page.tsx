"use client";
import AboutCabin from "@/components/cabin-details/AboutCabin";
import BackButton from "@/components/common/BackButton";
import MainNavbarV2 from "@/components/common/MainNavbarV2/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { useRouter } from "@/i18n/navigation";
import {
  fetchCabinDetail,
  type CabinDetailResponse,
} from "@/lib/api/cabinDetails";
import styles from "@/styles/scss/cabindetails.module.scss";
import { useParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import AmenitiesSection from "../AmenitiesSection";
import CabinGallery from "../CabinGallery";
import CabinMeta from "../CabinMeta";
import GuestFavouriteCard from "../GuestFavouriteCard";
import CabinSections from "../LinkComponent";
import MapComponent from "../MapComponent";
import ReviewsComponent from "../ReviewsComponent";
import MobileSidebar from "@/components/MobileSidebar";
import { useMobile } from "@/hooks/useMobile";
// import StickyCTA from "../StickyCTA";

const CabinDetailsPage = () => {
  const router = useRouter();
  const params = useParams<{ id?: string | string[] }>();
  const id = Array.isArray(params?.id) ? params?.id?.[0] : params?.id;
  const numericId = useMemo(() => Number(id), [id]);
  const isValidCabinId = Number.isFinite(numericId) && numericId > 0;
  const [detail, setDetail] = useState<CabinDetailResponse | null>(null);
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Prevent body scroll when sidebar is open
  useEffect(() => {
    if (typeof document === "undefined") return;

    if (isMobileMenuOpen && isMobile) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      if (typeof document !== "undefined") {
        document.body.style.overflow = "unset";
      }
    };
  }, [isMobileMenuOpen, isMobile]);

  useEffect(() => {
    if (!isValidCabinId) {
      router.replace("/");
    }
  }, [isValidCabinId, router]);

  useEffect(() => {
    let cancelled = false;
    const run = async () => {
      try {
        if (!isValidCabinId) return;
        const data = await fetchCabinDetail(numericId);
        if (cancelled) return;
        setDetail(data);
      } catch {
        if (cancelled) return;
        setDetail(null);
        router.replace("/");
      } finally {
        // no-op
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [isValidCabinId, numericId, router]);

  if (!isValidCabinId) return null;
  if (!detail) return null;

  const title =
    detail?.catalog?.productTitle || detail?.catalog?.productName || undefined;
  const imageUrls = detail?.catalog?.productImages ?? undefined;
  const overview = detail?.catalog?.productOverview ?? undefined;
  const description = detail?.catalog?.productDescription ?? undefined;
  const amenities = detail?.amenities ?? undefined;
  const bedrooms = detail?.catalog?.attributes?.no_of_bedrooms ?? undefined;
  const bathrooms = detail?.catalog?.attributes?.no_of_bathrooms ?? undefined;
  const beds = detail?.catalog?.attributes?.no_of_beds ?? undefined;
  const guests =
    (detail?.catalog?.attributes?.people as number | null | undefined) ??
    (detail?.catalog?.attributes?.maxGuests as number | null | undefined) ??
    (beds != null ? Number(beds) * 2 : undefined);

  return (
    <>
      {/* Header - Responsive with mobile drawer */}
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      <MainNavbarV2
        stickyShowsNavLinks={false}
        stickyByDefault={true}
        showFiltersButton={true}
        hideCta
        hideAuth
        hideBookingWidget={true}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      {/* Main Content — same max width + horizontal padding as MainNavbarV2 */}
      <main className={styles.mainLayoutBackground}>
        <div className="w-full md:px-32 2xl:max-w-9xl mx-auto md:pt-4">
          <section className="w-full">
            {/* Back Button - Desktop only (mobile back is overlaid on carousel) */}
            <div className="hidden md:block mb-4">
              <BackButton />
            </div>

            <div id="photos" className={styles["cabin-scroll"]}>
              {/* Hero Gallery - Full width on all screens */}
              <CabinGallery
                title={title}
                imageUrls={Array.isArray(imageUrls) ? imageUrls : undefined}
                mobileMetaSlot={
                  <CabinMeta
                    subtitle={title}
                    guests={guests ?? undefined}
                    bedrooms={bedrooms != null ? Number(bedrooms) : undefined}
                    bathrooms={
                      bathrooms != null ? Number(bathrooms) : undefined
                    }
                  />
                }
                mobileGuestFavSlot={<GuestFavouriteCard />}
              />
            </div>

            {/* Two-column layout: Main content + Booking Sidebar */}
            <div className="lg:grid lg:grid-cols-[1fr_380px] lg:gap-8">
              {/* Left Column - Main Content */}
              <div className="w-full min-w-0">
                {/* Cabin Meta - Desktop only (mobile shown inside CabinGallery) */}
                <div className="hidden md:block">
                  <CabinMeta
                    subtitle={title}
                    guests={guests ?? undefined}
                    bedrooms={bedrooms != null ? Number(bedrooms) : undefined}
                    bathrooms={
                      bathrooms != null ? Number(bathrooms) : undefined
                    }
                  />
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
                  <AboutCabin
                    overview={overview ?? undefined}
                    description={description ?? undefined}
                    imageUrls={Array.isArray(imageUrls) ? imageUrls : undefined}
                    amenities={amenities}
                  />
                </div>

                {/* Reviews */}
                <div id="reviews" className={styles["cabin-scroll"]}>
                  <ReviewsComponent />
                </div>

                {/* Map */}
                <div id="map" className={styles["cabin-scroll"]}>
                  <MapComponent
                    imageUrls={Array.isArray(imageUrls) ? imageUrls : undefined}
                    title={title}
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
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
