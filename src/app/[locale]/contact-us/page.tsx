// "use client";

// import HeroHeader from "@/components/common/HeroHeader";
// import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
// import CTAButton from "@/components/ui/CTAButton";
// import { useMobile } from "@/hooks/useMobile";
// import { zodResolver } from "@hookform/resolvers/zod";
// import Image from "next/image";
// import React from "react";
// import { useForm } from "react-hook-form";
// import { z } from "zod";

// /* ================= CONTACT CARDS DATA ================= */

// const CONTACT_CARDS = [
//   {
//     icon: "/Images/contactus-page-images/crewcall-icon.png",
//     label: "Call Our Crew",
//     lines: ["+1 (888) 660-4620", "Monday to Saturday (8:00 am to 7:00 pm)"],
//   },
//   {
//     icon: "/Images/contactus-page-images/queries-icon.png",
//     label: "For all other Queries",
//     lines: ["+1 (888) 660-1234", "Monday to Friday (8:00 am to 6:00 pm)"],
//   },
//   {
//     icon: "/Images/contactus-page-images/location-icon.png",
//     label: "Location",
//     lines: ["42162 OK-127, Jay, OK 74346"],
//   },
//   {
//     icon: "/Images/contactus-page-images/mail-icon.png",
//     label: "Write to us",
//     lines: ["info@aoapark.com"],
//   },
//   {
//     icon: "/Images/contactus-page-images/partnership-icon.png",
//     label: "Partner With AOAP",
//     lines: [
//       "Interested in a potential partnership?",
//       "Click here to Fill the Details",
//     ],
//   },
//   {
//     icon: "/Images/contactus-page-images/collab-icon.png",
//     label: "For Collaboration",
//     lines: ["collaboration@aoappark.com"],
//   },
//   {
//     icon: "/Images/contactus-page-images/livechat-icon.png",
//     label: "Live Chat",
//     lines: ["WhatsApp/Snapchat"],
//   },
// ];

// /* ================= FORM SCHEMA ================= */

// const formSchema = z.object({
//   firstName: z.string().min(1, "Required"),
//   lastName: z.string().min(1, "Required"),
//   phone: z.string().min(6, "Required"),
//   email: z.string().email("Invalid Email"),
//   message: z.string().min(10, "Minimum 10 characters"),
//   agreeSms: z.boolean().optional(),
//   agreeTerms: z.boolean().optional(),
// });

// type FormValues = z.infer<typeof formSchema>;

// /* ================= COMPONENT ================= */

// export default function ContactMidSection() {
//   const isMobile = useMobile();

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<FormValues>({ resolver: zodResolver(formSchema) });

//   const onSubmit = (data: FormValues) => {
//     console.log("FORM DATA:", data);
//   };

//   return (
//     <>
//       <HeroHeader />
//       {/* ================= CONTACT CARDS + FORM ================= */}
//       <div className="w-full flex flex-col lg:flex-row justify-center gap-[50px] mt-[40px]">
//         {/* ===== LEFT CONTACT CARDS ===== */}
//         <div className="w-full lg:w-auto flex justify-center">
//           <div className="w-full max-w-[700px]">
//             <h2 className="text-[20px] font-semibold text-[#3A3A3A] mb-5">
//               Questions? We’ve Got Trail-Tested Answers.
//             </h2>

//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[30px] gap-y-[30px]">
//               {CONTACT_CARDS.map((card, idx) => (
//                 <div key={idx} className="w-full sm:w-[270px]">
//                   <div className="flex items-center gap-2 h-[34px] px-3 rounded-t-[5px] bg-[linear-gradient(90deg,#F6E6D0_0%,#FFF7F1_50%,#F0F7E8_100%)]">
//                     <Image
//                       src={card.icon}
//                       alt={card.label}
//                       width={16}
//                       height={16}
//                     />
//                     <span className="text-[13px] font-semibold">
//                       {card.label}
//                     </span>
//                   </div>

//                   <div className="px-3 py-[6px]">
//                     {card.lines.map((line, i) => (
//                       <p
//                         key={i}
//                         className={`text-[12.5px] leading-[17px] ${
//                           line.includes("Click here")
//                             ? "underline text-[#0066CC] cursor-pointer font-medium"
//                             : "text-[#3A3A3A]"
//                         }`}
//                       >
//                         {line}
//                       </p>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* ===== RIGHT FORM ===== */}
//         <div className="w-full lg:w-auto flex justify-center">
//           <form
//             onSubmit={handleSubmit(onSubmit)}
//             className="w-full max-w-[480px] bg-white rounded-[16px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] px-6 py-7"
//           >
//             <h2 className="text-center text-[18px] font-semibold mb-5">
//               Drop Us a Line
//             </h2>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//               <div className="flex flex-col">
//                 <label className="text-[12px] font-medium">
//                   First Name <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   {...register("firstName")}
//                   className="h-[36px] border rounded-md px-2 text-sm"
//                   placeholder="Enter First Name"
//                 />
//               </div>

