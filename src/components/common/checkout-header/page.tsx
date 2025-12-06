import Image from "next/image";
import React from "react";
import styles from "../../../styles/scss/Checkout.module.scss";
import InsuranceSvg from "../../../../public/images/svg/insurance.svg";
import Link from "next/link";

const header = () => {
  return (
    <>
      <div className="w-full bg-white flex justify-between shadow-sm px-2 py-4 absolute top-0 ">
        <Link href={"#"}>
          <div className="flex flex-cols text-[#5D5D5D] gap-1 items-center">
            <Image
              src={"/images/svg/arrow_back.svg"}
              alt="back arrow"
              width={18}
              height={18}
              className={styles.backLink}
            />
            <p className="text-md">Back</p>
          </div>
        </Link>
        <div>
          <Image
            src={"/images/AOA-icon-black-text-transparent.png"}
            className={styles.backLink}
            alt="AOAP Logo"
            width={54}
            height={54}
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
