"use client";

import Footer from "@/components/ui/Footer";
import NewsletterSection from "@/components/ui/NewsletterSection";
import Image from "next/image";

export default function ScenicFooterBlock() {
  return (
    <>
      <div
        className="
          relative w-full overflow-visible
          h-[380px] sm:h-[450px] md:h-[520px]
          mt-[60px] sm:mt-[70px] md:mt-[80px]
          flex items-center justify-center pl-90
        "
      >
        <Image
          src="/images/contactus-page-images/adventure-park-view.png"
          alt="Scenic Background"
          fill
          className="object-cover"
          priority
        />

        <div className="absolute top-0 left-0 w-full pointer-events-none z-10">
          <Image
            src="/images/contactus-page-images/clouds-background.png"
            alt="Cloud overlay"
            width={1600}
            height={200}
            className="w-full h-[100px] sm:h-[140px] md:h-[200px] object-cover"
          />
        </div>

        <div className="absolute top-[24px] sm:top-[36px] md:top-[48px] left-1/2 -translate-x-1/2 z-20">
          <Image
            src="/images/contactus-page-images/adventure-begins-text.png"
            alt="Section Title"
            width={600}
            height={300}
            className="w-[180px] sm:w-[240px] md:w-[380px] object-contain"
          />
        </div>

        <div
          className="
            absolute 
            z-[20]
            top-55
            [&>section]:!bg-none 
            [&>section]:!bg-transparent
          "
        >
          <NewsletterSection />
        </div>
      </div>

      <div className="relative">
        <Image
          src="/images/contactus-page-images/footer-top-border.png"
          alt="Footer border"
          width={1600}
          height={40}
          className="w-full h-[40px] sm:h-[40px] md:h-[100px] absolute bottom-24 lg:bottom-0"
        />
      </div>

      <div className="relative z-[10] bg-[#494745] pt-24 md:pt-32 pl-90">
        <Footer />
      </div>
    </>
  );
}
