import Image from "next/image";
import Link from "next/link";
import React from "react";
import visaIcon from "../../../../public/images/svg/visa-icon.svg";
import paypalIcon from "../../../../public/images/svg/paypal-icon.svg";
import masterCardIcon from "../../../../public/images/svg/master-card.svg";
import americanExpressIcon from "../../../../public/images/svg/american-express.svg";

const footer = () => {
  return (
    <>
      <section className="flex flex-col md:flex-row flex-wrap justify-center md:justify-between items-center gap-3 md:gap-4 p-4 py-5 md:py-4 text-xs md:text-sm bg-[#F3F3F3]">
        <div className="order-1 md:order-2 flex items-center gap-1.5 font-medium">
          <svg
            className="w-5 h-5 md:hidden"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M12 17v-1m0-2.5c0-2 2-2 2-3.5a2 2 0 10-4 0"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          Need Help?{" "}
          <Link href={"/contact-us"} className="underline font-semibold">
            Contact Us
          </Link>
        </div>
        {/* <div className="flex gap-4 items-center order-2 md:order-3">
          <Image src={visaIcon} alt="visa Icon" width={44} height={44} />
          <Image src={paypalIcon} alt="visa Icon" width={44} height={44} />
          <Image src={masterCardIcon} alt="visa Icon" width={64} height={64} />
          <Image
            src={americanExpressIcon}
            alt="visa Icon"
            width={44}
            height={44}
          />
        </div> */}
        <div className="order-3 md:order-1 w-full md:w-auto text-center md:text-left text-gray-600">
          &copy; Copyright {new Date().getFullYear()}. AOAP. All Rights
          Reserved.
        </div>
      </section>
    </>
  );
};

export default footer;
