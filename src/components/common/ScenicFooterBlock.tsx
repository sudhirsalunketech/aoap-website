import Image from "next/image";
import dynamic from "next/dynamic";

const Footer = dynamic(() => import("@/components/ui/Footer"));
const NewsletterSection = dynamic(
  () => import("@/components/ui/NewsletterSection")
);

export default function ScenicFooterBlock() {
  return (
    <>
      <div
        className="
          relative w-[100%] md:w-full overflow-visible h-[800px] sm:h-[450px] md:h-[520px] mt-[60px] sm:mt-[70px] md:mt-[80px] flex items-center justify-center"
      >
        <Image
          src="/images/contactus-page-images/adventure-park-view.webp"
          alt="Scenic Background"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />

        <div className="absolute -top-4 md:top-0 left-0 w-full pointer-events-none z-10">
          <Image
            src="/images/contactus-page-images/clouds-background.webp"
            alt="Cloud overlay"
            width={1600}
            height={200}
            sizes="100vw"
            className="w-full h-[100px] sm:h-[140px] md:h-[200px] object-cover"
          />
        </div>

        <div className="absolute top-[-35px] md:top-[48px] left-1/2 -translate-x-1/2 z-20 w-full flex justify-center">
          <Image
            src="/images/contactus-page-images/adventure-begins-text.webp"
            alt="Let The Adventure Begin"
            width={600}
            height={300}
            sizes="(max-width: 640px) 90vw, (max-width: 768px) 240px, 380px"
            priority
            className="w-[90%] sm:w-[240px] md:w-[380px] h-auto object-contain"
          />
        </div>

        <div className="absolute z-[20] top-[200px] sm:top-55  w-full flex justify-center px-4 sm:px-0 [&>section]:!bg-none [&>section]:!bg-transparent">
          <NewsletterSection />
        </div>
      </div>

      <div className="relative">
        <Image
          src="/images/contactus-page-images/footer-top-border.webp"
          alt="Footer border"
          width={1600}
          height={40}
          sizes="100vw"
          className="w-full h-[40px] sm:h-[40px] md:h-[100px] absolute bottom-0 sm:bottom-0"
        />
      </div>

      <div className="relative z-[10] bg-[#494745] pt-24 w-full">
        {/* Use a container with max-width and auto margins for centering */}
        <div className="mx-auto md:pl-18 lg:pl-22">
          <Footer />
        </div>
      </div>
    </>
  );
}
