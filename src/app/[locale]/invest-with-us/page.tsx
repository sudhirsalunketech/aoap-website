// // "use client";

// // import React from "react";
// // import Image from "next/image";
// // import HeroHeader from "@/components/common/HeroHeader";

// // export default function InvestWithUsPage(): JSX.Element {
// //   return (
// //     <main className="relative w-full bg-white">
// //       <HeroHeader
// //         bgImage="/images/invest-with-us-images/invest-with-us-bg.png"
// //         vectorText="Invest in AOAP"
// //         heading="For W2 Earners Making $400K+"
// //         description={`Who Want to Keep More of What They Earn\nWe Are Currently In Phase 3 of Investing`}
// //       />

// //       {/* EXACT FIGMA GROUP */}
// //       <section className="mx-auto mt-24 w-[1100px] h-[425px]">
// //         <div className="flex h-full w-full items-center gap-[48px] bg-white">
// //           {/* LEFT IMAGE */}
// //           <div className="relative h-[300px] w-[540px] overflow-hidden rounded-[20px] ml-[24px]">
// //             {/* BADGE */}
// //             <div className="absolute left-0 top-[16px] z-20 flex h-[34px] items-center">
// //               <div className="relative flex h-full items-center">
// //                 <Image
// //                   src="/images/invest-with-us-images/orange-vector.png"
// //                   alt=""
// //                   width={90}
// //                   height={48}
// //                   priority
// //                   className="absolute -left-[8px] -bottom-[6px] z-0"
// //                 />
// //                 <Image
// //                   src="/images/invest-with-us-images/badge-notch.png"
// //                   alt=""
// //                   width={14}
// //                   height={34}
// //                   className="relative z-10 block"
// //                   priority
// //                 />
// //                 <div className="relative z-10 flex h-full items-center rounded-r-[18px] bg-[#F59E0B] px-[18px] text-[13px] leading-[34px] font-semibold tracking-[0.2px] text-white">
// //                   Starting at 200k: New build Units
// //                 </div>
// //               </div>
// //             </div>

// //             <Image
// //               src="/images/invest-with-us-images/tiny-home.png"
// //               alt="Tiny Home Investment"
// //               fill
// //               className="object-cover"
// //               priority
// //             />
// //           </div>

// //           {/* RIGHT CONTENT */}
// //           <div className="flex h-full flex-1 flex-col items-center justify-center pr-[24px]">
// //             {/* HEADLINE */}
// //             <p className="mb-[14px] w-[520px] text-center text-[14px] leading-[21px] font-medium text-[#111111]">
// //               Here’s How High-Income Professionals are using Trump’s
// //               <br />
// //               Big Beautiful Bill to Slash Taxes
// //             </p>

// //             {/* HIGHLIGHT PILL */}
// //             <div className="mb-[16px] w-[520px] rounded-[14px] border border-[rgb(245,160,57)] px-[24px] py-[14px] text-center">
// //               <h3 className="text-[22px] leading-[30px] font-semibold text-[rgb(245,160,57)]">
// //                 By Owning a Tiny Home at our All-Inclusive Adventure Resort
// //               </h3>
// //             </div>

// //             {/* CTA + HELPER */}
// //             <div className="mb-[12px] flex flex-col items-center">
// //               <button className="flex h-[52px] w-[180px] items-center justify-center gap-[10px] rounded-full bg-[rgb(245,160,57)] text-[15px] leading-[18px] font-semibold text-white">
// //                 Book a Call
// //                 <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-white text-[14px] leading-[14px] font-bold text-[rgb(245,160,57)]">
// //                   →
// //                 </span>
// //               </button>
// //               <p className="mt-[6px] text-center text-[11px] leading-[16px] font-medium text-[rgb(245,160,57)]">
// //                 Due Diligence Sent After Booking
// //               </p>
// //             </div>

// //             {/* SUPPORTING TEXT */}
// //             <p className="w-[520px] text-center text-[12px] leading-[19px] font-normal text-[#6B7280]">
// //               For W2 earners with $400K+ income &amp; $200K+ capital.
// //               We’ll walk you through how the strategy works, step-by-step.
// //             </p>
// //           </div>
// //         </div>
// //       </section>
// //     </main>
// //   );
// // }

// "use client";

// import React from "react";
// import Image from "next/image";

