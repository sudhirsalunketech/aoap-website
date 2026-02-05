import Image from "next/image";
import Link from "next/link";
import React from "react";

const BackButton = () => {
  return (
    <div>
      <Link href={"#"}>
        <span className="flex flex-cols text-[#5D5D5D] gap-1 items-center mb-2 md:mb-4 ml-0 md:ml-4 hover:text-gray-700 transition-colors">
          <Image
            src={"/images/svg/arrow_back.svg"}
            alt="back arrow"
            width={9.75}
            height={9.75}
          />
          <p className="text-[12px]">Back</p>
        </span>
      </Link>
    </div>
  );
};

export default BackButton;
