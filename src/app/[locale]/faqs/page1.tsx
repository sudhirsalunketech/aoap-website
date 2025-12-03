"use client";

import CTAButton from "@/components/ui/CTAButton";
import Footer from "@/components/ui/Footer";
import MainNavBar from "@/components/ui/MainNavBar";
import NewsletterSection from "@/components/ui/NewsletterSection";
import { useMobile } from "@/hooks/useMobile";
import { Syne } from "next/font/google";
import Image from "next/image";
import { useEffect, useState } from "react";

/* ZOD + React Hook Form */
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

const syne = Syne({
  subsets: ["latin"],
  weight: ["600"],
});
/* ================================
   CONTACT CARDS DATA
================================ */

/* ================================
   ZOD VALIDATION
================================ */
const formSchema = z.object({
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  phone: z.string().min(6, "Required"),
  email: z.string().email("Invalid Email"),
  message: z.string().min(10, "Minimum 10 characters"),
  agreeSms: z.boolean().refine((v) => v, "Required"),
  agreeTerms: z.boolean().refine((v) => v, "Required"),
});

/* ==========================================
   PAGE (REQUIRED NAME)
========================================== */
export default function Page() {
  const isMobile = useMobile();
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  /* NAVBAR SCROLL */
  useEffect(() => {
    const handleScroll = () => {
      setShowNavbar(window.scrollY < lastScrollY);
      setLastScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  /* FORM */
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (data) => console.log("FORM DATA:", data);

  return (
    <div
      className="w-full bg-white"
      style={{ fontFamily: "Poppins, sans-serif" }}
    >
      {/* ======================================================
          FIXED NAVBAR (from screenshot)
      ====================================================== */}
      <div
        className={`fixed top-0 left-0 right-0 z-[999] transition-transform duration-300 ${
          showNavbar ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{ text: "", bgColor: "" }}
          onOpenMobileMenu={() => {}}
          isScrolledPastGearhead={false}
          activeMenu={null}
          onActiveMenuChange={() => {}}
        />
      </div>

      {/* ======================================================
          HERO SECTION (as shown in screenshot)
      ====================================================== */}
      <section className="relative w-full h-[70vh] min-h-[500px] md:h-[60vh] mb-[180px]">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat brightness-[1.15]"
          style={{
            backgroundImage:
              "url('/Images/contactuspage-images/contact-bg.jpg')",
          }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>
        {/* Floating Green Box (UPDATED WITH SYNE FONT) */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-110px] w-[92%] max-w-[900px] z-10">
          {/* TOP BORDER */}
          <img
            src="/Images/contactuspage-images/topgrungeborder.png"
            alt="top border"
            className="w-full h-[40px] object-cover block"
          />

          {/* GREEN BOX */}
          <div className="bg-[#2E4A38] w-full text-center py-10 px-6 relative">
            {/* Brush + Heading */}
            <div className="relative w-fit mx-auto mb-3">
              <img
                src="/Images/contactuspage-images/Vector.png"
                alt="Brush"
                className="w-[330px] object-contain"
              />

              {/* HEADING WITH SYNE FONT */}
              <span
                className={`
          absolute inset-0 flex items-center justify-center
          text-white ${syne.className}
          text-[30px] md:text-[36px]
          leading-[45px]
        `}
              >
                Let’s Connect
              </span>
            </div>

            {/* SUBTITLE */}
            <h2 className="text-white text-[22px] md:text-[26px] font-semibold mt-2 mb-4">
              We’d Love to Hear From You
            </h2>

            {/* DESCRIPTION */}
            <p className="text-white/85 text-[14px] md:text-[15px] leading-[1.7] max-w-[780px] mx-auto">
              Whether you're planning a visit, booking an event, or just need a
              quick answer, we're here for you. Reach out any time! Schedule a
              call to explore availability and to see if this adventure would be
              appropriate for you and your team!
            </p>
          </div>

          {/* BOTTOM BORDER */}
          <img
            src="/Images/contactuspage-images/grungeborderbottom.png"
            alt="bottom border"
            className="w-full h-[45px] object-cover block"
          />
        </div>
      </section>
      {/* ====================================================
          YOUR CONTACT CARDS + FORM (UNCHANGED)
      ==================================================== */}

      <div className="w-full flex flex-col lg:flex-row justify-center gap-[50px] mt-[40px]">
        {/* LEFT — CONTACT CARDS */}
        <div className="w-full lg:w-auto flex justify-center">
          <div className="w-full max-w-[700px]">
            <h2 className="text-[20px] font-semibold text-[#3A3A3A] mb-5">
              Questions? We’ve Got Trail-Tested Answers.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[30px] gap-y-[30px]">
              {contactCards.map((card, idx) => (
                <div key={idx} className="w-full sm:w-[270px] bg-transparent">
                  <div
                    className="flex items-center gap-2 h-[34px] px-3"
                    style={{
                      background:
                        "linear-gradient(90deg, #F6E6D0 0%, #FFF7F1 50%, #F0F7E8 100%)",
                    }}
                  >
                    <Image src={card.icon} width={16} height={16} alt="icon" />
                    <span className="text-[13px] font-semibold">
                      {card.label}
                    </span>
                  </div>

                  <div className="px-3 py-[6px] bg-transparent">
                    {card.lines.map((line, i) => (
                      <p
                        key={i}
                        className={`text-[12.5px] leading-[17px] ${
                          line.includes("Click here")
                            ? "underline text-[#0066CC] cursor-pointer font-medium"
                            : "text-[#3A3A3A]"
                        }`}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT — CONTACT FORM */}
        <div className="w-full lg:w-auto flex justify-center">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full max-w-[480px] bg-white rounded-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] px-6 py-7"
          >
            <h2 className="text-center text-[18px] font-semibold mb-5">
              Drop Us a Line
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* FIRST NAME */}
              <div className="flex flex-col">
                <label className="text-[12px] font-medium">
                  First Name <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("firstName")}
                  className="h-[36px] border rounded-md px-2 text-sm"
                  placeholder="Enter First Name"
                />
                {errors.firstName && (
                  <p className="text-xs text-red-500">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              {/* LAST NAME */}
              <div className="flex flex-col">
                <label className="text-[12px] font-medium">
                  Last Name <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("lastName")}
                  className="h-[36px] border rounded-md px-2 text-sm"
                  placeholder="Enter Last Name"
                />
                {errors.lastName && (
                  <p className="text-xs text-red-500">
                    {errors.lastName.message}
                  </p>
                )}
              </div>

              {/* PHONE */}
              <div className="flex flex-col">
                <label className="text-[12px] font-medium">
                  Phone No. <span className="text-red-500">*</span>
                </label>
                <div className="flex h-[36px] border rounded-md overflow-hidden">
                  <select className="px-2 bg-white border-r text-sm">
                    <option>+1</option>
                  </select>
                  <input
                    {...register("phone")}
                    className="flex-1 px-2 text-sm"
                    placeholder="Enter Phone Number"
                  />
                </div>
                {errors.phone && (
                  <p className="text-xs text-red-500">{errors.phone.message}</p>
                )}
              </div>

              {/* EMAIL */}
              <div className="flex flex-col">
                <label className="text-[12px] font-medium">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  {...register("email")}
                  className="h-[36px] border rounded-md px-2 text-sm"
                  placeholder="Enter Email Address"
                />
                {errors.email && (
                  <p className="text-xs text-red-500">{errors.email.message}</p>
                )}
              </div>

              {/* MESSAGE */}
              <div className="col-span-1 md:col-span-2 flex flex-col">
                <label className="text-[12px] font-medium">
                  Your Message <span className="text-red-500">*</span>
                </label>
                <textarea
                  {...register("message")}
                  className="h-[90px] border rounded-md p-2 text-sm resize-none"
                  placeholder="Enter your message"
                />
                {errors.message && (
                  <p className="text-xs text-red-500">
                    {errors.message.message}
                  </p>
                )}
              </div>
            </div>

            {/* CHECKBOXES */}
            <div className="mt-3 space-y-3 text-[11px] text-[#4F4F4F]">
              <label className="flex gap-2">
                <input type="checkbox" {...register("agreeSms")} />I Consent to
                Receive SMS Notifications.
              </label>

              <label className="flex gap-2">
                <input type="checkbox" {...register("agreeTerms")} />I agree to
                Privacy Policy | Terms & Conditions.
              </label>
            </div>

            {/* SUBMIT BUTTON */}
            <div className="flex justify-center mt-5">
              <CTAButton
                text="Submit"
                isMobile={false}
                bgColor="#E6A243"
                textColor="#FFFFFF"
                /* CLEAN ARROW */
                iconSrc="/Images/contactuspage-images/arrowforward.png"
                iconAlt="Arrow"
                /* REMOVE CIRCLE */
                iconBackgroundColor="transparent"
                iconWrapperClassName="!w-auto !h-auto !rounded-none flex items-center"
                className="
      w-[150px]
      h-[46px]
      px-4
      flex items-center justify-between
      text-[15px] font-semibold
      rounded-full
      shadow-[0_3px_6px_rgba(0,0,0,0.12)]

      /* FIX FOR CTAButton INTERNAL WRAPPER */
      !w-full
      [&>span]:w-full
      [&>span]:text-left
    "
              />
            </div>
          </form>
        </div>
      </div>

      {/* ====================================================
          REST OF YOUR PAGE (UNCHANGED)
      ==================================================== */}

      <section id="map" className="mt-[90px] mb-[40px] text-center">
        <h2 className="text-[24px] md:text-[28px] font-semibold text-[#2d403d] mb-[28px]">
          Find Us on the Map – Your Adventure Awaits!
        </h2>

        <div className="flex justify-center w-full">
          <div className="w-[92%] max-w-[1100px] rounded-[12px] overflow-hidden border border-[#E7E6E2] shadow">
            <img
              src="/Images/contactuspage-images/bigmap.png"
              className="w-full h-[420px] md:h-[480px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* FOOTER BG SECTION */}
      <div className="relative w-full h-[560px] md:h-[650px] overflow-hidden mt-[80px]">
        <Image
          src="/Images/contactuspage-images/advparkview.png"
          alt="Background"
          fill
          className="object-cover"
        />

        <div className="absolute top-0 left-0 w-full pointer-events-none">
          <img
            src="/Images/contactuspage-images/clouds.png"
            className="w-full"
          />
        </div>

        <div className="absolute top-[45px] left-1/2 -translate-x-1/2">
          <Image
            src="/Images/contactuspage-images/advbeginmask.png"
            width={600}
            height={200}
            className="w-[260px] md:w-[400px]"
          />
        </div>

        {/* Newsletter Section */}
        <div
          className="
  absolute left-1/2 -translate-x-1/2
  bottom-[25px] md:bottom-[55px]   /* Lifted upward */
  w-full max-w-[750px] px-4 z-[30]
"
        >
          <NewsletterSection />
        </div>
      </div>

      {/* Footer Torn Border */}
      <div className="relative z-[20] -mt-[65px] md:-mt-[85px] leading-none">
        <img
          src="/Images/contactuspage-images/footertopborder.png"
          className="w-full object-cover block"
          alt="Footer Border"
        />
      </div>
      {/* MAIN FOOTER */}
      <div className="relative z-[10] bg-[#494745]">
        <Footer />
      </div>
    </div>
  );
}
