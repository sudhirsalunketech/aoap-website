"use client";
import AboutCabin from "@/components/cabin-details/AboutCabin";
import BackButton from "@/components/common/BackButton";
import MainNavbarV2 from "@/components/common/MainNavbarV2/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import MobileSidebar from "@/components/MobileSidebar";
import { useMobile } from "@/hooks/useMobile";
import { useMobileBodyScroll } from "@/hooks/useMobileBodyScroll";
import { useRouter } from "@/i18n/navigation";
import {
  fetchCabinDetail,
  type CabinDetailResponse,
} from "@/lib/api/cabinDetails";
import { cn } from "@/lib/utils";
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
  useMobileBodyScroll(isMobileMenuOpen, isMobile);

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
  const attributes = detail?.catalog?.attributes ?? undefined;
  const bedrooms = attributes?.no_of_bedrooms ?? undefined;
  const bathrooms = attributes?.no_of_bathrooms ?? undefined;
  const beds = attributes?.no_of_beds ?? undefined;
  const guests =
    (attributes?.people as number | null | undefined) ??
    (attributes?.maxGuests as number | null | undefined) ??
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
        <div className="mx-auto w-full md:px-36 md:pt-6 2xl:max-w-9xl">
          <section className="flex w-full flex-col gap-6 md:gap-8">
            {/* Back Button - Desktop only (mobile back is overlaid on carousel) */}
            <div className="hidden md:block">
              <BackButton />
            </div>

            <div className={styles["cabin-scroll"]}>
              <CabinGallery
                title={title}
                imageUrls={Array.isArray(imageUrls) ? imageUrls : undefined}
                attributes={attributes ?? undefined}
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
            <div className="lg:grid lg:grid-cols-3 lg:gap-8 2xl:grid-cols-7">
              {/* Left Column - Main Content */}
              <div className="flex w-full min-w-0 flex-col gap-6 md:gap-8 lg:col-span-2 2xl:col-span-4">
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
                <div id="map" className={cn(styles["cabin-scroll"], "!mb-8")}>
                  <MapComponent
                    imageUrls={Array.isArray(imageUrls) ? imageUrls : undefined}
                    title={title}
                  />
                </div>
              </div>
              <div className="lg:col-span-1 2xl:col-span-3"></div>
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
