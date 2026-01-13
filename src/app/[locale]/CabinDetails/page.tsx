"use client";
import BackButton from "@/components/common/BackButton";
import HeaderBookingSection from "@/components/common/HeaderBookingSection";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import MainNavBar from "@/components/ui/MainNavBar";
import styles from "@/styles/scss/cabindetails.module.scss";
import Image from "next/image";
import footerImage from "../../../../public/images/cabin-images/cabin-details-footer.png";
import headerImage from "../../../../public/images/cabin-images/cabin-details-header.png";
import AboutCabin from "./aboutThisCabins/page";
import AmenitiesSection from "./AmenitiesSection";
import CabinGallery from "./CabinGallery";
import CabinMeta from "./CabinMeta";
import GuestFavouriteCard from "./GuestFavouriteCard";
import CabinSections from "./LinkComponent";
import MapComponent from "./MapComponent";
import ReviewsComponent from "./ReviewsComponent";
const CabinDetailsPage = () => {
  return (
    <>
      {/* Header */}
      <HeaderBookingSection isMobile={false} />

      {/* Main Content */}
      <main className={`${styles.mainLayoutBackground} p-4`}>
        <section className="mx-[80px]">
          <BackButton />
          <CabinGallery /> {/*cabin Images */}
          <CabinMeta />{" "}
          {/*cabin meta details like max people rooms and its aminities */}
          <GuestFavouriteCard /> {/* hlights cabins*/}
          <div className="w-2/3 pl-2">
            <CabinSections /> {/* Navigation section */}
            <AmenitiesSection /> {/* hilights and inclusive section */}
            <AboutCabin /> {/* About This cabin Section */}
            <ReviewsComponent />
            <MapComponent />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <ScenicFooterBlock />
      </footer>
    </>
  );
};

export default CabinDetailsPage;
