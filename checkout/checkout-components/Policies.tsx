import React from 'react';
import { policiesData } from '../../data/policiesData';
import styles from '../../src/styles/Checkout.module.css';

const Policies: React.FC = () => {
    const { checkInOut, propertyPolicies, cancellationNotes } = policiesData;

    return (
        <div>
            {/* Check-in and Check-Out Policies */}
            <div style={{ marginBottom: '30px' }}>
                <div className={styles.policyTitle}>Check-in and Check-Out Policies</div>
                <ul className={styles.policyList}>
                    {checkInOut.map((policy, index) => (
                        <li key={index}>{policy.label}: {policy.time}</li>
                    ))}
                </ul>
            </div>

            {/* Property and Cancellation Policies */}
            <div style={{ marginBottom: '30px' }}>
                <div className={styles.policyTitle}>Property and Cancellation Policies</div>
                
                {propertyPolicies.map((policy, index) => (
                    <div key={index} className={styles.propertyPolicyNote}>
                        <strong>Property Policy:</strong> {policy.text.replace('Property Policy:', '').trim()}
                    </div>
                ))}
                
                {cancellationNotes.map((note, index) => (
                    <div key={index} className={styles.cancellationNote}>
                        {note.text}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Policies;
