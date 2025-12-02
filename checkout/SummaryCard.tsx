import React from 'react';
import styles from '../../styles/Checkout.module.css';
import { bookingSummaryData } from '../data/bookingSummaryData';
import { PlaceholderImage } from '../src/components/common/Icons';

const SummaryCard: React.FC = () => {
    const { items, priceBreakdown, totalAmount } = bookingSummaryData;

    return (
        <div className={`${styles.card} ${styles.summaryCard}`}>
            <div className={styles.summaryHeader}>Booking Summary</div>

            {items.map(item => (
                <div key={item.id} className={styles.summaryItem}>
                    <PlaceholderImage src={item.imageSrc} alt={item.title} className={styles.itemImage} />
                    <div className={styles.itemDetails}>
                        <div className={styles.itemTitle}>{item.title}</div>
                        <div className={styles.itemDates}>{item.dates} - {item.nights}</div>
                        <div className="text-sm" style={{ color: 'var(--text-gray)' }}>{item.guests}</div>
                    </div>
                    <div className={styles.itemPrice}>{item.price}</div>
                </div>
            ))}

            <div className={styles.priceBreakdown}>
                {priceBreakdown.map((detail, index) => (
                    <div key={index} className={styles.priceRow}>
                        <span>{detail.label}</span>
                        <span style={{ color: detail.isDiscount ? 'red' : 'inherit' }}>${detail.amount}</span>
                    </div>
                ))}
            </div>

            <div className={styles.totalBox}>
                <span>Total Amount</span>
                <span>${totalAmount}</span>
            </div>
        </div>
    );
};

export default SummaryCard;
