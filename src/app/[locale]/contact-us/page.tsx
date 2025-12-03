"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Syne } from "next/font/google";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import CTAButton from "@/components/ui/CTAButton"; // kept as external component
import Footer from "@/components/ui/Footer";
import MainNavBar from "@/components/ui/MainNavBar";
import NewsletterSection from "@/components/ui/NewsletterSection";
import { useMobile } from "@/hooks/useMobile";

const syne = Syne({ subsets: ["latin"], weight: ["600"] });

/***** Constants (moved out of component) *****/
const CONTACT_CARDS = [
  {
    icon: "/Images/contactuspage-images/crewcall.png",
    label: "Call Our Crew",
    lines: ["+1 (888) 660-4620", "Monday to Saturday (8:00 am to 7:00 pm)"],
  },
  {
    icon: "/Images/contactuspage-images/queries.png",
    label: "For all other Queries",
    lines: ["+1 (888) 660-1234", "Monday to Friday (8:00 am to 6:00 pm)"],
  },
  {
    icon: "/Images/contactuspage-images/location.png",
    label: "Location",
    lines: ["42162 OK-127, Jay, OK 74346"],
  },
  {
    icon: "/Images/contactuspage-images/mail.png",
    label: "Write to us",
    lines: ["info@aoapark.com"],
  },
  {
    icon: "/Images/contactuspage-images/patership.png",
    label: "Partner With AOAP",
    lines: [
      "Interested in a potential partnership?",
      "Click here to Fill the Details",
    ],
  },
  {
    icon: "/Images/contactuspage-images/collab.png",
    label: "For Collaboration",
    lines: ["collaboration@aoappark.com"],
  },
  {
    icon: "/Images/contactuspage-images/livechat.png",
    label: "Live Chat",
    lines: ["WhatsApp/Snapchat"],
  },
];

/***** Zod schema and types *****/
const formSchema = z.object({
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  phone: z.string().min(6, "Required"),
  email: z.string().email("Invalid Email"),
  message: z.string().min(10, "Minimum 10 characters"),
  agreeSms: z.boolean().refine((v) => v, "Required"),
  agreeTerms: z.boolean().refine((v) => v, "Required"),
});

type FormValues = z.infer<typeof formSchema>;

/***** Small presentational components (kept local for single-file delivery) *****/
function Hero({ className = "" }: { className?: string }) {
  return (
    <section
      className={`relative w-full h-[70vh] min-h-[500px] md:h-[60vh] mb-[180px] ${className}`}
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat brightness-[1.15]"
        style={{
          backgroundImage: "url('/Images/contactuspage-images/contact-bg.jpg')",
        }}
        aria-hidden
      >
        <div className="absolute inset-0 bg-black/30" />
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 bottom-[-110px] w-[92%] max-w-[900px] z-10">
        <Image
          src="/Images/contactuspage-images/topgrungeborder.png"
          alt="top border"
          width={1600}
          height={40}
          className="w-full h-[40px] object-cover block"
        />

        <div className="bg-[#2E4A38] w-full text-center py-10 px-6 relative">
          <div className="relative w-fit mx-auto mb-3">
            <Image
              src="/Images/contactuspage-images/Vector.png"
              alt="Brush"
              width={660}
              height={120}
              className="w-[330px] object-contain"
            />
            {/* moved heading slightly left by using justify-start + padding */}
            <span
              className={`${syne.className} absolute inset-0 flex items-center justify-start pl-8 text-white text-[30px] md:text-[36px] leading-[40px]`}
            >
              Let’s Connect
            </span>
          </div>
          <h2 className="text-white text-[22px] md:text-[26px] font-semibold mt-2 mb-4">
            We’d Love to Hear From You
          </h2>
          <p className="text-white/85 text-[14px] md:text-[15px] leading-[1.7] max-w-[780px] mx-auto">
            Whether you are planning a visit, booking an event, or just need a
            quick answer, we are here for you. Reach out any time! Schedule a
            call to explore availability and to see if this adventure would be
            appropriate for you and your team!
          </p>{" "}
        </div>

        <Image
          src="/Images/contactuspage-images/grungeborderbottom.png"
          alt="bottom border"
          width={1600}
          height={45}
          className="w-full h-[45px] object-cover block"
        />
      </div>
    </section>
  );
}

