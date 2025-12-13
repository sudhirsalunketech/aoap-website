import React from "react";
import Image from "next/image";
import CTAButton from "../common/CTAButton";

interface ActivityCardProps {
  image: string;
  title: string;
  subtitle: string;
  description: string;
  cta?: string;
}

const ActivityCard: React.FC<ActivityCardProps> = ({
  image,
  title,
  subtitle,
  description,
  cta = "View Details",
}) => {
  return (
    <div className="relative rounded-2xl overflow-visible group">
      {/* Top Image */}
      <div className="relative w-full h-[300px] rounded-2xl overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
          priority
        />
      </div>

      {/* Overlapping white card */}
      <div className="relative flex flex-col items-center gap-2 -mt-40 mx-6 bg-white rounded-xl p-6 text-center z-10 shadow-md">
        <p className="text-lg font-bold text-[color:var(--brand-black)]">
          {title}
        </p>

        <h4 className="text-sm">{subtitle}</h4>

        <p className="mt-2 text-sm text-[color:var(--medium-gray)] leading-relaxed">
          {description}
        </p>

        <CTAButton text={cta} className="w-fit mt-2" isMobile={false} />
      </div>
    </div>
  );
};

export default ActivityCard;
