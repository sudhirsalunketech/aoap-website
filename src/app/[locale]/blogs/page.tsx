import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import { HeroHeaderV2 } from "@/components/common/MainNavbarV2";
import BlogGridClient from "./BlogGridClient";

export default function BlogListingPage() {
  return (
    <section>
      <main className="relative w-full min-h-screen bg-white overflow-hidden">
        <HeroHeaderV2
          bgImage="/images/blog-page-images/blog-hero-bg.png"
          vectorText="Blogs"
          heading="We are inspiring, challenging and uniting adventures."
          description="Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
        />

        <BlogGridClient />

        <ScenicFooterBlock />
      </main>
    </section>
  );
}