//               <div className="flex flex-col">
//                 <label className="text-[12px] font-medium">
//                   Last Name <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   {...register("lastName")}
//                   className="h-[36px] border rounded-md px-2 text-sm"
//                   placeholder="Enter Last Name"
//                 />
//               </div>

//               <div className="flex flex-col">
//                 <label className="text-[12px] font-medium">
//                   Phone No. <span className="text-red-500">*</span>
//                 </label>
//                 <div className="flex h-[36px] border rounded-md overflow-hidden">
//                   <select className="px-2 bg-white border-r text-sm">
//                     <option>+1</option>
//                   </select>
//                   <input
//                     {...register("phone")}
//                     className="flex-1 px-2 text-sm"
//                     placeholder="Enter Phone Number"
//                   />
//                 </div>
//               </div>

//               <div className="flex flex-col">
//                 <label className="text-[12px] font-medium">
//                   Email Address <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   {...register("email")}
//                   className="h-[36px] border rounded-md px-2 text-sm"
//                   placeholder="Enter Email Address"
//                 />
//               </div>

//               <div className="col-span-1 md:col-span-2 flex flex-col">
//                 <label className="text-[12px] font-medium">
//                   Your Message <span className="text-red-500">*</span>
//                 </label>
//                 <textarea
//                   {...register("message")}
//                   className="h-[90px] border rounded-md p-2 text-sm resize-none"
//                   placeholder="Enter your message"
//                 />
//               </div>
//             </div>

//             <div className="mt-3 space-y-3 text-[11px] text-[#8B6A55]">
//               <label className="flex gap-2 items-center">
//                 <input
//                   type="checkbox"
//                   {...register("agreeSms")}
//                   className="w-[14px] h-[14px] accent-[#8B6A55]"
//                 />
//                 I Consent to Receive SMS Notifications.
//               </label>

//               <label className="flex gap-2 items-center">
//                 <input
//                   type="checkbox"
//                   {...register("agreeTerms")}
//                   className="w-[14px] h-[14px] accent-[#8B6A55]"
//                 />
//                 I agree to Privacy Policy | Terms & Conditions.
//               </label>
//             </div>

//             <div className="flex justify-center mt-6">
//               <CTAButton
//                 isMobile={isMobile}
//                 text="Submit"
//                 bgColor="#E6A243"
//                 textColor="#FFFFFF"
//                 iconSrc="/Images/contactus-page-images/submit-button-arrow.png"
//                 iconAlt="Arrow Icon"
//                 iconBackgroundColor="transparent"
//                 iconWrapperClassName="w-[28px] h-[28px] rounded-full border border-white flex items-center justify-center"
//                 className="w-[150px] h-[46px] flex items-center justify-center text-center text-[15px] font-semibold rounded-full shadow-[0_3px_6px_rgba(0,0,0,0.12)]"
//               />
//             </div>
//           </form>
//         </div>
//       </div>

//       {/* ================= MAP SECTION ================= */}
//       <section id="map" className="mt-[90px] mb-[40px] text-center">
//         <h2 className="text-[24px] md:text-[28px] font-semibold text-[#2d403d] mb-[28px]">
//           Find Us on the Map – Your Adventure Awaits!
//         </h2>

//         <div className="flex justify-center w-full">
//           <div className="w-[92%] max-w-[1100px] rounded-[12px] overflow-hidden border border-[#E7E6E2] shadow">
//             <Image
//               src="/Images/contactus-page-images/contact-map.png"
//               alt="Big Map"
//               width={1200}
//               height={480}
//               className="w-full h-[420px] md:h-[480px] object-cover"
//             />
//           </div>
//         </div>
//       </section>
//       <ScenicFooterBlock />
//     </>
//   );
// }

"use client";

import HeroHeader from "@/components/common/HeroHeader";
import ScenicFooterBlock from "@/components/common/ScenicFooterBlock";
import CTAButton from "@/components/ui/CTAButton";
import { useMobile } from "@/hooks/useMobile";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const CONTACT_CARDS = [
  {
    icon: "/Images/contactus-page-images/crewcall-icon.png",
    label: "Call Our Crew",
    lines: ["+1 (888) 660-4620", "Monday to Saturday (8:00 am to 7:00 pm)"],
  },
  {
    icon: "/Images/contactus-page-images/queries-icon.png",
    label: "For all other Queries",
    lines: ["+1 (888) 660-1234", "Monday to Friday (8:00 am to 6:00 pm)"],
  },
  {
    icon: "/Images/contactus-page-images/location-icon.png",
    label: "Location",
    lines: ["42162 OK-127, Jay, OK 74346"],
  },
  {
    icon: "/Images/contactus-page-images/mail-icon.png",
    label: "Write to us",
    lines: ["info@aoapark.com"],
  },
  {
    icon: "/Images/contactus-page-images/partnership-icon.png",
    label: "Partner With AOAP",
    lines: [
      "Interested in a potential partnership?",
      "Click here to Fill the Details",
    ],
  },
  {
    icon: "/Images/contactus-page-images/collab-icon.png",
    label: "For Collaboration",
    lines: ["collaboration@aoappark.com"],
  },
  {
    icon: "/Images/contactus-page-images/livechat-icon.png",
    label: "Live Chat",
    lines: ["WhatsApp/Snapchat"],
  },
];

