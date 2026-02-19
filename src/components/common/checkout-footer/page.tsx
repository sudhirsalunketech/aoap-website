import Image from "next/image";
import Link from "next/link";
import React from "react";
import visaIcon from "../../../../public/images/svg/visa-icon.svg";
import paypalIcon from "../../../../public/images/svg/paypal-icon.svg";
import masterCardIcon from "../../../../public/images/svg/master-card.svg";
import americanExpressIcon from "../../../../public/images/svg/american-express.svg";
import helpCircleIcon from "../../../../public/images/svg/help-circle.svg";

const footer = () => {
  return (
    <>
      <section className="flex flex-col md:flex-row flex-wrap justify-center md:justify-between items-center gap-3 md:gap-4 p-4 py-5 md:py-4 text-xs md:text-sm bg-[#F3F3F3]">
        <div className="order-1 md:order-2 flex items-center gap-1.5 font-medium">
          <Image
            src={helpCircleIcon}
            alt="Help"
            width={20}
            height={20}
            className="md:hidden"
          />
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
