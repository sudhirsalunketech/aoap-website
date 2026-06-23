import Image from "next/image";
import { useRouter } from "next/navigation";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import styles from "./CartBookingSummary.module.scss";

export function EmptyCart() {
  const router = useRouter();
  return (
    <div className="w-sm mx-auto flex flex-col items-center justify-center gap-5 base-text text-center">
      <div className="w-75 relative">
        <Image
          alt="Empty Cart"
          src="/images/cart/my-cart-empty.webp"
          width={0}
          height={0}
          sizes="100%"
          className="object-contain w-full w-full"
        />
      </div>

      <h3>Your cart is empty</h3>
      <p>
        Looks like you haven’t added anything to your cart yet. Start exploring
        to build your adventure.
      </p>

      <CTAButtonV2
        text="Explore Now"
        onClick={() => router.push("/listings")}
        textClassName="base-text !py-1 text-center"
        className="!min-h-fit w-xs"
        iconSrc="/icons/arrow_forward.svg"
        iconClassName={`${styles.ctaIcon} !text-white`}
        iconWrapperClassName={`${styles.ctaIconWrapper} !mr-1`}
      />
    </div>
  );
}
