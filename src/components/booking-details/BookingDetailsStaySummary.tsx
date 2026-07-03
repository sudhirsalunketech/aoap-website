// Built-in / External / Framework
import { MailIcon, MapPin, MoveRight, Phone } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

// Components
import styles from "@/app/[locale]/booking-details/page.module.scss";
import ContactDetailRow from "@/components/common/ContactDetailRow";
import BookingUnits from "./BookingUnits";

// Utils / Constants / Types
import { AOAP_MAP_LINK } from "@/lib/constants/common";
import { CONTACT_INFO } from "@/lib/constants/contact";
import showToast from "@/lib/toast";
import { cn, getDateFormat, openUrlWithFallback, pluralize } from "@/lib/utils";
import type { BookingConfirmationUnit } from "@/types/booking-details";
import { ContactAction } from "@/types/contact";
import { DateFormat } from "@/types/utils";

type BookingDetailsStaySummaryProps = {
  checkInDate?: string;
  checkOutDate?: string;
  stayNights: number;
  totalGuests: number;
  units: BookingConfirmationUnit[];
};

export default function BookingDetailsStaySummary({
  checkInDate,
  checkOutDate,
  stayNights,
  totalGuests,
  units,
}: BookingDetailsStaySummaryProps) {
  const router = useRouter();

  const handleContactAction = (
    action: ContactAction | undefined,
    actionValue: string | undefined
  ) => {
    if (!action || !actionValue) return;

    if (action === ContactAction.Redirection) {
      window.open(actionValue, "_blank", "noopener,noreferrer");
      return;
    }
    const isCall = action === "call";
    openUrlWithFallback(actionValue, {
      onSuccess: () => {
        showToast.success("Success!", `${isCall ? "Dialer" : "Email"} opened!`);
      },
      onFallback: () => {
        if (isCall) {
          showToast.error(
            "No App Found",
            `No calling app found. Please dial ${CONTACT_INFO.phone.display}.`
          );
        } else {
          window.open(
            `https://mail.google.com/mail/?view=cm&fs=1&to=${actionValue}`,
            "_blank"
          );
          showToast.success(
            "Opening Email",
            "Gmail has been opened in your browser."
          );
        }
      },
    });
  };
  return (
    <div className={styles.deafultCard}>
      <h3 className={styles.cardHeader}>Stay Summary</h3>

      <div className={styles.stayDetailsWrapper}>
        <div className={styles.stayDatesWrapper}>
          <div className={styles.stayDetails}>
            {checkInDate && checkOutDate
              ? `${getDateFormat(checkInDate, DateFormat.SHORT_WEEKDAY_MONTH_DAY)} - ${getDateFormat(checkOutDate, DateFormat.SHORT_WEEKDAY_MONTH_DAY)}`
              : "—"}
          </div>
          <div className={styles.stayDetails}>
            {pluralize({
              length: stayNights || 0,
              singular: "Night",
              plural: "Nights",
              showCount: true,
            })}
          </div>
        </div>
        <div className={styles.guestCounts}>
          <div className={styles.countText}>
            For{" "}
            {pluralize({
              length: totalGuests || 0,
              singular: "Guest",
              plural: "Guests",
              showCount: true,
            })}
          </div>
        </div>
      </div>
      <div className="flex flex-col lg:flex-row justify-between">
        <div>
          <BookingUnits units={units} />
        </div>
        <div className="flex flex-col gap-4">
          <div>
            <Image
              src="/images/aoap-map-image.webp"
              alt="AOAP map image"
              width={100}
              height={100}
              className="w-full h-full md:h-55 md:w-65"
            />
          </div>
          <div className="flex flex-col gap-3 p-4 bg-white">
            <ContactDetailRow
              Icon={MapPin}
              text={CONTACT_INFO.address.full}
              onClick={() => {
                handleContactAction(
                  ContactAction.Redirection,
                  `${AOAP_MAP_LINK}`
                );
              }}
            />
            <ContactDetailRow
              Icon={MailIcon}
              text={CONTACT_INFO.email}
              onClick={() =>
                handleContactAction(
                  ContactAction.Email,
                  `tel:${CONTACT_INFO.email}`
                )
              }
            />
            <ContactDetailRow
              Icon={Phone}
              text={CONTACT_INFO.phone.display}
              onClick={() =>
                handleContactAction(
                  ContactAction.Call,
                  `tel:${CONTACT_INFO.phone.display}`
                )
              }
            />
          </div>
          <div
            className={
              "flex gap-2 text-lg text-[var(--brand-orange)] cursor-pointer hover:text-[var(--brand-orange-200)]"
            }
            onClick={() => {
              window.open(AOAP_MAP_LINK, "_blank", "noopener,noreferrer");
            }}
          >
            <h4 className="pl-4">Get Directions</h4>
            <MoveRight className="size-6" />
          </div>
        </div>
      </div>
    </div>
  );
}
