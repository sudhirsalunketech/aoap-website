import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

type BackButtonProps = {
  onClick?: () => void;
  label?: string;
};

const BackButton = ({ onClick, label = "Back" }: BackButtonProps) => {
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
        <span>
          {" "}
          <ArrowLeft className="size-4 group-hover:text-(--brand-orange-200)" />
        </span>
        <span className="group-hover:text-[var(--brand-orange-200)] group-hover:underline group-hover:underline-offset-2">
          {label}
        </span>
      </button>
    </div>
  );
};

export default BackButton;
