import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import FaqInteractiveSection from "./FaqInteractiveSection";

export default function FAQPage() {
  return (
    <>
      <HeroHeaderV2
        bgImage="/images/faq/faq-hero-bg.png"
        vectorText="FAQs"
        heading="Everything You Need to Know for an Epic Adventure!"
        description="Got Questions? We've Got Answers! Find everything you need to know about your upcoming adventure. From bookings to activities, we're here to help!"
      />

      <section>
        <FaqInteractiveSection />
        <div className="relative z-0">
          <ScenicFooterBlock />
        </div>
      </section>
    </>
  );
}
