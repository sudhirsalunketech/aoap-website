// // "use client";

// // import Image from "next/image";

// // export default function InvestmentHeaderCompact() {
// //   return (
// //     <div className="relative w-full max-w-[360px] mx-auto">
// //       {/* ORANGE CURVED BAR */}
// //       <div
// //         className="w-full h-[36px] bg-[#E87C0D] flex items-center justify-center z-20"
// //         style={{
// //           clipPath:
// //             "path('M0,32 Q0,0 28,0 H332 Q360,0 360,32 V36 H0 Z')",
// //         }}
// //       >
// //         <span className="text-white text-[13px] font-semibold">
// //           Best Value
// //         </span>
// //       </div>

// //       {/* LEFT VECTOR */}
// //       <Image
// //         src="/images/invest-with-us-images/left-invest-vector.png"
// //         alt="left vector"
// //         width={26}
// //         height={12}
// //         className="absolute left-[-2px] top-[38px] z-10"
// //       />

// //       {/* RIGHT VECTOR */}
// //       <Image
// //         src="/images/invest-with-us-images/right-invest-vector.png"
// //         alt="right vector"
// //         width={26}
// //         height={12}
// //         className="absolute right-[-2px] top-[38px] z-10"
// //       />

// //       {/* CREAM CARD */}
// //       <div className="relative mx-auto w-[92%] h-[64px] bg-[#FFEAD1] flex items-center justify-center rounded-md -mt-[2px] z-20">
// //         <h2 className="text-[#E87C0D] text-[20px] font-semibold">
// //           AOA&apos;s Investment
// //         </h2>
// //       </div>
// //     </div>
// //   );
// // }

// "use client";

// import Image from "next/image";

// export default function InvestmentHeaderDesktop() {
//   return (
//     <div className="relative w-full max-w-[640px] mx-auto">
//       {/* ORANGE CURVED BAR */}
//       <div
//         className="w-full h-[44px] bg-[#E87C0D] flex items-center justify-center z-20"
//         style={{
//           clipPath:
//             "path('M0,40 Q0,0 36,0 H604 Q640,0 640,40 V44 H0 Z')",
//         }}
//       >
//         <span className="text-white text-[15px] font-semibold tracking-wide">
//           Best Value
//         </span>
//       </div>

//       {/* LEFT VECTOR */}
//       <Image
//         src="/images/invest-with-us-images/left-invest-vector.png"
//         alt="left vector"
//         width={32}
//         height={14}
//         className="absolute left-[-3px] top-[46px] z-10"
//       />

//       {/* RIGHT VECTOR */}
//       <Image
//         src="/images/invest-with-us-images/right-invest-vector.png"
//         alt="right vector"
//         width={32}
//         height={14}
//         className="absolute right-[-3px] top-[46px] z-10"
//       />

//       {/* CREAM CARD */}
//       <div className="relative mx-auto w-[94%] h-[84px] bg-[#FFEAD1] flex items-center justify-center rounded-md -mt-[3px] z-20 shadow-sm">
//         <h2 className="text-[#E87C0D] text-[26px] font-semibold">
//           AOA&apos;s Investment
//         </h2>
//       </div>
//     </div>
//   );
// }

"use client";

import Image from "next/image";

export default function InvestmentHeaderCompact() {
  return (
    // <div className="relative w-full mx-auto max-w-[360px] md:max-w-[640px]">
    <div className="relative w-full mx-auto max-w-[280px] md:max-w-[320px]">
      {/* ORANGE CURVED BAR */}
      <div
        className="w-full h-[28px] md:h-[32px] bg-[#E87C0D] flex items-center justify-center z-20"
        style={{
          clipPath:
            "path('M0,28 Q0,0 20,0 Hcalc(100%-20) Q100%,0 100%,28 V32 H0 Z')",
        }}
      >
        <span className="text-white text-[13px] md:text-[15px] font-semibold tracking-wide">
          Best Value
        </span>
      </div>

      {/* LEFT VECTOR */}
      <Image
        src="/images/invest-with-us-images/left-invest-vector.png"
        alt="left vector"
        width={32}
        height={14}
        className="absolute left-[-3px] top-[30px] md:top-[34px] z-10"
      />

      {/* RIGHT VECTOR */}
      <Image
        src="/images/invest-with-us-images/right-invest-vector.png"
        alt="right vector"
        width={32}
        height={14}
        className="absolute right-[-3px] top-[30px] md:top-[34px] z-10"
      />

      {/* CREAM CARD */}
      <div className="relative mx-auto w-[92%] md:w-[94%] h-[48px] md:h-[56px] bg-[#FFEAD1] flex items-center justify-center rounded-md -mt-[2px] md:-mt-[3px] z-20">
        <h2 className="text-[#E87C0D] text-[16px] md:text-[18px] font-semibold">
          AOA&apos;s Investment
        </h2>
      </div>
    </div>
  );
}
