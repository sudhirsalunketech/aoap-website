"use client";
import { isAxiosError } from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import AboutCabin from "@/components/cabin-details/AboutCabin";
import BackButton from "@/components/common/BackButton";
import MainNavbarV2 from "@/components/common/MainNavbarV2/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import MobileSidebar from "@/components/MobileSidebar";
import styles from "@/styles/scss/cabindetails.module.scss";
import AmenitiesSection from "../AmenitiesSection";
import CabinDetailsSkeleton from "../CabinDetailsSkeleton";
import CabinGallery from "../CabinGallery";
import CabinMeta from "../CabinMeta";
import GuestFavouriteCard from "../GuestFavouriteCard";
import CabinSections from "../LinkComponent";
import MapComponent from "../MapComponent";
import ReviewsComponent from "../ReviewsComponent";
// import StickyCTA from "../StickyCTA";

import { useMobile } from "@/hooks/useMobile";
import { useMobileBodyScroll } from "@/hooks/useMobileBodyScroll";
import {
  fetchCabinDetail,
  type CabinDetailResponse,
} from "@/lib/api/cabinDetails";
import { showToast } from "@/lib/toast";
import { cn } from "@/lib/utils";

const CabinDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const [detail, setDetail] = useState<CabinDetailResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const isMobile = useMobile();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  useMobileBodyScroll(isMobileMenuOpen, isMobile);

  const catalog = detail?.catalog;
  const title = catalog?.productName;
  const subtitle = catalog?.productTitle;
  const imageUrls = catalog?.productImages ?? [];
  const attributes = catalog?.attributes ?? {};

  const cabinMeta = (
    <CabinMeta
      subtitle={subtitle}
      guests={attributes?.people ?? 0}
      bedrooms={attributes?.no_of_bedrooms ?? 0}
      bathrooms={attributes?.no_of_bathrooms ?? 0}
    />
  );

  const fetchDetail = async (productId: number) => {
    try {
      const response = await fetchCabinDetail(productId);
      if (response.status) {
        setDetail(response.data);
      } else {
        showToast.error("Error", response.message);
      }
    } catch (error) {
      if (isAxiosError(error)) {
        showToast.error("Error", error.response?.data?.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!id) return;

    const productId = Number(id);
    if (!Number.isFinite(productId) || productId <= 0) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setDetail(null);
    fetchDetail(productId);
  }, [id]);

  return (
    <>
      <MobileSidebar
        isOpen={isMobile && isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />
      <MainNavbarV2
        stickyShowsNavLinks={false}
        stickyByDefault={true}
        hideCta
        hideBookingWidget={true}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      <main className={styles.mainLayoutBackground}>
        <div className="mx-auto w-full md:px-36 md:pt-6 2xl:max-w-9xl">
          <section className="flex w-full flex-col gap-6 md:gap-8">
            {loading ? (
              <CabinDetailsSkeleton />
            ) : (
              <>
                <div className="hidden md:block">
                  <BackButton />
                </div>

                <div className={styles["cabin-scroll"]}>
                  <CabinGallery
                    title={title}
                    imageUrls={imageUrls}
                    attributes={attributes}
                    mobileMetaSlot={cabinMeta}
                    mobileGuestFavSlot={<GuestFavouriteCard />}
                  />
                </div>
                {/* Two-column layout: Main content + Booking Sidebar */}
                <div className="lg:grid lg:grid-cols-3 lg:gap-8 2xl:grid-cols-7">
                  {/* Left Column - Main Content */}
                  <div className="flex w-full min-w-0 flex-col gap-6 md:gap-8 lg:col-span-2 2xl:col-span-4">
                    {/* Cabin Meta - Desktop only (mobile shown inside CabinGallery) */}
                    <div className="hidden md:block">{cabinMeta}</div>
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
                        overview={catalog?.productOverview ?? ""}
                        description={catalog?.productDescription ?? ""}
                        imageUrls={imageUrls}
                        amenities={detail?.amenities}
                      />
                    </div>

                    {/* Reviews Section */}
                    <div id="reviews" className={styles["cabin-scroll"]}>
                      <ReviewsComponent />
                    </div>

                    {/* Map Section */}
                    <div
                      id="map"
                      className={cn(styles["cabin-scroll"], "!mb-8")}
                    >
                      <MapComponent imageUrls={imageUrls} title={title} />
                    </div>
                  </div>
                  <div className="lg:col-span-1 2xl:col-span-3"></div>
                </div>
              </>
            )}
          </section>
        </div>
      </main>

      {/* Sticky CTA for mobile */}
      {/* <StickyCTA /> */}

      <footer>
        <ScenicFooterBlock />
      </footer>
    </>
  );
};

export default CabinDetailsPage;
