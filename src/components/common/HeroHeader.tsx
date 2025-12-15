<<<<<<< HEAD
// "use client";

// import { Syne } from "next/font/google";
// import Image from "next/image";
// import React, { useEffect, useState } from "react";

// import MainNavBar from "@/components/ui/MainNavBar";
// import { useMobile } from "@/hooks/useMobile";

// const syne = Syne({ subsets: ["latin"], weight: ["600"] });

// export default function Page() {
//   const isMobile = useMobile();
//   const [showNavbar, setShowNavbar] = useState(true);

//   useEffect(() => {
//     let lastY = 0;
//     let ticking = false;

//     const handleScroll = () => {
//       if (!ticking) {
//         window.requestAnimationFrame(() => {
//           setShowNavbar(window.scrollY < lastY);
//           lastY = window.scrollY;
//           ticking = false;
//         });
//         ticking = true;
//       }
//     };

//     window.addEventListener("scroll", handleScroll, { passive: true });
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   return (
//     <div className="w-full bg-white relative">
//       {/* ✅ NAVBAR ON HEADER */}
//       <div
//         className={`fixed top-0 left-0 right-0 z-[999] transition-transform duration-300 ${
//           showNavbar ? "translate-y-0" : "-translate-y-full"
//         }`}
//       >
//         <MainNavBar
//           isMobile={isMobile}
//           bookingCTAConfig={{ text: "", bgColor: "" }}
//           onOpenMobileMenu={() => {}}
//         />
//       </div>

//       {/* ✅ HERO SECTION */}
//       <section className="relative w-full h-[70vh] min-h-[500px] md:h-[60vh] mb-[180px] pt-[90px]">
//         {/* ================= BACKGROUND IMAGE ================= */}
//         <div
//           className="absolute inset-0 bg-[url('/Images/contactus-page-images/contact-bg.png')] bg-cover bg-center bg-no-repeat brightness-[1.15]"
//           aria-hidden
//         >
//           <div className="absolute inset-0 bg-black/30" />
//         </div>

//         {/* ================= GREEN LET'S CONNECT BOX ================= */}
//         <div className="absolute left-1/2 -translate-x-1/2 bottom-[-110px] w-[92%] max-w-[900px] z-10">
//           <Image
//             src="/Images/contactus-page-images/top-grunge-border.png"
//             alt="top border"
//             width={1600}
//             height={40}
//             className="w-full h-[40px] object-cover block"
//           />

//           <div className="bg-[#2E4A38] w-full text-center py-10 px-6 relative">
//             <div className="relative w-fit mx-auto mb-3">
//               <Image
//                 src="/Images/contactus-page-images/Vector-bg.png"
//                 alt="Brush"
//                 width={660}
//                 height={120}
//                 className="w-[330px] object-contain"
//               />

//               <span
//                 className={`${syne.className} absolute inset-0 flex items-center justify-start pl-8 text-white text-[30px] md:text-[36px] leading-[40px]`}
//               >
//                 Let’s Connect
//               </span>
//             </div>

//             <h2 className="text-white text-[22px] md:text-[26px] font-semibold mt-2 mb-4">
//               We’d Love to Hear From You
//             </h2>

//             <p className="text-white/85 text-[14px] md:text-[15px] leading-[1.7] max-w-[780px] mx-auto">
//               Whether you are planning a visit, booking an event, or just need a
//               quick answer, we are here for you. Reach out any time! Schedule a
//               call to explore availability and to see if this adventure would be
//               appropriate for you and your team!
//             </p>
//           </div>

//           <Image
//             src="/Images/contactus-page-images/grunge-border-bottom.png"
//             alt="bottom border"
//             width={1600}
//             height={45}
//             className="w-full h-[45px] object-cover block"
//           />
//         </div>
//       </section>
//     </div>
//   );
// }


=======
>>>>>>> origin/feat/aoap-webportal-1.1
"use client";

import Image from "next/image";
import { Syne } from "next/font/google";
<<<<<<< HEAD
import React, { useEffect, useState } from "react";

=======
import React from "react";
>>>>>>> origin/feat/aoap-webportal-1.1
import MainNavBar from "@/components/ui/MainNavBar";
import { useMobile } from "@/hooks/useMobile";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600"],
});

