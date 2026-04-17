import React from "react";
import Image from "next/image";

interface FaqHeroProps {
  h1?: string;
  h2?: string;
  paragraph?: string;

  // IMAGE PATHS (optional)
  bgImage?: string;
  topEdgeImage?: string;
  bottomEdgeImage?: string;

  // CUSTOM CLASSES (optional)
  wrapperClass?: string;
  containerClass?: string;
  h1Class?: string;
  h2Class?: string;
  pClass?: string;
}

export default function FaqHero({
  h1 = "FAQs",
  h2,
  paragraph,
  bgImage = "/images/faq/faqs-bg.png",
  topEdgeImage = "/images/faq/top-edge.png",
  bottomEdgeImage = "/images/faq/bottom-edge.png",

  wrapperClass = "",
  containerClass = "",
  h1Class = "",
  h2Class = "",
  pClass = "",
}: FaqHeroProps) {
  return (
    <div className={`w-full flex justify-center -mt-[80px] ${wrapperClass}`}>
      <div
        className={`relative lg:w-[70%] text-white bg-cover bg-center bg-no-repeat 
          flex justify-center items-center py-16 ${containerClass}`}
        style={{
          backgroundColor: "var(--accent-green)",
          backgroundImage: `url(${bgImage})`,
        }}
      >
        {/* TOP EDGE (Render only if provided) */}
        {topEdgeImage && (
          <Image
            src={topEdgeImage}
            alt="top edge"
            width={1200}
            height={120}
            sizes="100vw"
            className="absolute top-[-10px] lg:top-[-30px] left-0 w-full pointer-events-none"
          />
        )}

        {/* CONTENT */}
        <div className="flex flex-col gap-4 items-center text-center px-6 z-10">
          <h1
            className={`w-fit bg-[url('/images/faq/faq-heading-bg.png')] bg-cover bg-center bg-no-repeat px-10 py-4 /* extra padding for bigger background */ text-4xl
    ${h1Class}
  `}
          >
            {h1}
          </h1>

          {h2 && <h2 className={`text-3xl leading-tight ${h2Class}`}>{h2}</h2>}

          {paragraph && (
            <p className={`max-w-[850px] text-base leading-relaxed ${pClass}`}>
              {paragraph}
            </p>
          )}
        </div>

        {/* BOTTOM EDGE (Render only if provided) */}
        {bottomEdgeImage && (
          <Image
            src={bottomEdgeImage}
            alt="bottom edge"
            width={1200}
            height={120}
            sizes="100vw"
            className="absolute bottom-[-10px] lg:bottom-[-30px] left-0 w-full pointer-events-none"
          />
        )}
      </div>
    </div>
  );
}
