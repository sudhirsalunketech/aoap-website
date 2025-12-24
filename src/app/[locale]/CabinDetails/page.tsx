"use client";
import BackButton from "@/components/common/BackButton";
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
      <header>
        <Image
          src={headerImage}
          width={1920}
          height={94}
          alt="cab-details-header"
        />
      </header>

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
        <Image
          src={footerImage}
          width={1313}
          height={1920}
          alt="cab-details-footer"
        />
      </footer>
    </>
  );
};

export default CabinDetailsPage;