<<<<<<< HEAD
export default function Page() {
  const isMobile = useMobile();
  const [showNavbar, setShowNavbar] = useState(true);

  useEffect(() => {
    let lastY = 0;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setShowNavbar(window.scrollY < lastY);
          lastY = window.scrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="relative w-full bg-white">
      <div
        className={`fixed left-0 right-0 top-0 z-[999] transition-transform duration-300 ${
          showNavbar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
=======
type HeroHeaderProps = {
  bgImage: string;
  vectorText: string;
  heading: string;
  description: string;
};

export default function HeroHeader({
  bgImage,
  vectorText,
  heading,
  description,
}: HeroHeaderProps) {
  const isMobile = useMobile();

  return (
    <div className="relative w-full bg-white">
      {/* NAVBAR */}
      <div className="fixed left-0 right-0 top-0 z-[999]">
>>>>>>> origin/feat/aoap-webportal-1.1
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{ text: "", bgColor: "" }}
          onOpenMobileMenu={() => {}}
        />
      </div>

<<<<<<< HEAD
      <section className="relative mb-[180px] h-[70vh] min-h-[500px] w-full pt-[90px] md:h-[60vh]">
        <div
          className="absolute inset-0 bg-[url('/Images/contactus-page-images/contact-bg.png')] bg-cover bg-center bg-no-repeat brightness-[1.15]"
          aria-hidden
=======
      {/* HERO */}
      <section className="relative mb-[220px] md:mb-[180px] h-[65vh] min-h-[480px] w-full pt-[90px] md:h-[90vh]">
        {/* ✅ Dynamic Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${bgImage})` }}
>>>>>>> origin/feat/aoap-webportal-1.1
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>

<<<<<<< HEAD
        <div className="absolute bottom-[-110px] left-1/2 z-10 w-[92%] max-w-[900px] -translate-x-1/2">
          <Image
            src="/Images/contactus-page-images/top-grunge-border.png"
=======
        {/* CONTENT */}
        <div className="absolute bottom-[-150px] sm:bottom-[-110px] md:bottom-[-130px] left-1/2 z-10 w-[92%] max-w-[900px] -translate-x-1/2">
          <Image
            src="/images/hero-header-images/top-grunge-border.png"
>>>>>>> origin/feat/aoap-webportal-1.1
            alt="top border"
            width={1600}
            height={40}
            className="block h-[40px] w-full object-cover"
          />

          <div className="relative w-full bg-[#2E4A38] px-6 py-10 text-center">
            <div className="relative mx-auto mb-3 w-fit">
              <Image
<<<<<<< HEAD
                src="/Images/contactus-page-images/Vector-bg.png"
                alt="Brush"
                width={660}
                height={120}
                className="w-[330px] object-contain"
              />

              <span
                className={`${syne.className} absolute inset-0 flex items-center justify-start pl-8 text-[30px] leading-[40px] text-white md:text-[36px]`}
              >
                Let’s Connect
              </span>
            </div>

            <h2 className="mb-4 mt-2 text-[22px] font-semibold text-white md:text-[26px]">
              We’d Love to Hear From You
            </h2>

            <p className="mx-auto max-w-[780px] text-[14px] leading-[1.7] text-white/85 md:text-[15px]">
              Whether you are planning a visit, booking an event, or just need a
              quick answer, we are here for you. Reach out any time! Schedule a
              call to explore availability and to see if this adventure would be
              appropriate for you and your team!
=======
                src="/images/hero-header-images/vector.png"
                alt="Brush"
                width={660}
                height={120}
                className="w-[260px] sm:w-[300px] md:w-[330px] object-contain"
              />

              <span
                className={`${syne.className} absolute inset-0 flex items-center justify-start pl-8 text-[26px] sm:text-[30px] md:text-[36px] leading-[40px] text-white`}
              >
                {vectorText}
              </span>
            </div>

            <h2 className="mb-4 mt-2 text-[20px] sm:text-[22px] md:text-[26px] font-semibold text-white">
              {heading}
            </h2>

            <p className="mx-auto max-w-[780px] text-[13px] sm:text-[14px] md:text-[15px] leading-[1.7] text-white/85">
              {description}
>>>>>>> origin/feat/aoap-webportal-1.1
            </p>
          </div>

          <Image
<<<<<<< HEAD
            src="/Images/contactus-page-images/grunge-border-bottom.png"
=======
            src="/images/hero-header-images/grunge-border-bottom.png"
>>>>>>> origin/feat/aoap-webportal-1.1
            alt="bottom border"
            width={1600}
            height={45}
            className="block h-[45px] w-full object-cover"
          />
        </div>
      </section>
    </div>
  );
}
<<<<<<< HEAD

=======
>>>>>>> origin/feat/aoap-webportal-1.1
