import { EmailIcon } from "@/components/icons/EmailIcon";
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
import Image from "next/image";
import { thingsToKnowData } from "../../../../data/thingsToKnowData";

const ThingsToKnow: React.FC = () => {
  const { includedItems } = thingsToKnowData;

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
          {includedItems.map((item) => (
            <div key={item.iconKey} className={styles.includedItem}>
              <Image
                src={item.iconSrc}
                alt={item.iconKey}
                width={24}
                height={24}
                className={cn(styles.includedItemIcon, "!size-6")}
                aria-hidden
              />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      <hr className={styles.sectionDivider} />

      {/* Address and How to Reach */}
      <div>
        <div className={styles.sectionTitleWithIcon}>
          <SectionChevronIcon />
          <span>Address & Directions</span>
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
                className={cn(styles.addressItemIcon, styles.emailIcon)}
              />
              <a href={`mailto:${EMAIL_ID}`}>{EMAIL_ID}</a>
            </div>
            <div className={styles.addressItem}>
              <PhoneIcon
                className={cn(styles.addressItemIcon, styles.phoneIcon)}
              />
              <a href={`tel:${PHONE_NUMBER}`}>{PHONE_NUMBER}</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ThingsToKnow;
