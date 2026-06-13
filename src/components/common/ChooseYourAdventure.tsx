"use client";

import React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { itineraryCards } from "@/lib/constants/itineraryCards";
import CTAButtonV2 from "../common/CTAButtonV2/CTAButtonV2";
import { useMobile } from "@/hooks/useMobile";

const ChooseYourAdventure = () => {
  const router = useRouter();
  const isMobile = useMobile();

  return (
    <>
      <section
        className={`pt-24 pb-10 w-[90%] mx-auto ${isMobile ? "" : "pl-[60px]"}`}
      >
        <h2
          className={`text-center text-3xl font-semibold text-[var(--brand-black)]`}
        >
          How Do You Want to Experience AOAP?
        </h2>
        {/* Itinerary Cards Grid */}
        <div className="rounded-2xl p-6 md:p-8 bg-[var(--brand-black)] mt-4">
          <div className="mx-auto max-w-[1800px] px-3 text-center">
            <p className="text-sm text-white mt-2 text-center mx-auto">
              Every stay is all-inclusive, but every adventure is unique. Pick
              the vibe that fits your group and see your pre-planned itinerary.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-x-4 gap-y-16 mt-8 xl:gap-x-6">
            {itineraryCards.map((card) => (
              <div key={card.id} className="relative pt-[50px]">
                <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[150px] h-[100px] z-10 overflow-hidden rounded-lg">
                  <div className="relative w-full h-full">
                    <Image
                      src={card.imageSrc}
                      alt={card.title}
                      fill
                      className="object-cover rounded-lg object-top"
                      sizes="130px"
                    />
                  </div>
                </div>
                <Image
                  src="/images/marker-lines-2.gif"
                  alt="Marker"
                  width={60}
                  height={60}
                  className="absolute left-[calc(50%+60px)] top-[-30px] w-[60px] h-[60px] z-20"
                  unoptimized
                />
                <div className="rounded-xl pt-15 pb-6 border border-[var(--medium-gray)] overflow-hidden bg-[var(--brand-black)] h-full flex flex-col">
                  <div className="px-4 flex flex-col flex-1">
                    <h4 className="left-label text-xl md:text-2xl text-center text-white mb-4">
                      {card.title}
                    </h4>
                    <div className="mt-2 bg-[var(--light-orange-200)] rounded-lg p-3 mb-4 flex-1">
                      <div className="space-y-0 h-full flex flex-col">
                        <div className="flex justify-between gap-2 pb-2 border-b border-[var(--brand-orange)]">
                          <span className="text-xs text-black shrink-0">
                            Best For
                          </span>
                          <p className="text-xs text-black !font-bold leading-tight text-right">
                            {card.bestFor.split(" + ").map((part, idx, arr) => (
                              <React.Fragment key={idx}>
                                {part}
                                {idx < arr.length - 1 && (
                                  <>
                                    +<br />
                                  </>
                                )}
                              </React.Fragment>
                            ))}
                          </p>
                        </div>
                        <div className="flex justify-between gap-2 py-2 border-b border-[var(--brand-orange)]">
                          <span className="text-xs text-black shrink-0">
                            Energy Level
                          </span>
                          <p className="text-sm text-black !font-bold">
                            {card.energyLevel}
                          </p>
                        </div>
                        <div className="flex justify-between gap-2 py-2 border-b border-[var(--brand-orange)]">
                          <span className="text-xs text-black shrink-0">
                            Vibe
                          </span>
                          <span className="text-xs text-black !font-bold text-right">
                            {card.vibe}
                          </span>
                        </div>
                        <div className="flex justify-between gap-20 pt-2 flex-1">
                          <span className="text-xs text-black shrink-0">
                            Mission
                          </span>
                          <span className="text-xs text-black !font-bold text-right">
                            {card.mission}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex left-0 right-0 justify-center [&_button]:!border-1 [&_button]:!border-[var(--brand-orange)] [&_button:hover]:!border-[var(--brand-orange)] mt-auto">
                      <CTAButtonV2
                        text={card.buttonText}
                        variant="white"
                        iconSrc="/images/svg/buggy.svg"
                        iconWrapperClassName="!bg-white !border !border-[var(--brand-orange)] rounded-full"
                        onClick={() => {
                          router.push(`/itineraries?category=${card.id}`);
                        }}
                        className="!text-xs !min-h-0 mt-2"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ChooseYourAdventure;
