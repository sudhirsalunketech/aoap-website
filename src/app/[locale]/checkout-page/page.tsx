// /app/checkout/page.tsx
import WhiteHeader from "@/components/common/WhiteHeader";
import Footer from "@/components/common/checkout-footer/page";
import Header from "@/components/common/checkout-header/page";
import React, { Suspense } from "react";
import Amenities from "@/components/checkout/Amenities";
import Policies from "@/components/checkout/checkout-components/Policies";
import Terms from "@/components/checkout/checkout-components/Terms";
import ThingsToKnow from "@/components/checkout/checkout-components/ThingsToKnow";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import styles from "../../../styles/scss/Checkout.module.scss";
import BookingSummary from "@/components/common/BookingSummary";

const CheckoutPage: React.FC = () => {
  return (
    <>
      <div className={`min-h-screen bg-white`}>
        <Suspense fallback={<div className="h-20" />}>
          <WhiteHeader showNavigationSearch={false} />
        </Suspense>

        <main
          className={`${styles.mainLayout} ${styles.mainLayoutBackground} ${styles.checkoutContainer}`}
        >
          <section className={`${styles.leftSection}`}>
            <h1 className={styles.sectionTitle}>Checkout</h1>
            <CheckoutForm />
            {/* Lower Sections - Server Components */}
            <div className={styles.checkoutDetailsWrapper}>
              <ThingsToKnow />
              <Amenities />
              <Policies />
              <Terms />
            </div>
          </section>
          <section className={`${styles.rightSection} mt-12 ml-40 `}>
            <BookingSummary nights={0} guestCount={0} showActions={false} />
          </section>
        </main>
      </div>

      {/* Footer */}
      <footer>
        <Footer />
      </footer>
    </>
  );
};

export default CheckoutPage;
