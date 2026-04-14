import Image from "next/image";
import Link from "next/link";
import React from "react";
import CTAButton from "../common/CTAButton";

interface ActivityCardProps {
  image: string;
  title: string;
  subtitle?: string;
  optionalLine?: string;
  description: string;
  descriptionLeadBold?: string;
  cta?: string;
  details?: {
    time?: string;
    sessionTimes?: string;
    driversAge?: string;
    passengerAge?: string;
  };
  comingSoonImage?: string;
  hideSubtitleAndCTA?: boolean;
  hideCTA?: boolean;
  href?: string;
  objectPosition?: "top" | "center" | "bottom";
}

const ActivityCard: React.FC<ActivityCardProps> = ({
  image,
  title,
  subtitle,
  optionalLine,
  description,
  descriptionLeadBold,
  cta = "View Details",
  details,
  comingSoonImage,
  hideSubtitleAndCTA = false,
  hideCTA = false,
  href,
  objectPosition = "center",
}) => {
  const cardContent = (
    <div className="flex flex-col flex-1">
      {/* Top Image */}
      <div className="relative w-full h-[250px] 2xl:h-[350px] rounded-2xl overflow-hidden flex-shrink-0">
        <Image
          src={image}
          alt={title}
          fill
          className={`object-cover ${
            objectPosition === "top"
              ? "object-top"
              : objectPosition === "bottom"
                ? "object-bottom"
                : "object-center"
          } transition-transform duration-500 ease-out group-hover:scale-110`}
          priority
        />
      </div>

      {/* Overlapping white card */}
      <div className="relative min-h-25 flex flex-col items-center justify-between gap-2 -mt-20 mx-5 bg-white rounded-xl px-3 py-2 text-center z-10 shadow-md flex-1">
        <div className="flex flex-col items-center gap-1 w-full">
          <p className="text-xl font-bold text-[color:var(--brand-black)] whitespace-pre-line font-[syne]">
            {title}
          </p>

          {optionalLine && (
            <p className="text-sm text-[var(--brand-black)] font-medium">
              {optionalLine}
            </p>
          )}

          {!comingSoonImage && !hideSubtitleAndCTA && subtitle && (
            <h4 className="text-sm text-[var(--brand-orange-200)] font-medium">
              {subtitle}
            </h4>
          )}

          {/* Coming Soon Image */}
          {comingSoonImage && (
            <div className="w-full flex justify-center my-2">
              <Image
                src={comingSoonImage}
                alt="Coming Soon"
                width={200}
                height={200}
                className="w-[60%] h-auto"
              />
            </div>
          )}

          {/* Yellow Details Section */}
          {details && (
            <div className="w-full bg-[#FFEBD2] rounded-lg py-2 px-4 mt-2">
              <div className="space-y-1">
                {details.time && (
                  <div className="flex justify-between items-center border-b border-gray-300 pb-2">
                    <span className="text-xs">TIME</span>
                    <span className="text-xs font-bold text-black">
                      {details.time}
                    </span>
                  </div>
                )}
                {details.sessionTimes && (
                  <div className="flex justify-between items-center border-b border-gray-300 pb-2">
                    <span className="text-xs">SESSION TIMES</span>
                    <span className="text-xs font-bold text-black">
                      {details.sessionTimes}
                    </span>
                  </div>
                )}
                {details.driversAge && (
                  <div className="flex justify-between items-center border-b border-gray-300 pb-2">
                    <span className="text-xs">DRIVERS AGE</span>
                    <span className="text-xs font-bold text-black">
                      {details.driversAge}
                    </span>
                  </div>
                )}
                {details.passengerAge && (
                  <div className="flex justify-between items-center">
                    <span className="text-xs">PASSENGER AGE</span>
                    <span className="text-xs font-bold text-black">
                      {details.passengerAge}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          <p className="mt-1 text-base md:text-sm 2xl:text-base leading-relaxed md:line-clamp-3 lg:line-clamp-4 flex-1">
            {descriptionLeadBold ? (
              <>
                <span className="font-bold">{descriptionLeadBold}</span>{" "}
              </>
            ) : null}
            {description}
          </p>
        </div>

        {!comingSoonImage && !hideSubtitleAndCTA && !hideCTA && (
          <div className="mt-auto">
            {href ? (
              <Link href={href} className="inline-block">
                <CTAButton text={cta} className="w-fit" isMobile={false} />
              </Link>
            ) : (
              <CTAButton text={cta} className="w-fit" isMobile={false} />
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="relative rounded-2xl overflow-visible group h-full flex flex-col">
      {cardContent}
    </div>
  );
};

export default ActivityCard;
