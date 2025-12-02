import React from 'react';
import { thingsToKnowData } from '../../data/thingsToKnowData';
import { IconMap, PlaceholderImage } from '../../src/components/common/Icons';
import styles from '../../src/styles/Checkout.module.css';

const ThingsToKnow: React.FC = () => {
    const { includedItems, address } = thingsToKnowData;

    return (
        <div className={styles.thingsToKnowSection}>
            <h2 className={styles.sectionTitle} style={{ marginTop: '0' }}>Things to Know</h2>

            {/* What's Included */}
            <div style={{ marginBottom: '30px' }}>
                <div className={styles.policyTitle}>What's included?</div>
                <div className={styles.listGrid}>
                    {includedItems.map((item, index) => {
                        const ItemIcon = IconMap[item.iconKey];
                        return (
                            <div key={index} className={styles.listItem}>
                                {ItemIcon && <ItemIcon className={styles.listItemIcon} />}
                                {item.text}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Address and How to Reach */}
            <div style={{ marginBottom: '30px' }}>
                <div className={styles.policyTitle}>Address and How to reach?</div>
                <div className={styles.mapSection}>
                    <div className={styles.mapContainer}>
                        <PlaceholderImage src="/images/map-static.jpg" alt="Map Location" className={`${styles.mapContainer} "w-full h-full"`} />
                        <div className={styles.mapMarker}></div>
                    </div>
                    <div className={styles.addressDetails}>
                        <p style={{ fontWeight: 600, color: 'var(--text-dark)' }}>{address.addressLine1}</p>
                        <p>
                            {address.addressLine1}, <br />
                            {address.cityStateZip}
                        </p>
                        <p>
                            <strong>Phone:</strong> {address.phone} <br />
                            <strong>Email:</strong> {address.email}
                        </p>
                        <p className="text-xs" style={{ marginTop: '10px' }}>
                            **Disclaimer:** {address.disclaimer}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ThingsToKnow;