// export default function HowItWorksSection(): JSX.Element {
//   return (
//     <section className="mx-auto mt-[120px] w-[1558px]">
//       {/* SECTION HEADING */}
//       <h2 className="mb-[64px] text-center text-[28px] font-semibold leading-[35px] text-[#2A2A2A]">
//         Here’s How It Works in 3 Simple Steps
//       </h2>

//       {/* STEPS WRAPPER */}
//       <div className="flex justify-between gap-[40px]">
//         {/* STEP 1 */}
//         <div className="relative w-[460px]">
//           {/* BIG NUMBER — OVERLAPPING */}
//           <span className="absolute -top-[78px] left-1/2 -translate-x-1/2 text-[120px] font-bold leading-none text-[#FDE7C8] z-10">
//             1
//           </span>

//           {/* TOP BORDER + STEP LABEL */}
//           <div className="relative">
//             <Image
//               src="/images/invest-with-us-images/top-grunge-border.png"
//               alt=""
//               width={460}
//               height={32}
//               priority
//             />
//             <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-[32px] w-[110px] items-center justify-center text-[16px] font-semibold text-[#F59E0B]">
//               Step 1
//             </div>
//           </div>

//           {/* CARD */}
//           <div className="relative rounded-b-[20px] bg-[#FFF1DC] px-[28px] py-[28px]">
//             <h3 className="mb-[16px] text-[18px] font-semibold text-[#2A2A2A]">
//               Choose Your Cabin
//             </h3>

//             <ul className="space-y-[14px] text-[14px] leading-[21px] text-[#333333]">
//               <li className="flex gap-[10px]">
//                 <Image
//                   src="/images/invest-with-us-images/one-icon.png"
//                   alt=""
//                   width={18}
//                   height={18}
//                 />
//                 <span>
//                   Select from our 3 new build cabin design, we will manage them
//                   and place them in our high-demand off-road adventure resort.
//                 </span>
//               </li>
//               <li className="flex gap-[10px]">
//                 <Image
//                   src="/images/invest-with-us-images/one-icon.png"
//                   alt=""
//                   width={18}
//                   height={18}
//                 />
//                 <span>
//                   You own the cabin outright. No shares. No REITs. Just direct
//                   ownership of a premium, income-producing asset.
//                 </span>
//               </li>
//             </ul>

//             {/* BOTTOM BORDER */}
//             <div className="absolute bottom-0 left-0 w-full">
//               <Image
//                 src="/images/invest-with-us-images/bottom-grunge-border.png"
//                 alt=""
//                 width={460}
//                 height={32}
//                 priority
//               />
//             </div>
//           </div>
//         </div>

//         {/* STEP 2 */}
//         <div className="relative w-[460px]">
//           <span className="absolute -top-[78px] left-1/2 -translate-x-1/2 text-[120px] font-bold leading-none text-[#FDE7C8] z-10">
//             2
//           </span>

//           <div className="relative">
//             <Image
//               src="/images/invest-with-us-images/top-grunge-border.png"
//               alt=""
//               width={460}
//               height={32}
//               priority
//             />
//             <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-[32px] w-[110px] items-center justify-center text-[16px] font-semibold text-[#F59E0B]">
//               Step 2
//             </div>
//           </div>

//           <div className="relative rounded-b-[20px] bg-[#FFF1DC] px-[28px] py-[28px]">
//             <h3 className="mb-[16px] text-[18px] font-semibold text-[#2A2A2A]">
//               Contracting — You Get the Income
//             </h3>

//             <ul className="space-y-[14px] text-[14px] leading-[21px] text-[#333333]">
//               <li className="flex gap-[10px]">
//                 <Image
//                   src="/images/invest-with-us-images/two-icon.png"
//                   alt=""
//                   width={18}
//                   height={18}
//                 />
//                 <span>
//                   We sign a long-term management agreement with you to manage the
//                   property for a revenue split and minimum payout.
//                 </span>
//               </li>
//               <li className="flex gap-[10px]">
//                 <Image
//                   src="/images/invest-with-us-images/two-icon.png"
//                   alt=""
//                   width={18}
//                   height={18}
//                 />
//                 <span>
//                   Under our current structure, this includes a contractual
//                   minimum monthly payment of $1,700–$2,400 depending on the
//                   specific cabin and contract terms.
//                 </span>
//               </li>
//               <li className="flex gap-[10px]">
//                 <Image
//                   src="/images/invest-with-us-images/two-icon.png"
//                   alt=""
//                   width={18}
//                   height={18}
//                 />
//                 <span>
//                   This means you earn predictable monthly income — with none of
//                   the operational headaches.
//                 </span>
//               </li>
//             </ul>

