import React from 'react';
import styles from '../../src/styles/Checkout.module.css';

const Terms: React.FC = () => {
    return (
        <div style={{ marginBottom: '30px' }}>
            <div className={styles.policyTitle}>Terms and Conditions</div>
            <div className={styles.termsBox}>
               <p> AWA Cabin TERMS AND CONDITIONS: AWA Cabin is not responsible for refunding bookings outside of the cancellation policy.
                 Temporary access to booking details may be offered, but this does not give you any right to modify or cancel your booking outside the rules. 
                 We advise you to read these terms...</p>
                <div className={`${styles.readMore} p-2`}>Read More</div>
            </div>
        </div>
    );
};

export default Terms;
