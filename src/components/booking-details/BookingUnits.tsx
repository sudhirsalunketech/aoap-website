// Components
import styles from "@/app/[locale]/booking-details/page.module.scss";

// Utils / Constants / Types
import {
  DEFAULT_CHECK_IN_TIME,
  DEFAULT_CHECK_OUT_TIME,
} from "@/constants/bookingDateContent";
import { cn, getDateFormat, pluralize } from "@/lib/utils";
import type { BookingConfirmationUnit } from "@/types/booking-details";
import { DateFormat } from "@/types/utils";

type BookingUnitsProps = {
  units: BookingConfirmationUnit[];
};

export default function BookingUnits({ units }: BookingUnitsProps) {
  return (
    <>
      {units.map((item, index) => {
        const night = item.rateSnapshot?.stayNight ?? 0;
        const day = night + 1;
        const adult = item.attribute?.adult ?? item.guestsCount ?? 0;
        const children = item.attribute?.child ?? 0;

        let checkInTime = getDateFormat(
          item.policySnapshot?.checkInTime ?? "",
          DateFormat.TIME_IN_12_HOURS
        );
        let checkOutTime = getDateFormat(
          item.policySnapshot?.checkOutTime ?? "",
          DateFormat.TIME_IN_12_HOURS
        );
        if (!checkInTime || checkInTime === "N/A") {
          checkInTime = DEFAULT_CHECK_IN_TIME;
        }
        if (!checkOutTime || checkOutTime === "N/A") {
          checkOutTime = DEFAULT_CHECK_OUT_TIME;
        }
        return (
          <div
            key={item.bookingUnitId ?? item.unitId ?? `unit-${index}`}
            className={styles.guestAccomadationWrapper}
          >
            <div
              className={cn(
                styles.accomadationImage,
                "object-cover object-center max-sm:!h-68"
              )}
              style={{
                backgroundImage: item.productImages?.[0]?.url
                  ? `url(${item.productImages[0].url})`
                  : undefined,
              }}
            >
              <div className={styles.allInclusive}>
                <div className={styles.inclusiveTxt}>
                  All <br /> Inclusive
                </div>
              </div>
            </div>
            <div className={styles.accomadationDetails}>
              <div className={styles.detailHeader}>
                {item.product?.name || "Accommodation"}
              </div>
              <div className={styles.groupWrapper}>
                <span
                  className={cn(
                    styles.actionBtnIcon,
                    "material-symbols-outlined"
                  )}
                >
                  groups_2
                </span>
                <span className={styles.guestTxt}>
                  Booked for {item.guestsCount || 0}{" "}
                  {(item.guestsCount || 0) === 1 ? "Guest" : "Guests"}
                </span>
              </div>
              <div className={styles.durationWrapper}>
                <span
                  className={cn(
                    styles.calendarIcon,
                    "material-symbols-outlined"
                  )}
                >
                  calendar_month
                </span>
                <span className={styles.durationText}>
                  {pluralize({
                    length: night || 0,
                    singular: "Night",
                    plural: "Nights",
                    showCount: true,
                  })}{" "}
                  |{" "}
                  {pluralize({
                    length: day || 0,
                    singular: "Day",
                    plural: "Days",
                    showCount: true,
                  })}
                </span>
              </div>

              <div className={styles.checkInDetailsWrapper}>
                <div className={styles.checkInDetails}>
                  <span className={styles.checkInLabel}>Check IN</span>
                  <span className={styles.checkInAppliedText}>
                    {getDateFormat(
                      item.startDate,
                      DateFormat.SHORT_WEEKDAY_MONTH_DAY_YEAR
                    )}{" "}
                    | {checkInTime}
                  </span>
                </div>
                <div className={styles.checkInDetails}>
                  <span className={styles.checkInLabel}>Check out</span>
                  <span className={styles.checkInAppliedText}>
                    {getDateFormat(
                      item.endDate,
                      DateFormat.SHORT_WEEKDAY_MONTH_DAY_YEAR
                    )}{" "}
                    | {checkOutTime}
                  </span>
                </div>
                <div className={styles.checkInDetails}>
                  <span className={styles.checkInLabel}>GUESTS</span>
                  <span
                    className={cn(styles.checkInAppliedText, styles.greyText)}
                  >
                    {pluralize({
                      length: adult || 0,
                      singular: "Adult",
                      plural: "Adults",
                      showCount: true,
                    })}{" "}
                    | {""}
                    {pluralize({
                      length: children,
                      singular: "Child",
                      plural: "Children",
                      showCount: true,
                    })}
                  </span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}