//             <p className="mt-[18px] text-[11px] leading-[16px] text-[#666666]">
//               *Minimum income is subject to the terms of the executed agreement.
//               Actual figures depend on final contract selection and investor
//               accreditation verification.
//             </p>

//             <div className="absolute bottom-0 left-0 w-full">
//               <Image
//                 src="/images/invest-with-us-images/bottom-grunge-border.png"
//                 alt=""
//                 width={460}
//                 height={32}
//                 priority
//               />
//             </div>
//           </div>
//         </div>

//         {/* STEP 3 */}
//         <div className="relative w-[460px]">
//           <span className="absolute -top-[78px] left-1/2 -translate-x-1/2 text-[120px] font-bold leading-none text-[#FDE7C8] z-10">
//             3
//           </span>

//           <div className="relative">
//             <Image
//               src="/images/invest-with-us-images/top-grunge-border.png"
//               alt=""
//               width={460}
//               height={32}
//               priority
//             />
//             <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-[32px] w-[110px] items-center justify-center text-[16px] font-semibold text-[#F59E0B]">
//               Step 3
//             </div>
//           </div>

//           <div className="relative rounded-b-[20px] bg-[#FFF1DC] px-[28px] py-[28px]">
//             <h3 className="mb-[16px] text-[18px] font-semibold text-[#2A2A2A]">
//               Unlock Tax Advantages
//             </h3>

//             <ul className="space-y-[14px] text-[14px] leading-[21px] text-[#333333]">
//               <li className="flex gap-[10px]">
//                 <Image
//                   src="/images/invest-with-us-images/three-icon.png"
//                   alt=""
//                   width={18}
//                   height={18}
//                 />
//                 <span>
//                   Because our tiny homes are fully movable and placed on
//                   RV-rated utility pedestals — not permanent foundations — they
//                   may be classified as tangible personal property.
//                 </span>
//               </li>
//               <li className="flex gap-[10px]">
//                 <Image
//                   src="/images/invest-with-us-images/three-icon.png"
//                   alt=""
//                   width={18}
//                   height={18}
//                 />
//                 <span>
//                   When used in a qualifying active business, this may make them
//                   eligible for first-year bonus depreciation up to 100% under
//                   the Big Beautiful Bill.
//                 </span>
//               </li>
//             </ul>

//             <p className="mt-[18px] text-[11px] leading-[16px] text-[#666666]">
//               *Please consult your CPA to determine how your participation and
//               income profile affect deductibility.
//             </p>

//             <div className="absolute bottom-0 left-0 w-full">
//               <Image
//                 src="/images/invest-with-us-images/bottom-grunge-border.png"
//                 alt=""
//                 width={460}
//                 height={32}
//                 priority
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import React from "react";
import Image from "next/image";
import HeroHeader from "@/components/common/HeroHeader";

