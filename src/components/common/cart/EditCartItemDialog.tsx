"use client";

import Image from "next/image";
import { isAxiosError } from "axios";
import {
  Dispatch,
  SetStateAction,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { DayPicker } from "react-day-picker";

import { Dialog, DialogTitle, DialogContent } from "@/components/ui/dialog";
import calendarStyles from "@/components/ui/styles/BookingCalendar.module.scss";
import styles from "@/components/common/styles/BookNowPopup.module.scss";
import { ShoppingCart } from "@/components/icons/ShoppingCart";
import { CounterTipButton } from "@/components/common/CounterTipButton";
import { CounterInput } from "@/components/common/CounterInput";
import { BookingCalendarMonthCaption } from "@/components/ui/BookingCalendar";
import { CommonPopover } from "@/components/common/CommonPopover";
import CalendarDaysIcon from "@/components/icons/CalendarDaysIcon";
import { Button } from "@/components/ui/Button";
import LoadingSpinner from "@/components/common/LoadingSpinner";

import {
  BookingModalCounter,
  CartGuestAttribute,
  CartItem,
} from "@/types/cart";
import editStyles from "./EditCartItemDialog.module.scss";
import {
  cn,
  debugLog,
  getDateFormat,
  getDateRangeInWords,
  getTodaysDate,
  pluralize,
} from "@/lib/utils";
import { useMobile } from "@/hooks/useMobile";
import { MAP_PIN_IMAGES } from "@/constants/mapPinImages";
import {
  BulkProductPricingParams,
  fetchBulkProductPricing,
  Unit,
} from "@/lib/api/catalogs";
import { ButtonVariant, RequiredDateRange } from "@/types/common";
import { DateFormat } from "@/types/utils";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  selectCartItems,
  selectCartLoading,
  selectCartSummary,
} from "@/store/features/cartSlice";
import showToast from "@/lib/toast";
import { selectConfigValue } from "@/store/features/configSlice";
import { CONFIG_KEYS } from "@/constants/configKeys";
import { handleCartItemUpdate } from "@/lib/utils/cart";
import { DEFAULT_ERROR_MESSAGE } from "@/constants/common";

type EditCartItemDialogProps = {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  cartItem: CartItem | null;
  setCartItem: Dispatch<SetStateAction<CartItem | null>>;
};