function ContactCards() {
  return (
    <div className="w-full lg:w-auto flex justify-center">
      <div className="w-full max-w-[700px]">
        <h2 className="text-[20px] font-semibold text-[#3A3A3A] mb-5">
          Questions? We’ve Got Trail-Tested Answers.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[30px] gap-y-[30px] ">
          {CONTACT_CARDS.map((card, idx) => (
            <div key={idx} className="w-full sm:w-[270px]">
              <div
                className="flex items-center gap-2 h-[34px] px-3 rounded-t-[5px]"
                style={{
                  background:
                    "linear-gradient(90deg, #F6E6D0 0%, #FFF7F1 50%, #F0F7E8 100%)",
                }}
              >
                <Image
                  src={card.icon}
                  alt={card.label}
                  width={16}
                  height={16}
                />
                <span className="text-[13px] font-semibold">{card.label}</span>
              </div>
              <div className="px-3 py-[6px]">
                {card.lines.map((line, i) => (
                  <p
                    key={i}
                    className={`text-[12.5px] leading-[17px] ${line.includes("Click here") ? "underline text-[#0066CC] cursor-pointer font-medium" : "text-[#3A3A3A]"}`}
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
  );
}

function MapSection() {
  return (
    <section id="map" className="mt-[90px] mb-[40px] text-center">
      <h2 className="text-[24px] md:text-[28px] font-semibold text-[#2d403d] mb-[28px]">
        Find Us on the Map – Your Adventure Awaits!
      </h2>
      <div className="flex justify-center w-full">
        <div className="w-[92%] max-w-[1100px] rounded-[12px] overflow-hidden border border-[#E7E6E2] shadow">
          <Image
            src="/Images/contactuspage-images/bigmap.png"
            alt="Big Map"
            width={1200}
            height={480}
            className="w-full h-[420px] md:h-[480px] object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function FooterBackground() {
  return (
    <div className="relative w-full h-[560px] md:h-[650px] overflow-hidden mt-[80px]">
      <Image
        src="/Images/contactuspage-images/advparkview.png"
        alt="Park View"
        fill
        className="object-cover"
      />
      <div className="absolute top-0 left-0 w-full pointer-events-none">
        <Image
          src="/Images/contactuspage-images/clouds.png"
          alt="Cloud overlay"
          width={1600}
          height={200}
          className="w-full"
        />
      </div>
      <div className="absolute top-[45px] left-1/2 -translate-x-1/2">
        <Image
          src="/Images/contactuspage-images/advbeginmask.png"
          alt="Adventure Begins"
          width={400}
          height={200}
          className="w-[260px] md:w-[400px]"
        />
      </div>
      <div className="absolute left-1/2 -translate-x-1/2 bottom-[25px] md:bottom-[85px] max-w-[750px] px-4 z-[30]">
        <NewsletterSection />
      </div>
    </div>
  );
}

/***** Main page (composed of small components) *****/
export default function ContactPage() {
  const isMobile = useMobile();
  const [showNavbar, setShowNavbar] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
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

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(formSchema) });
  const onSubmit = (data: FormValues) => {
    console.log("FORM DATA:", data);
  };

  return (
    <div
      className="w-full bg-white"
      style={{ fontFamily: "Poppins, sans-serif" }}
    >
      <div
        className={`fixed top-0 left-0 right-0 z-[999] transition-transform duration-300 ${showNavbar ? "translate-y-0" : "-translate-y-full"}`}
      >
        <MainNavBar
          isMobile={isMobile}
          bookingCTAConfig={{ text: "", bgColor: "" }}
          onOpenMobileMenu={() => {}}
        />
      </div>

      <Hero />

      <div className="w-full flex flex-col lg:flex-row justify-center gap-[50px] mt-[40px]">
        <ContactCards />

        <div className="w-full lg:w-auto flex justify-center">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full max-w-[480px] bg-white rounded-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] px-6 py-7"
          >
            <h2 className="text-center text-[18px] font-semibold mb-5">
              Drop Us a Line
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

            <div className="mt-3 space-y-3 text-[11px] text-[#4F4F4F]">
              <label className="flex gap-2">
                <input type="checkbox" {...register("agreeSms")} /> I Consent to
                Receive SMS Notifications.
              </label>
              <label className="flex gap-2">
                <input type="checkbox" {...register("agreeTerms")} /> I agree to
                Privacy Policy | Terms & Conditions.
              </label>
            </div>

            <div className="flex justify-center mt-5">
              <button type="submit">
                <CTAButton
                  isMobile={isMobile}
                  text="Submit"
                  bgColor="#E6A243"
                  textColor="#FFFFFF"
                  iconSrc="/Images/contactuspage-images/arrowtransparent.png"
                  iconAlt="Arrow Icon"
                  iconBackgroundColor="transparent"
                  iconWrapperClassName="w-[28px] h-[28px] rounded-full border border-white flex items-center justify-center"
                  className="w-[150px] h-[46px] px-4 flex items-center justify-center text-[15px] font-semibold rounded-full shadow-[0_3px_6px_rgba(0,0,0,0.12)]"
                />
              </button>
            </div>
          </form>
        </div>
      </div>

      <MapSection />
      <FooterBackground />

      <div className="relative z-[20] -mt-[65px] md:-mt-[85px] leading-none">
        <Image
          src="/Images/contactuspage-images/footertopborder.png"
          alt="Footer border"
          width={1600}
          height={40}
          className="w-full object-cover"
        />
      </div>

      <div className="relative z-[10] bg-[#494745]">
        <Footer />
      </div>
    </div>
  );
}