export default function InvestWithUsPage(): JSX.Element {
  return (
    <main className="relative w-full bg-white">
      <HeroHeader
        bgImage="/images/invest-with-us-images/invest-with-us-bg.png"
        vectorText="Invest in AOAP"
        heading="For W2 Earners Making $400K+"
        description={`Who Want to Keep More of What They Earn\nWe Are Currently In Phase 3 of Investing`}
      />

      <section className="mx-auto mt-[110px] w-[1200px]">
        <h2 className="mb-[56px] text-center text-[28px] font-semibold leading-[34px] tracking-[-0.2px] text-[#2A2A2A]">
          Here’s How It Works in 3 Simple Steps
        </h2>
        <br />
        <br />
        <div className="flex justify-between gap-[30px]">
          {/* STEP 1 */}
          <div className="relative w-[380px]">
            <span className="absolute -top-[76px] left-[2px] z-[30] text-[118px] leading-[90px] tracking-[-3px] font-bold text-[#FDE7C8]">
              1
            </span>

            <div className="relative z-[20] h-[34px] w-full">
              <Image
                src="/images/invest-with-us-images/top-grunge-border.png"
                alt=""
                fill
                priority
                className="object-fill"
              />
              <span className="absolute left-[70px] top-[49%] -translate-y-[50%] text-[15px] font-semibold tracking-[0.12px] text-[#F59E0B] leading-[18px]">
                Step 1
              </span>
            </div>

            <div className="relative z-[10] h-[316px] rounded-b-[20px] bg-[#FFF1DC] px-[22px] pt-[22px] pb-[30px] flex flex-col">
              <h3 className="mb-[14px] text-[17px] font-semibold text-[#2A2A2A] leading-[21px] tracking-[0.05px]">
                Choose Your Cabin
              </h3>

              <div className="flex gap-[8px] mb-[10px] items-start">
                <Image
                  src="/images/invest-with-us-images/annousement-icon.png"
                  alt=""
                  width={25.73}
                  height={26}
                  className="w-[25.73px] h-[26px] mt-[2px]"
                  priority
                />
                <p className="text-[13.8px] leading-[20.4px] tracking-[0.12px] text-[#333333] max-w-[292px]">
                  Select from our 3 new build cabin design, we will manage them
                  and place them in our high-demand off-road adventure resort.
                </p>
              </div>

              <div className="flex gap-[8px] items-start flex-1">
                <Image
                  src="/images/invest-with-us-images/annousement-icon.png"
                  alt=""
                  width={25.73}
                  height={26}
                  className="w-[25.73px] h-[26px] mt-[2px]"
                  priority
                />
                <p className="text-[13.8px] leading-[20.4px] tracking-[0.12px] text-[#333333] max-w-[292px]">
                  You own the cabin outright. No shares. No REITs. Just direct
                  ownership of a premium, income-producing asset.
                </p>
              </div>

              <div className="absolute bottom-0 left-0 h-[32px] w-full">
                <Image
                  src="/images/invest-with-us-images/bottom-grunge-border.png"
                  alt=""
                  fill
                  priority
                  className="object-fill"
                />
              </div>
            </div>
          </div>

          {/* STEP 2 */}
          <div className="relative w-[380px]">
            <span className="absolute -top-[76px] left-[2px] z-[30] text-[118px] leading-[90px] tracking-[-3px] font-bold text-[#FDE7C8]">
              2
            </span>

            <div className="relative z-[20] h-[34px] w-full">
              <Image
                src="/images/invest-with-us-images/top-grunge-border.png"
                alt=""
                fill
                priority
                className="object-fill"
              />
              <span className="absolute left-[70px] top-[49%] -translate-y-[50%] text-[15px] font-semibold tracking-[0.12px] text-[#F59E0B] leading-[18px]">
                Step 2
              </span>
            </div>

            <div className="relative z-[10] h-[316px] rounded-b-[20px] bg-[#FFF1DC] px-[22px] pt-[22px] pb-[30px] flex flex-col">
              <h3 className="mb-[14px] text-[17px] font-semibold text-[#2A2A2A] leading-[21px] tracking-[0.05px]">
                Contracting — You Get the Income
              </h3>

              <div className="flex gap-[8px] mb-[8px] items-start">
                <Image
                  src="/images/invest-with-us-images/annousement-icon.png"
                  alt=""
                  width={25.73}
                  height={26}
                  className="w-[25.73px] h-[26px] mt-[1px]"
                  priority
                />
                <p className="text-[13.8px] leading-[20.4px] tracking-[0.12px] text-[#333333] max-w-[292px]">
                  We sign a long term management agreement with you to manage
                  the property for a revenue split and minimum payout.
                </p>
              </div>

              <div className="flex gap-[8px] mb-[8px] items-start">
                <Image
                  src="/images/invest-with-us-images/annousement-icon.png"
                  alt=""
                  width={25.73}
                  height={26}
                  className="w-[25.73px] h-[26px] mt-[1px]"
                  priority
                />
                <p className="text-[13.8px] leading-[20.4px] tracking-[0.12px] text-[#333333] max-w-[292px]">
                  Under our current structure, this includes a contractual
                  minimum monthly payment of $1,700–$2,400 depending on the
                  cabin and contract terms.
                </p>
              </div>

              <div className="flex gap-[8px] items-start flex-1">
                <Image
                  src="/images/invest-with-us-images/annousement-icon.png"
                  alt=""
                  width={25.73}
                  height={26}
                  className="w-[25.73px] h-[26px] mt-[1px]"
                  priority
                />
                <p className="text-[13.8px] leading-[20.4px] tracking-[0.12px] text-[#333333] max-w-[292px]">
                  This means you earn predictable monthly income — with none of
                  the operational headaches.
                </p>
              </div>

              <p className="mt-[6px] text-[11px] leading-[15px] tracking-[0.05px] text-[#666666] italic max-w-[300px]">
                *Minimum income is subject to the terms of the executed
                agreement. Actual figures depend on final contract selection and
                investor accreditation verification.
              </p>

              <div className="absolute bottom-0 left-0 h-[32px] w-full">
                <Image
                  src="/images/invest-with-us-images/bottom-grunge-border.png"
                  alt=""
                  fill
                  priority
                  className="object-fill"
                />
              </div>
            </div>
          </div>

          {/* STEP 3 */}
          <div className="relative w-[380px]">
            <span className="absolute -top-[76px] left-[2px] z-[30] text-[118px] leading-[90px] tracking-[-3px] font-bold text-[#FDE7C8]">
              3
            </span>

            <div className="relative z-[20] h-[34px] w-full">
              <Image
                src="/images/invest-with-us-images/top-grunge-border.png"
                alt=""
                fill
                priority
                className="object-fill"
              />
              <span className="absolute left-[70px] top-[49%] -translate-y-[50%] text-[15px] font-semibold tracking-[0.12px] text-[#F59E0B] leading-[18px]">
                Step 3
              </span>
            </div>

            <div className="relative z-[10] h-[316px] rounded-b-[20px] bg-[#FFF1DC] px-[22px] pt-[22px] pb-[30px] flex flex-col">
              <h3 className="mb-[14px] text-[17px] font-semibold text-[#2A2A2A] leading-[21px] tracking-[0.05px]">
                Unlock Tax Advantages
              </h3>

              <div className="flex gap-[8px] mb-[10px] items-start">
                <Image
                  src="/images/invest-with-us-images/annousement-icon.png"
                  alt=""
                  width={25.73}
                  height={26}
                  className="w-[25.73px] h-[26px] mt-[1px]"
                  priority
                />
                <p className="text-[13.8px] leading-[20.4px] tracking-[0.12px] text-[#333333] max-w-[292px]">
                  Because our tiny homes are fully movable and placed on
                  RV-rated utility pedestals — not permanent foundations.
                </p>
              </div>

              <div className="flex gap-[8px] items-start flex-1">
                <Image
                  src="/images/invest-with-us-images/annousement-icon.png"
                  alt=""
                  width={25.73}
                  height={26}
                  className="w-[25.73px] h-[26px] mt-[1px]"
                  priority
                />
                <p className="text-[13.8px] leading-[20.4px] tracking-[0.12px] text-[#333333] max-w-[292px]">
                  When used in a qualifying active business they may be eligible
                  for 100% bonus depreciation under the Big Beautiful Bill.
                </p>
              </div>

              <p className="mt-[6px] text-[11px] leading-[15px] tracking-[0.05px] text-[#666666] italic max-w-[300px]">
                *Please consult your CPA to determine how your participation and
                income profile affect deductibility.
              </p>

              <div className="absolute bottom-0 left-0 h-[32px] w-full">
                <Image
                  src="/images/invest-with-us-images/bottom-grunge-border.png"
                  alt=""
                  fill
                  priority
                  className="object-fill"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <br />
      <br />
      <br />
      <br />
      {/* GREEN TEXTURE BOX WITH TOP/BOTTOM GRUNGE */}
      <section className="relative w-full overflow-hidden">
        {/* background green texture */}
        <div className="absolute inset-0 bg-[#2E4A38]" />

        {/* top grunge border */}
        <Image
          src="/images/hero-header-images/top-green-grunge.png"
          alt="top border"
          width={1600}
          height={40}
          priority
          className="absolute top-0 left-0 block h-[40px] w-full object-cover z-[5]"
        />

        {/* bottom grunge border */}
        <Image
          src="/images/hero-header-images/bottom-green-grunge.png"
          alt="bottom border"
          width={1600}
          height={45}
          priority
          className="absolute bottom-0 left-0 block h-[45px] w-full object-cover z-[5]"
        />
      </section>
    </main>
  );
}
