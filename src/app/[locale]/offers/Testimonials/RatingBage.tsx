import Image from "next/image";
import React from "react";

const ReviewBadge = () => {
  return (
    <div className="inline-flex items-center gap-3 sm:gap-4 bg-white px-4 sm:px-6 py-1 rounded-lg shadow-sm font-sans whitespace-nowrap">
      {/* Social Logos Section */}
      <div className="flex items-center gap-2 sm:gap-3">
        <div className="w-8 h-8 sm:w-10 sm:h-10 relative">
          <Image
            src="/images/svg/facebook.svg"
            alt="Facebook"
            width={40}
            height={40}
            className="object-contain"
          />
        </div>

        {/* Vertical Divider */}
        <div className="w-[1px] h-8 sm:h-10 bg-gray-300" />

        <div className="w-7 h-7 sm:w-9 sm:h-9 relative">
          <Image
            src="/images/svg/google.svg"
            alt="Google"
            width={30}
            height={30}
            className="object-contain"
          />
        </div>
      </div>

      {/* Ratings Text Section */}
      <div className="flex flex-col leading-tight">
        <span className="text-gray-600 text-xs sm:text-sm font-medium">
          Google Rating
        </span>
        <div className="flex items-center gap-1.5">
          <span className="text-xl sm:text-lg font-bold text-black">4.9</span>
          <div className="flex text-orange-400 gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className="w-3 h-3  fill-current"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
        </div>
        <span className="text-gray-500 text-[11px] sm:text-sm mt-0.5">
          See all our reviews
        </span>
      </div>
    </div>
  );
};

export default ReviewBadge;
