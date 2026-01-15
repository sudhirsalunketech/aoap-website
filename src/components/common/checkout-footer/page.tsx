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
      <section className="flex justify-between gap-4 p-4">
        <div>
          {" "}
          &copy; Copyright {new Date().getFullYear()}. AOAP. All Rights
          Reserved.{" "}
        </div>
        <div>
          Need help ?<Link href={"/contact-us"}> Contact Us</Link>{" "}
        </div>
        <div className="flex gap-4">
          <Image src={visaIcon} alt="visa Icon" width={44} height={44} />
          <Image src={paypalIcon} alt="visa Icon" width={44} height={44} />
          <Image src={masterCardIcon} alt="visa Icon" width={64} height={64} />
          <Image
            src={americanExpressIcon}
            alt="visa Icon"
            width={44}
            height={44}
          />
        </div>
      </section>
    </>
  );
};

export default footer;
