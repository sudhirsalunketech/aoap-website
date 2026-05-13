import { EmailIcon } from "@/components/icons/EmailIcon";
import {
  AllYouCanEatIcon,
  CharcuterieBoardIcon,
  CigarLoungeIcon,
  ConciergeServiceIcon,
  GuidedExcursionIcon,
  MerchPackageIcon,
  PhotoSessionIcon,
  PrivateCabanaIcon,
  RCRentalIcon,
} from "@/components/icons/included-items";
import { MapPinIcon } from "@/components/icons/MapPinIcon";
import { PhoneIcon } from "@/components/icons/PhoneIcon";
import { SectionChevronIcon } from "@/components/icons/SectionChevronIcon";
import {
  EMAIL_ID,
  MAP_TITLE,
  MAP_URL,
  PHONE_NUMBER,
} from "@/lib/constants/common";
import { cn } from "@/lib/utils";
import styles from "@/styles/scss/Checkout.module.scss";
import React from "react";
import { thingsToKnowData } from "../../../../data/thingsToKnowData";

// Type for icon components
type IconComponent = React.ComponentType<React.SVGProps<SVGSVGElement>>;

// Icon mapping for included items

const includedItemIconMap: Record<string, IconComponent> = {
  AllYouCanEat: AllYouCanEatIcon,
  GuidedExcursion: GuidedExcursionIcon,
  PrivateCabana: PrivateCabanaIcon,
  RCRental: RCRentalIcon,
  CharcuterieBoard: CharcuterieBoardIcon,
  CigarLounge: CigarLoungeIcon,
  PhotoSession: PhotoSessionIcon,
  MerchPackage: MerchPackageIcon,
  ConciergeService: ConciergeServiceIcon,
};

const ThingsToKnow: React.FC = () => {
  const { includedItems, address } = thingsToKnowData;

  return (
    <>
      <h2 className={styles.thingsToKnowTitle}>Things to Know</h2>
      <hr className={styles.thingsToKnowDivider} />

      {/* What's Included */}
      <div>
        <div className={styles.sectionTitleWithIcon}>
          <SectionChevronIcon />
          <span>What&apos;s included?</span>
        </div>
        <div className={styles.includedItemsGrid}>
          {includedItems.map((item, index) => {
            const ItemIcon = includedItemIconMap[item.iconKey] || null;
            return (
              <div key={index} className={styles.includedItem}>
                {ItemIcon && (
                  <ItemIcon
                    className={cn(styles.includedItemIcon, "!size-6")}
                  />
                )}
                <span>{item.text}</span>
              </div>
            );
          })}
        </div>
      </div>

      <hr className={styles.sectionDivider} />

      {/* Address and How to Reach */}
      <div>
        <div className={styles.sectionTitleWithIcon}>
          <SectionChevronIcon />
          <span>Address and How to reach?</span>
        </div>
        <div className={styles.addressSection}>
          <div className={styles.mapImageContainer}>
            <iframe
              title={MAP_TITLE}
              src={MAP_URL}
              className={styles.mapIframe}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div className={styles.addressDetails}>
            <div className={styles.addressItem}>
              <MapPinIcon className={styles.addressItemIcon} />
              <span>42162 OK-127, Jay, OK 74346</span>
            </div>
            <div className={styles.addressItem}>
              <EmailIcon
                className={`${styles.addressItemIcon} ${styles.emailIcon}`}
              />
              <a href={`mailto:${EMAIL_ID}`}>{EMAIL_ID}</a>
            </div>
            <div className={styles.addressItem}>
              <PhoneIcon
                className={`${styles.addressItemIcon} ${styles.phoneIcon}`}
              />
              <a href={`tel:${PHONE_NUMBER}`}>{PHONE_NUMBER}</a>
            </div>
            {/* <p className={styles.addressDescription}>
              Lorem ipsum dolor sit amet consectetur. Mauris facilisis vitae sit
              imperdiet. Enim vehicula sed arcu vulputate urna proin. Aliquet
              est nec sagittis nisl maecenas consequat convallis. Lacinia sed id
              imperdiet ultricies sit pellentesque tortor mauris.
            </p> */}
          </div>
        </div>
      </div>
    </>
  );
};

export default ThingsToKnow;
