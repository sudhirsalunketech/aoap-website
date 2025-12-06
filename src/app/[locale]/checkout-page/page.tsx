// /app/checkout/page.tsx
import Header from "@/components/common/checkout-header/page";
import React from "react";
import Amenities from "../../../../checkout/Amenities";
import Policies from "../../../../checkout/checkout-components/Policies";
import Terms from "../../../../checkout/checkout-components/Terms";
import ThingsToKnow from "../../../../checkout/checkout-components/ThingsToKnow";
import CheckoutForm from "../../../../checkout/CheckoutForm";
import styles from "../../../styles/scss/Checkout.module.scss";
import Footer from "@/components/common/checkout-footer/page";

const CheckoutPage: React.FC = () => {
  return (
    <>
      {/* 1. FIX: Removed styles.mainLayout from the outermost div. */}
      <div className={`${styles.container}`}>
        {/* Header */}
        <header className={`${styles.header}`}>
          <Header />
        </header>

        <main className={`${styles.mainLayout} ${styles.mainLayoutBackground}`}>
          <h1 className={styles.sectionTitle}>Checkout</h1>
          <section className="max-w-4xl px-8">
            <section>
              <CheckoutForm />
            </section>

            {/* Lower Sections - Server Components */}
            <div className="bg-yellow-50/100 p-5">
              <ThingsToKnow />
              <Amenities />
              <Policies />
              <Terms />
            </div>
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
