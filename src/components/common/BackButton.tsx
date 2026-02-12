import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

const BackButton = () => {
  const router = useRouter();
  return (
    <div>
      <button
        onClick={() => router.back()}
        className="flex gap-2 items-center text-gray-400 hover:text-gray-600 transition-colors text-sm md:hidden"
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
