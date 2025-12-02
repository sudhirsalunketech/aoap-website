import React from 'react';
import { amenitiesData } from '../data/amenitiesData';
import { CheckIcon, IconMap } from '../src/components/common/Icons';
import styles from '../src/styles/Checkout.module.css';

const Amenities: React.FC = () => {
    // Assuming the first cabin is the active one in the screenshot
    const activeCabin = amenitiesData[0]; 
    const isTabActive = (name: string) => name === activeCabin.cabinName;

    return (
        <div className={styles.amenitiesContainer}>
            <div className={styles.sectionTitle}>Amenities of your Cabins</div>

            <div className={styles.amenitiesTabs}>
                {amenitiesData.map((cabin) => (
                    <div 
                        key={cabin.cabinName}
                        className={`${styles.amenitiesTab} ${isTabActive(cabin.cabinName) ? styles.amenitiesTabActive : ''}`}
                        // onClick={() => setActiveCabin(cabin.cabinName)} - would be a client component state
                    >
                        {cabin.cabinName}
                    </div>
                ))}
            </div>

            <div className={styles.amenitiesTable}>
                <div className={styles.amenitiesHeader}>
                    <div>{/* Empty header for category */}</div>
                    <div>Amenities List</div>
                </div>

                {activeCabin.categories.map((category, index) => (
                    <div key={index} className={styles.amenityRow}>
                        <div className={styles.amenityCategory}>{category.categoryName}</div>
                        <ul className={styles.amenityList}>
                            {category.amenities.map((amenity, i) => {
                                const AmenityIcon = amenity.iconKey ? IconMap[amenity.iconKey] : null;
                                return (
                                    <li key={i} className={styles.amenityItem}>
                                        <span className={amenity.included ? styles.amenityIncluded : styles.amenityExcluded}>
                                            {amenity.included ? (
                                                <CheckIcon className={styles.amenityIcon} />
                                            ) : (
                                                AmenityIcon ? <AmenityIcon className={styles.amenityIcon} /> : <span style={{fontSize: '20px', lineHeight: '0.5'}}>•</span> // Bullet placeholder
                                            )}
                                        </span>
                                        {amenity.name}
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Amenities;
