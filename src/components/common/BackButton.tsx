import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

type BackButtonProps = {
  onClick?: () => void;
};

const BackButton = ({ onClick }: BackButtonProps) => {
  const router = useRouter();
  const [isHover, setIsHover] = useState(false);

  const handleBackClick = () => {
    if (onClick) {
      onClick();
      return;
    }
    router.back();
  };

  return (
    <div>
      <button
        type="button"
        onClick={handleBackClick}
        onMouseEnter={() => setIsHover(true)}
        onMouseLeave={() => setIsHover(false)}
        className="group flex gap-2 items-center text-gray-400 hover:text-[var(--brand-orange-200)] transition-colors text-sm"
      >
        <Image
          src="/icons/back-arrow.svg"
          alt="back arrow"
          width={9}
          height={9}
          className="transition-all duration-200"
          style={{
            opacity: isHover ? 0.95 : 1,
            filter: isHover
              ? "brightness(0) saturate(100%) invert(63%) sepia(81%) saturate(711%) hue-rotate(350deg) brightness(95%) contrast(91%)"
              : "none",
          }}
        />
        <span className="group-hover:text-[var(--brand-orange-200)] group-hover:underline group-hover:underline-offset-2">
          Back
        </span>
      </button>
    </div>
  );
};

export default BackButton;
