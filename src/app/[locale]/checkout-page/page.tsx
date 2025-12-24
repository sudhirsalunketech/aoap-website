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

const CheckoutPage: React.FC = () => {
  return (
    <>
      <div className={`min-h-screen bg-white`}>
        <Suspense fallback={<div className="h-20" />}>
          <WhiteHeader showNavigationSearch={false} />
        </Suspense>

        <main className={`${styles.mainLayout} ${styles.mainLayoutBackground}`}>
          <h1 className={styles.sectionTitle}>Checkout</h1>
          <section className="max-w-5xl px-8">
            <section>
              <CheckoutForm />
            </section>

            {/* Lower Sections - Server Components */}
            {/* <div className="bg-yellow-50/100 p-5">
              <ThingsToKnow />
              <Amenities />
              <Policies />
              <Terms />
            </div> */}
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