const formSchema = z.object({
  firstName: z.string().min(1, "Required"),
  lastName: z.string().min(1, "Required"),
  phone: z.string().min(6, "Required"),
  email: z.string().email("Invalid Email"),
  message: z.string().min(10, "Minimum 10 characters"),
  agreeSms: z.boolean().optional(),
  agreeTerms: z.boolean().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function ContactMidSection() {
  const isMobile = useMobile();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(formSchema) });

  const onSubmit = (data: FormValues) => {
    console.log("FORM DATA:", data);
  };

  return (
    <>
      <HeroHeader />
      <div className="w-full flex flex-col lg:flex-row justify-center gap-[50px] mt-[40px]">
        <div className="w-full lg:w-auto flex justify-center">
          <div className="w-full max-w-[700px]">
            <h2 className="text-[20px] font-semibold text-[#3A3A3A] mb-5">
              Questions? We’ve Got Trail-Tested Answers.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-[30px] gap-y-[30px]">
              {CONTACT_CARDS.map((card, idx) => (
                <div key={idx} className="w-full sm:w-[270px]">
                  <div className="flex items-center gap-2 h-[34px] px-3 rounded-t-[5px] bg-[linear-gradient(90deg,#F6E6D0_0%,#FFF7F1_50%,#F0F7E8_100%)]">
                    <Image
                      src={card.icon}
                      alt={card.label}
                      width={16}
                      height={16}
                    />
                    <span className="text-[13px] font-semibold">
                      {card.label}
                    </span>
                  </div>

                  <div className="px-3 py-[6px]">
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
                  <p className="text-red-500 text-[10px] mt-1">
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
                  <p className="text-red-500 text-[10px] mt-1">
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

                  {errors.phone && (
                    <p className="text-red-500 text-[10px] mt-1">
                      {errors.phone.message}
                    </p>
                  )}
                </div>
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
                  <p className="text-red-500 text-[10px] mt-1">
                    {errors.email.message}
                  </p>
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
                  <p className="text-red-500 text-[10px] mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-3 space-y-3 text-[11px] text-[#8B6A55]">
              <label className="flex gap-2 items-center">
                <input
                  type="checkbox"
                  {...register("agreeSms")}
                  className="w-[14px] h-[14px] accent-[#8B6A55]"
                />
                I Consent to Receive SMS Notifications.
              </label>

              <label className="flex gap-2 items-center">
                <input
                  type="checkbox"
                  {...register("agreeTerms")}
                  className="w-[14px] h-[14px] accent-[#8B6A55]"
                />
                I agree to Privacy Policy | Terms & Conditions.
              </label>
            </div>

            <div className="flex justify-center mt-6">
              <CTAButton
                isMobile={isMobile}
                type="submit"
                text="Submit"
                bgColor="#E6A243"
                textColor="#FFFFFF"
                iconSrc="/Images/contactus-page-images/submit-button-arrow.png"
                iconAlt="Arrow Icon"
                iconBackgroundColor="transparent"
                iconWrapperClassName="w-[28px] h-[28px] rounded-full border border-white flex items-center justify-center"
                className="w-[150px] h-[46px] flex items-center justify-center text-center text-[15px] font-semibold rounded-full shadow-[0_3px_6px_rgba(0,0,0,0.12)]"
              />
            </div>
          </form>
        </div>
      </div>

      <section id="map" className="mt-[90px] mb-[40px] text-center">
        <h2 className="text-[24px] md:text-[28px] font-semibold text-[#2d403d] mb-[28px]">
          Find Us on the Map – Your Adventure Awaits!
        </h2>

        <div className="flex justify-center w-full">
          <div className="w-[92%] max-w-[1100px] rounded-[12px] overflow-hidden border border-[#E7E6E2] shadow">
            <Image
              src="/Images/contactus-page-images/contact-map.png"
              alt="Big Map"
              width={1200}
              height={480}
              className="w-full h-[420px] md:h-[480px] object-cover"
            />
          </div>
        </div>
      </section>
      <ScenicFooterBlock />
    </>
  );
}
