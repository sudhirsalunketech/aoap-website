// /app/checkout/page.tsx
import React from 'react';
import Amenities from '../../../../checkout/Amenities';
import Policies from '../../../../checkout/checkout-components/Policies';
import Terms from '../../../../checkout/checkout-components/Terms';
import ThingsToKnow from '../../../../checkout/checkout-components/ThingsToKnow';
import CheckoutForm from '../../../../checkout/CheckoutForm';
import styles from '../../../styles/Checkout.module.css';


const CheckoutPage: React.FC = () => {
return (
<>
    {/* 1. FIX: Removed styles.mainLayout from the outermost div. */}
    <div className={`${styles.container} p-6` }>
    {/* Header */}
    <header className={`${styles.header}`}>
    <img src={'/Header.png'} className='w-full h-full object-cover overflow-hidden'/>
    </header>

    <h1 className={styles.sectionTitle} style={{ marginBottom: '25px', fontSize: '24px' }}>Checkout</h1>

    {/* 2. APPLY: Added styles.mainLayoutBackground here. */}
                    {/* The background-image height is now 800px on the main grid container. */}
        <main className={`${styles.mainLayout} ${styles.mainLayoutBackground}`}>
        {/* Left Column */}
            <section>
            {/* Client Component for the Form/Interactivity */}
                                    {/* NOTE: If you need the BG image to ONLY be behind the form card, 
                                        move styles.mainLayoutBackground here and remove it from <main>. */}
            <section className='flex'>
             <CheckoutForm />
            </section>

            {/* Lower Sections - Server Components */}
            <div className='bg-yellow-50/100 p-5'>
                    <ThingsToKnow />
                    <Amenities />
                    <Policies />
                    <Terms />
            </div>
            </section>

        </main>
    </div>

    {/* Footer */}
    <footer className={`${styles.footer}`}>
    <img src={'/Group-footer.png'} className='w-[90%] object-cover overflow-hidden'/>
    </footer>
 </>
);
};

export default CheckoutPage;
