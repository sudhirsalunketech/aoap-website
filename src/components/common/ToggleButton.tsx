'use client';
import React, { useState } from 'react';
import styles from '../../styles/Checkout.module.css';

const ToggleButton: React.FC = () => {
    // Simulating the state for Guest Checkout or Login/Signup
    const [isGuest, setIsGuest] = useState(true); 

    return (
        <div className={styles.loginToggle}>
            <button
                className={`${styles.toggleButton} ${isGuest ? styles.toggleButtonActive : ''}`}
                onClick={() => setIsGuest(true)}
            >
                Continue as Guest
            </button>
            <button
                className={`${styles.toggleButton} ${!isGuest ? styles.toggleButtonActive : ''}`}
                onClick={() => setIsGuest(false)}
            >
                Log in or Sign up to book
            </button>
        </div>
    );
};

export default ToggleButton;
