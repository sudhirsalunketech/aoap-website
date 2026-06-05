"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { startTransition, useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Range, getTrackBackground } from "react-range";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useMobile } from "@/hooks/useMobile";
import { usePathname, useRouter } from "@/i18n/navigation";
import {
  FILTER_AMENITIES,
  FILTER_CABIN_VIEWS,
  FILTER_MAX_PRICE,
  FILTER_MIN_PRICE,
  FILTER_PRICE_STEP,
  FILTER_STAY_TYPES,
} from "@/lib/constants/filters";
import {
  buildFilterState,
  parseFiltersFromSearchParams,
  writeFiltersToSearchParams,
  type FilterState,
} from "@/lib/filters";
import { cn } from "@/lib/utils";
import { requestListingsRefetch } from "@/store/features/listingsSearchSlice";
import { useAppDispatch } from "@/store/hooks";

import Checkbox from "./form-fields/Checkbox";
import styles from "./styles/FiltersPopup.module.scss";

type FiltersPopupProps = {
  children: React.ReactNode;
  onApply?: (filters: FilterState) => void;
};

export default function FiltersPopup({ children, onApply }: FiltersPopupProps) {
  const isMobile = useMobile();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);
  const isListingsPage = pathname.includes("/listings");

  const initialFromUrl = parseFiltersFromSearchParams(searchParams);

  const [stayTypes, setStayTypes] = useState<string[]>(
    () => initialFromUrl.productCodes
  );
  const [priceRange, setPriceRange] = useState<[number, number]>(
    () => initialFromUrl.priceRange
  );
  const [bedrooms, setBedrooms] = useState<number | null>(
    () => initialFromUrl.bedrooms
  );
  const [beds, setBeds] = useState<number | null>(() => initialFromUrl.beds);

  const [bathrooms, setBathrooms] = useState<number | null>(
    () => initialFromUrl.bathrooms
  );
  const [amenities, setAmenities] = useState<string[]>(
    () => initialFromUrl.amenities
  );
  const [cabinViews, setCabinViews] = useState<string[]>([]);
  const [isApplyHovered, setIsApplyHovered] = useState(false);
  const [stepFreeAccess, setStepFreeAccess] = useState(false);
  const [disabilityParking, setDisabilityParking] = useState(false);
  const [wideEntrance, setWideEntrance] = useState(false);

  const applyFilterStateFromUrl = useCallback(() => {
    const fromUrl = parseFiltersFromSearchParams(searchParams);
    setStayTypes(fromUrl.productCodes);
    setPriceRange(fromUrl.priceRange);
    setBedrooms(fromUrl.bedrooms);
    setBeds(fromUrl.beds);
    setBathrooms(fromUrl.bathrooms);
    setAmenities(fromUrl.amenities);
  }, [searchParams]);

  // When the filter panel opens, load current applied filters from the URL
  useEffect(() => {
    applyFilterStateFromUrl();
  }, [applyFilterStateFromUrl]);

  const applyFiltersToUrl = useCallback(
    (filters: FilterState) => {
      if (!isListingsPage) return;

      const params = writeFiltersToSearchParams(
        new URLSearchParams(searchParams.toString()),
        filters
      );
      const nextQuery = params.toString();
      const currentQuery =
        typeof window !== "undefined"
          ? window.location.search.slice(1)
          : searchParams.toString();

      if (nextQuery !== currentQuery) {
        startTransition(() => {
          router.replace(`${pathname}?${nextQuery}`, { scroll: false });
        });
      }
    },
    [dispatch, isListingsPage, pathname, router, searchParams]
  );

  const clearedFilterState = (): FilterState => ({
    productCodes: [],
    priceRange: [FILTER_MIN_PRICE, FILTER_MAX_PRICE],
    bedrooms: null,
    beds: null,
    bathrooms: null,
    amenityIds: [],
  });

  // Lock body scroll when mobile bottom sheet is open
  useEffect(() => {
    if (isMobile && open) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [isMobile, open]);

  const handleStayTypeToggle = (productCode: string) => {
    setStayTypes((prev) =>
      prev.includes(productCode)
        ? prev.filter((t) => t !== productCode)
        : [...prev, productCode]
    );
  };

  const handleAmenityToggle = (amenityId: string) => {
    setAmenities((prev) =>
      prev.includes(amenityId)
        ? prev.filter((a) => a !== amenityId)
        : [...prev, amenityId]
    );
  };

  const handleCabinViewToggle = (viewId: string) => {
    setCabinViews((prev) =>
      prev.includes(viewId)
        ? prev.filter((a) => a !== viewId)
        : [...prev, viewId]
    );
  };

  const handleAccessibilityToggle = (
    feature: "stepFreeAccess" | "disabilityParking" | "wideEntrance"
  ) => {
    switch (feature) {
      case "stepFreeAccess":
        setStepFreeAccess((prev) => !prev);
        break;
      case "disabilityParking":
        setDisabilityParking((prev) => !prev);
        break;
      case "wideEntrance":
        setWideEntrance((prev) => !prev);
        break;
    }
  };

  const handleBedroomsChange = (value: number | null) => {
    setBedrooms(value);
  };

  const handleBedsChange = (value: number | null) => {
    setBeds(value);
  };

  const handleBathroomsChange = (value: number | null) => {
    setBathrooms(value);
  };

  const handlePriceRangeChange = (range: [number, number]) => {
    setPriceRange(range);
  };

  const handleCounterChange = (
    value: number | null,
    onChange: (value: number | null) => void
  ) => {
    if (value === null) onChange(1);
    else if (value >= 20) onChange(null);
    else onChange(value + 1);
  };

  const handleCounterDecrement = (
    value: number | null,
    onChange: (value: number | null) => void
  ) => {
    if (value === null || value <= 1) onChange(null);
    else onChange(value - 1);
  };

  const handleClearAll = () => {
    const cleared = clearedFilterState();
    setStayTypes([]);
    setPriceRange(cleared.priceRange);
    setBedrooms(null);
    setBeds(null);
    setBathrooms(null);
    setAmenities([]);
    setCabinViews([]);
    setStepFreeAccess(false);
    setDisabilityParking(false);
    setWideEntrance(false);
    applyFiltersToUrl(cleared);
    onApply?.(cleared);
    setOpen(false);
  };

  const handleApply = () => {
    const filters = buildFilterState({
      productCodes: stayTypes,
      priceRange,
      bedrooms,
      beds,
      bathrooms,
      amenities,
    });
    applyFiltersToUrl(filters);
    onApply?.(filters);
    setOpen(false);
  };

  // Shared popup body content
  const popupContent = (
    <>
      <div className="relative">
        {/* Close Button - Top Right */}
        <button
          onClick={() => setOpen(false)}
          className="absolute right-3 -top-5 sm:right-4 sm:top-4 z-50 p-2 hover:opacity-70 transition-opacity"
          aria-label="Close filters"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="14" cy="14" r="13" fill="#F1F1F1" />
            <path
              d="M18 10L10 18"
              stroke="#494745"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            <path
              d="M10 10L18 18"
              stroke="#494745"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </button>

        <div className="">
          {/* Header */}
          <div className="relative flex items-center justify-center pt-6 sm:m-0 mt-8 mb-4">
            <h2 className="filter-popup-title">Filters</h2>
          </div>
          <hr className="popup-hr my-6" />

          {/* <hr className="popup-hr" /> */}
          <div className="space-y-4 min-h-[30vh] max-h-[60vh] overflow-y-auto px-6 pb-4 scrollbar-hide pt-4">
            {/* Type of Stay */}
            <div className="sm:mt-0">
              <h3 className="filter-section-title my-4 ">Type of Stay</h3>
              <div className="flex flex-wrap gap-3 mt-2.5">
                {FILTER_STAY_TYPES.map((type) => {
                  const isSelected = stayTypes.includes(type.productCode);
                  return (
                    <button
                      key={type.productCode}
                      type="button"
                      onClick={() => handleStayTypeToggle(type.productCode)}
                      className={cn(
                        "filter-pill",
                        isSelected
                          ? "filter-pill-selected"
                          : "filter-pill-unselected"
                      )}
                    >
                      {type.label}
                    </button>
                  );
                })}
              </div>
              <hr className="popup-hr my-6" />
            </div>

            {/* Price Range */}
            <div>
              <h3 className="filter-section-title mt-4 mt-2">Price Range</h3>
              <p className="filter-price-subtitle mb-4">
                Trip price, includes all fees
              </p>
              <div className="mt-6">
                <Range
                  values={priceRange}
                  step={FILTER_PRICE_STEP}
                  min={FILTER_MIN_PRICE}
                  max={FILTER_MAX_PRICE}
                  onChange={(values) =>
                    handlePriceRangeChange([values[0], values[1]])
                  }
                  renderTrack={({ props, children }) => (
                    <div
                      {...props}
                      className="w-full rounded-full"
                      style={{
                        ...props.style,
                        height: "2px",
                        background: getTrackBackground({
                          values: priceRange,
                          colors: ["#E2E2E2", "#E48109", "#E2E2E2"],
                          min: FILTER_MIN_PRICE,
                          max: FILTER_MAX_PRICE,
                        }),
                      }}
                    >
                      {children}
                    </div>
                  )}
                  renderThumb={({ props: { key, ...thumbProps } }) => (
                    <div
                      key={key}
                      {...thumbProps}
                      className="rounded-full bg-white border border-[#E2E2E2] focus:outline-none focus:ring-2 focus:ring-[#E48109] focus:ring-offset-2"
                      style={{
                        ...thumbProps.style,
                        width: "1.875rem",
                        height: "1.875rem",
                        aspectRatio: "1/1",
                        filter: "drop-shadow(0 3px 4px rgba(0, 0, 0, 0.16))",
                      }}
                    />
                  )}
                />
                <div className="flex justify-between mt-6 gap-3">
                  <div className="w-35">
                    <label className="filter-input-label">Minimum</label>
                    <div className="relative mt-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600">
                        $
                      </span>
                      <input
                        type="number"
                        value={priceRange[0]}
                        onChange={(e) => {
                          const value = Math.max(
                            FILTER_MIN_PRICE,
                            Math.min(
                              FILTER_MAX_PRICE,
                              parseInt(e.target.value) || FILTER_MIN_PRICE
                            )
                          );
                          handlePriceRangeChange([value, priceRange[1]]);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "+" || e.key === "-") {
                            e.preventDefault();
                          }
                        }}
                        className="w-full pl-7 pr-3 py-2 border border-(--pale-gray) rounded-lg focus:outline-none focus:ring-2 focus:ring-(--brand-orange)"
                      />
                    </div>
                  </div>
                  <div className="w-35">
                    <label className="filter-input-label">Maximum</label>
                    <div className="relative mt-1">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-600">
                        $
                      </span>
                      <input
                        type="number"
                        value={priceRange[1]}
                        onChange={(e) => {
                          const value = Math.max(
                            priceRange[0],
                            Math.min(
                              FILTER_MAX_PRICE,
                              parseInt(e.target.value) || FILTER_MAX_PRICE
                            )
                          );
                          handlePriceRangeChange([priceRange[0], value]);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === "+" || e.key === "-") {
                            e.preventDefault();
                          }
                        }}
                        className="w-full pl-7 pr-3 py-2 border border-(--pale-gray) rounded-lg focus:outline-none focus:ring-2 focus:ring-(--brand-orange)"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <hr className="popup-hr my-6" />
            </div>

            {/* Stay and Beds */}
            <div>
              <h3 className="filter-section-title mb-5">Stay and Beds</h3>
              <div className="space-y-2.5">
                {[
                  {
                    label: "No. of Bedrooms",
                    value: bedrooms,
                    onChange: handleBedroomsChange,
                  },
                  {
                    label: "No. of Beds",
                    value: beds,
                    onChange: handleBedsChange,
                  },
                  {
                    label: "No. of Bathrooms",
                    value: bathrooms,
                    onChange: handleBathroomsChange,
                  },
                ].map(({ label, value, onChange }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between filter-counter-row"
                  >
                    <span className="filter-counter-label">{label}</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleCounterDecrement(value, onChange)}
                        className={styles.counterButton}
                      >
                        <Image
                          src="/icons/minus.svg"
                          alt="Decrease"
                          width={12}
                          height={2}
                          unoptimized
                        />
                      </button>
                      <span className="filter-counter-value">
                        {value === null ? "Any" : value}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCounterChange(value, onChange)}
                        className={styles.counterButton}
                      >
                        <Image
                          src="/icons/plus.svg"
                          alt="Increase"
                          width={14}
                          height={14}
                          unoptimized
                        />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <hr className="popup-hr my-6" />
            </div>

            {/* Amenities */}
            <div>
              <h3 className="filter-section-title">Amenities</h3>
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {FILTER_AMENITIES.map((amenity) => {
                  const isSelected = amenities.includes(amenity.id);
                  return (
                    <button
                      key={amenity.id}
                      type="button"
                      onClick={() => handleAmenityToggle(amenity.id)}
                      className={cn(
                        "filter-pill filter-pill-with-icon",
                        isSelected
                          ? "filter-pill-selected"
                          : "filter-pill-unselected"
                      )}
                    >
                      <Image
                        src={amenity.icon}
                        alt=""
                        width={16}
                        height={16}
                        className="w-4 h-4"
                        unoptimized
                      />
                      <span>{amenity.label}</span>
                    </button>
                  );
                })}
              </div>
              <hr className="popup-hr my-6" />
            </div>

            <div>
              <h3 className="filter-section-title">Cabin View</h3>
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {FILTER_CABIN_VIEWS.map((view) => {
                  const isSelected = cabinViews.includes(view.id);
                  return (
                    <button
                      key={view.id}
                      type="button"
                      onClick={() => handleCabinViewToggle(view.id)}
                      className={cn(
                        "filter-pill filter-pill-with-icon",
                        isSelected
                          ? "filter-pill-selected"
                          : "filter-pill-unselected"
                      )}
                    >
                      <span>{view.label}</span>
                    </button>
                  );
                })}
              </div>
              {/* <hr className="popup-hr my-6" /> */}
            </div>

            {/* <div>
              <h3 className="filter-section-title-small">
                Accessibility Features
              </h3>
              <p className="mt-2 text-0.9">Guest Entrance and Parking</p>
              <div className="mt-2.5 flex flex-col gap-2">
                <Checkbox
                  checked={stepFreeAccess}
                  onChange={() => handleAccessibilityToggle("stepFreeAccess")}
                  label="Step-free access"
                  labelClassName="agreement-label"
                />
                <Checkbox
                  checked={disabilityParking}
                  onChange={() =>
                    handleAccessibilityToggle("disabilityParking")
                  }
                  label="Disability parking spot"
                  labelClassName="agreement-label"
                />
                <Checkbox
                  checked={wideEntrance}
                  onChange={() => handleAccessibilityToggle("wideEntrance")}
                  label="Guest entrance wider than 32 inches(81 cm)"
                  labelClassName="agreement-label"
                />
              </div>
            </div> */}
          </div>
        </div>

        <hr className="popup-hr" />
        {/* Footer Buttons */}
        <div
          className={cn(
            "px-5 pb-4 pt-3 flex justify-between gap-3 shadow-md",
            styles.footerButtons
          )}
        >
          <button
            type="button"
            onClick={handleClearAll}
            className="filter-clear-button"
          >
            Clear all
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="filter-apply-button"
            onMouseEnter={() => setIsApplyHovered(true)}
            onMouseLeave={() => setIsApplyHovered(false)}
          >
            <span>Apply</span>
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
          </button>
        </div>
      </div>
    </>
  );

  // Mobile: custom bottom sheet rendered via portal (same pattern as BookNowPopup)
  if (isMobile) {
    return (
      <>
        <div onClick={() => setOpen(true)}>{children}</div>
        {open &&
          createPortal(
            <div
              className={styles.mobileOverlay}
              onClick={() => setOpen(false)}
            >
              <div
                className={cn(styles.mobileBottomSheet, "rounded-t-[12px]")}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Grunge border image on top */}
                <div className={styles.mobileTopBorder} />
                {popupContent}
              </div>
            </div>,
            document.body
          )}
      </>
    );
  }

  // Desktop: standard Radix Dialog
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-[500px] w-full max-h-[85vh] h-auto p-0 bg-white shadow-lg rounded-xl [&>button]:hidden">
        <DialogTitle className="sr-only">Filters</DialogTitle>
        {popupContent}
      </DialogContent>
    </Dialog>
  );
}
