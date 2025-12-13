import Image from "next/image";
import Link from "next/link";
import React from "react";
import InsuranceSvg from "../../../../public/images/svg/insurance.svg";
import styles from "../../../styles/scss/Checkout.module.scss";

const header = () => {
  return (
    <>
      <div className="bg-white flex justify-between items-center shadow-sm px-2 py-4 w-full">
        <Link href={"#"}>
          <div className="flex flex-cols text-[#5D5D5D] gap-1 items-center">
            <Image
              src={"/images/svg/arrow_back.svg"}
              alt="back arrow"
              width={24}
              height={24}
              className={styles.backLink}
            />
            <p className="text-lg">Back</p>
          </div>
        </Link>
        <div>
          <Image
            src={"/images/AOA-icon-black-text-transparent.png"}
            className={""}
            alt="AOAP Logo"
            width={131}
            height={60}
          />
        </div>
        <div className="text-[#494745] flex gap-1">
          <Image
            src={InsuranceSvg}
            alt="Insurance-Svg"
            width={24}
            height={24}
          />
          <div className="flex flex-col  text-sm">
            <p className="text-sm">100% Secure</p>
            <p className="text-sm"> payments</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default header;
