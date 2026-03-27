import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

type BackButtonProps = {
  onClick?: () => void;
};

const BackButton = ({ onClick }: BackButtonProps) => {
  const router = useRouter();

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
        className="flex gap-2 items-center text-gray-400 hover:text-gray-600 transition-colors text-sm"
      >
        <Image
          src="/icons/back-arrow.svg"
          alt="back arrow"
          width={9}
          height={9}
        />
        <span>Back</span>
      </button>
    </div>
  );
};

export default BackButton;