export function EditCartItemDialog({
  isOpen,
  setIsOpen,
  cartItem,
  setCartItem,
}: EditCartItemDialogProps) {
  const isMobile = useMobile();
  const dispatch = useAppDispatch();
  const summary = useAppSelector(selectCartSummary);
  const [counterCounts, setCounterCounts] = useState<BookingModalCounter>({
    adult: 1,
    child: 0,
    pet: 0,
  });
  const isCartLoading = useAppSelector(selectCartLoading);
  const maxPets = Number(
    useAppSelector((state) => selectConfigValue(state, CONFIG_KEYS.MAX_PETS))
  );
  const cartItems = useAppSelector(selectCartItems) as CartItem[];

  const cartItemUnitMap = useMemo(
    () => new Map(cartItems.map((item) => [item.unitId, item])),
    [cartItems]
  );

  const title = cartItem?.productName || "Title unavailable";
  const selectedUnitId = cartItem?.unitId;
  const adultCount = counterCounts.adult || 0;
  const childCount = counterCounts.child;
  const itemStart = cartItem?.startDate;
  const itemEnd = cartItem?.endDate;
  const today = getTodaysDate();

  const [bookingDateRange, setBookingDateRange] = useState<RequiredDateRange>();
  const [inputDateRange, setInputDateRange] = useState<RequiredDateRange>();
  const [units, setUnits] = useState<Unit[]>([]);
  const [maxGuests, setMaxGuests] = useState<number>(1);
  const [isListingLoading, setIsListingLoading] = useState<boolean>(true);

  const setCount = (addFor: CartGuestAttribute) => {
    let currAdultCount = counterCounts.adult || 0;
    let currChildCount = counterCounts.child || 0;
    let currPetCount = counterCounts.pet || 0;

    if (addFor.adult !== undefined) {
      currAdultCount = addFor.adult;
    }
    if (addFor.child !== undefined) {
      currChildCount = addFor.child;
    }
    if (addFor.pet !== undefined) {
      currPetCount = addFor.pet;
    }

    if (cartItem?.productCode) {
      setCounterCounts({
        adult: currAdultCount,
        child: currChildCount,
        pet: currPetCount,
      });
    }
  };

  const handleSelectCabin = (unit: Unit) => {
    if (cartItem?.productCode) {
      setCartItem({
        ...cartItem,
        unitId: unit.unitId,
        unitName: unit.name,
        unitCode: unit.unitCode,
      });
    }
  };

  const handleUpdate = async () => {
    const response = await handleCartItemUpdate(
      cartItem,
      counterCounts,
      dispatch,
      bookingDateRange
    );
    if (response?.meta?.requestStatus === "fulfilled") {
      showToast.success("Success", "Cart Item updated");
      setIsOpen(false);
    } else {
      showToast.error("Error", DEFAULT_ERROR_MESSAGE);
      resetCounter();
    }
  };

  const fetchUnits = useCallback(async () => {
    setIsListingLoading(true);
    if (!bookingDateRange || !cartItem?.productCode) {
      return;
    }
    try {
      const params: BulkProductPricingParams = {
        startDate: getDateFormat(
          bookingDateRange.from,
          DateFormat.DATE_IN_YYYY_MM_DD
        ),
        endDate: getDateFormat(
          bookingDateRange.to,
          DateFormat.DATE_IN_YYYY_MM_DD
        ),
        numberOfGuests: summary?.totalGuests || 1,
        productCodes: [cartItem?.productCode ?? ""],
      };

      const response = await fetchBulkProductPricing(params);

      if (response.data) {
        response.data.forEach((product) => {
          if (product.catalogProduct?.units) {
            setUnits(product.catalogProduct.units);
          }
          const maxGuests = product?.catalogProduct?.attributes?.people;
          if (maxGuests) {
            setMaxGuests(maxGuests);
          }
        });
      }
    } catch (e) {
      let message = "Failed to fetch units.";

      if (isAxiosError(e) && e.response?.data?.message) {
        message = e.response?.data?.message;
      }

      showToast.error("Error", message);
      debugLog.error(e);
    } finally {
      setIsListingLoading(false);
    }
  }, [bookingDateRange, cartItem?.productCode, summary?.totalGuests]);

  const resetCounter = useCallback(() => {
    setCounterCounts({
      adult: cartItem?.attribute?.adult || 1,
      child: cartItem?.attribute?.child || 0,
      pet: cartItem?.attribute?.pet || 0,
    });
  }, [cartItem]);

  const canIncreaseGuests = adultCount + childCount < maxGuests;

  useEffect(() => {
    if (isOpen) {
      fetchUnits();
    }
  }, [fetchUnits, isOpen]);

  useEffect(() => {
    if (itemStart && itemEnd) {
      const itemStartDate = new Date(itemStart);
      const itemEndDate = new Date(itemEnd);
      setBookingDateRange({
        from: itemStartDate,
        to: itemEndDate,
      });
      setInputDateRange({
        from: itemStartDate,
        to: itemEndDate,
      });
    }
  }, [itemStart, itemEnd]);

  useEffect(() => {
    resetCounter();
  }, [resetCounter]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent
        className={`w-19/20 lg:min-w-170 px-0 pb-0 ${editStyles.dialogContent} shadow-0 pt-12 lg:pt-0`}
      >
        <DialogTitle className={styles.bookNowTitle}>
          {cartItem?.productName || "Title unavailable"}
          <p className={styles.selectAccommodation}>Edit Accommodation</p>
        </DialogTitle>
        <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-6 pb-4">
          {/* Guest Selection */}
          <div>
            <div className={styles.guestHeader}>
              <span className={styles.locationHeaderText}>
                Location of {cartItem?.productName || "N/A"}
              </span>
            </div>
            <div className={styles.mapContainer}>
              <Image
                src="/images/maps-and-directions-images/map-enhanced.png"
                alt="Location Map"
                fill
                className="object-cover"
              />
              <div
                className={cn(
                  styles.cabinAreaPinWrap,
                  isMobile
                    ? styles.cabinAreaPinWrapMobile
                    : styles.cabinAreaPinWrapDesktop
                )}
              >
                <Button
                  type="button"
                  variant={ButtonVariant.NONE}
                  className={`${styles.cabinAreaPinTrigger} inline`}
                  aria-label={`Select ${title}`}
                >
                  <div className={styles.cabinAreaPinImage}>
                    {MAP_PIN_IMAGES.CABINS[0] && (
                      <Image
                        src={MAP_PIN_IMAGES.CABINS[0]}
                        alt={title}
                        fill
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className={styles.cabinAreaPinLine} />
                  <div className={styles.cabinAreaPinLabel}>{title}</div>
                </Button>
              </div>
            </div>
          </div>

          {isCartLoading || isListingLoading ? (
            <LoadingSpinner message="Loading Units..." />
          ) : (
            <>
              <div className="my-4 relative">
                <div className={styles.guestHeader}>
                  <span className={styles.locationHeaderText}>
                    Select Date Preference
                  </span>
                </div>
                <div className="flex items-end justify-between gap-2 flex-col lg:flex-row">
                  <div className="w-full lg:w-auto">
                    <label className="mb-1 inline-block">
                      Stay Dates<span className="text-(--error-red)">*</span>
                    </label>
                    <CommonPopover
                      triggerProps={{ asChild: true }}
                      trigger={
                        <Button
                          variant={ButtonVariant.OUTLINE}
                          className="rounded-lg border-border justify-between w-full lg:min-w-xs"
                        >
                          {!bookingDateRange?.from && !bookingDateRange?.to
                            ? "Select A Date"
                            : getDateRangeInWords(
                                bookingDateRange?.from,
                                bookingDateRange?.to
                              )}
                          <CalendarDaysIcon className="size-5" />
                        </Button>
                      }
                      contentClassName="rounded-4xl"
                    >
                      <div className="p-5 flex justify-center overflow-x-visible">
                        <DayPicker
                          mode="range"
                          selected={inputDateRange}
                          onSelect={(inputDateRange) => {
                            if (
                              inputDateRange &&
                              inputDateRange.from &&
                              inputDateRange.to
                            ) {
                              setInputDateRange({
                                from: inputDateRange.from,
                                to: inputDateRange.to,
                              });
                            }
                          }}
                          numberOfMonths={2}
                          disabled={{ before: today }}
                          defaultMonth={bookingDateRange?.from || today}
                          weekStartsOn={1}
                          formatters={{
                            formatWeekdayName: (date: Date) =>
                              getDateFormat(date, DateFormat.WEEKDAY_IN_WORDS),
                          }}
                          className={calendarStyles.dayPicker}
                          hideNavigation
                          components={{
                            MonthCaption: BookingCalendarMonthCaption,
                          }}
                        />
                      </div>{" "}
                    </CommonPopover>
                  </div>

                  <Button
                    onClick={() => setBookingDateRange(inputDateRange)}
                    className="w-full lg:w-auto"
                  >
                    Check Availability
                  </Button>
                </div>
              </div>

              {/* Location Map */}
              <div>
                <div className={styles.guestHeader}>
                  <span className={styles.guestHeaderText}>
                    {pluralize({
                      length: units.length,
                      singular: "Available Location",
                      plural: "Available Locations",
                      showCount: true,
                    })}
                  </span>
                  <span className={styles.maxPeopleText}>
                    (Maximum&nbsp;
                    {pluralize({
                      length: maxGuests,
                      singular: "Guest",
                      plural: "Guests",
                      showCount: true,
                    })}
                    )
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 items-start gap-3 md:grid-cols-3">
                {units?.length === 0 ? (
                  <div className={styles.noCabinsEmptyState}>
                    <p className={styles.noCabinsTitle}>No cabins available</p>
                    <p className={styles.noCabinsDescription}>
                      We could not load any bookable units for this property.
                      Try again later or pick another listing.
                    </p>
                  </div>
                ) : (
                  units?.map((unit) => {
                    const isSelected = selectedUnitId == unit.unitId;
                    const inCart =
                      unit.unitId !== cartItem?.unitId &&
                      cartItemUnitMap.has(unit.unitId);
                    const isDisabled = unit.booked || inCart;

                    return (
                      <div
                        key={unit.unitId}
                        className={cn(
                          "self-start rounded-lg border border-gray-300 bg-white p-2",
                          isDisabled &&
                            "cursor-not-allowed border-gray-300 bg-gray-100 opacity-60",
                          !isDisabled &&
                            isSelected &&
                            "border-(--brand-orange) bg-(--light-orange-100)"
                        )}
                      >
                        <Button
                          type="button"
                          variant={ButtonVariant.NONE}
                          disabled={isDisabled}
                          onClick={() => {
                            if (!isDisabled) {
                              handleSelectCabin(unit);
                            }
                          }}
                          className={cn(
                            "w-full px-2 pb-3 pt-2 text-left cursor-pointer flex-col",
                            isDisabled && "cursor-not-allowed opacity-60"
                          )}
                          aria-expanded={isSelected}
                        >
                          <div className="w-full">
                            <div className="flex items-center justify-center gap-2">
                              <p className="text-center text-xl font-medium leading-none text-black">
                                Cabin
                              </p>
                              {inCart && <ShoppingCart />}
                            </div>

                            <p className="mt-2 text-center text-lg font-medium leading-none text-black">
                              {unit.name}
                            </p>
                          </div>

                          {isSelected && !isDisabled && (
                            <div className="mt-3 h-0.5 w-full bg-[var(--brand-orange)]" />
                          )}
                        </Button>
                        {isSelected && (
                          <div className={styles.guestCounters}>
                            <div className="flex items-center justify-between">
                              <span className={styles.guestLabel}>Adults</span>
                              <div className="flex items-center gap-3">
                                <CounterInput
                                  minValue={1}
                                  canIncrement={canIncreaseGuests}
                                  count={adultCount}
                                  setCount={(count) => {
                                    setCount({ adult: count });
                                  }}
                                  label=""
                                />
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className={styles.guestLabel}>
                                Children
                              </span>
                              <div className="flex items-center gap-3">
                                <CounterInput
                                  minValue={0}
                                  canIncrement={canIncreaseGuests}
                                  count={childCount}
                                  setCount={(count) => {
                                    setCount({ child: count });
                                  }}
                                  label=""
                                />
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className={styles.guestLabel}>Pets</span>
                              <div className="flex items-center gap-3">
                                <CounterInput
                                  minValue={0}
                                  count={counterCounts.pet}
                                  canIncrement={counterCounts.pet < maxPets}
                                  setCount={(count) => {
                                    setCount({ pet: count });
                                  }}
                                  label=""
                                />
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </>
          )}
        </div>
        <div className="flex shrink-0 justify-between gap-3 border-t px-5 pb-4 pt-4 shadow-md">
          <Button
            type="button"
            onClick={() => setIsOpen(false)}
            variant={ButtonVariant.OUTLINE}
            className="border-border"
          >
            Cancel
          </Button>
          <CounterTipButton
            type="button"
            onClick={handleUpdate}
            disabledReason={isCartLoading ? "Updating..." : undefined}
            className={cn(
              "filter-apply-button"
              // !canBook && "opacity-50 cursor-not-allowed"
            )}
          >
            <span>Update</span>
            <div className="filter-apply-button-icon">
              <Image
                src="/icons/orange-circle-arrow.svg"
                alt="Arrow in circle"
                width={28}
                height={28}
                className="w-7 h-7"
                unoptimized
              />
            </div>
          </CounterTipButton>
        </div>
      </DialogContent>
    </Dialog>
  );
}
