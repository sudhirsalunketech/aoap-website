"use client";

import {
  Dialog,
  DialogContent,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useMobile } from "@/hooks/useMobile";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Range, getTrackBackground } from "react-range";
import Checkbox from "./form-fields/Checkbox";
import styles from "./styles/FiltersPopup.module.scss";

type FiltersPopupProps = {
  children: React.ReactNode;
  onApply?: (filters: FilterState) => void;
};

export type FilterState = {
  productCodes: string[];
  priceRange: [number, number];
  bedrooms: number | null;
  beds: number | null;
  bathrooms: number | null;
  amenityIds: number[];
};

// TODO: Verify productCode values with backend
const STAY_TYPES = [
  { label: "Duplex Cabins", productCode: "CABINS_DUP_FEN" },
  { label: "Dry Cabins", productCode: "CABINS_DRY" },
  { label: "Lakehouse Cabin", productCode: "CABINS_LAKEHOUSE" },
  { label: "Family Cabins", productCode: "CABINS_FAMILY" },
  { label: "Trackside Cabins", productCode: "CABINS_TRACKSIDE" },
  { label: "Luxury One Bedroom", productCode: "CABINS_LUXURY_1BR" },
];

// TODO: Verify amenityId values with backend
const AMENITIES = [
  {
    id: "air-conditioning",
    amenityId: 5,
    label: "Air Conditioning",
    icon: "/icons/air-conditioning.svg",
  },
  {
    id: "electricity",
    amenityId: 6,
    label: "Electricity",
    icon: "/icons/power-cable.svg",
  },
  {
    id: "heat",
    amenityId: 7,
    label: "Heat",
    icon: "/icons/thermometer.svg",
  },
  {
    id: "wifi",
    amenityId: 8,
    label: "WiFi",
    icon: "/icons/wifi-rounded-border.svg",
  },
  {
    id: "ceiling-fan",
    amenityId: 9,
    label: "Ceiling Fan",
    icon: "/icons/fan.svg",
  },
  {
    id: "king-size-bed",
    amenityId: 10,
    label: "King Size Bed",
    icon: "/icons/bed.svg",
  },
];

const CABIN_VIEWS = [
  { id: "track-side", label: "Track Side" },
  { id: "lake-view", label: "Lake View" },
  { id: "trail-view", label: "Trail View" },
];

const MIN_PRICE = 0;
const MAX_PRICE = 10000;
const STEP = 100;

export default function FiltersPopup({ children, onApply }: FiltersPopupProps) {
  const isMobile = useMobile();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [open, setOpen] = useState(false);

  // Initialize state from URL search params
  const urlProductCodes = searchParams.getAll("productCodes");
  const urlAmenityIds = searchParams
    .getAll("amenityIds")
    .map(Number)
    .filter(Boolean);
  const urlMinPrice = searchParams.get("minPrice");
  const urlMaxPrice = searchParams.get("maxPrice");
  const urlBedrooms = searchParams.get("noOfBedrooms");
  const urlBeds = searchParams.get("noOfBeds");
  const urlBathrooms = searchParams.get("noOfBathrooms");

  const [stayTypes, setStayTypes] = useState<string[]>(urlProductCodes);
  const [priceRange, setPriceRange] = useState<[number, number]>([
    urlMinPrice ? parseInt(urlMinPrice, 10) : MIN_PRICE,
    urlMaxPrice ? parseInt(urlMaxPrice, 10) : MAX_PRICE,
  ]);
  const [bedrooms, setBedrooms] = useState<number | null>(
    urlBedrooms ? parseInt(urlBedrooms, 10) : null
  );
  const [beds, setBeds] = useState<number | null>(
    urlBeds ? parseInt(urlBeds, 10) : null
  );
  const [bathrooms, setBathrooms] = useState<number | null>(
    urlBathrooms ? parseInt(urlBathrooms, 10) : null
  );
  const [amenities, setAmenities] = useState<string[]>(
    urlAmenityIds
      .map((id) => {
        const match = AMENITIES.find((a) => a.amenityId === id);
        return match?.id ?? "";
      })
      .filter(Boolean)
  );
  const [cabinViews, setCabinViews] = useState<string[]>([]);
  const [isApplyHovered, setIsApplyHovered] = useState(false);
  const [stepFreeAccess, setStepFreeAccess] = useState(false);
  const [disabilityParking, setDisabilityParking] = useState(false);
  const [wideEntrance, setWideEntrance] = useState(false);

  // Keep filter UI in sync when URL changes (e.g. after Apply or Clear all)
  useEffect(() => {
    setStayTypes(searchParams.getAll("productCodes"));
    setPriceRange([
      urlMinPrice ? parseInt(urlMinPrice, 10) : MIN_PRICE,
      urlMaxPrice ? parseInt(urlMaxPrice, 10) : MAX_PRICE,
    ]);
    setBedrooms(urlBedrooms ? parseInt(urlBedrooms, 10) : null);
    setBeds(urlBeds ? parseInt(urlBeds, 10) : null);
    setBathrooms(urlBathrooms ? parseInt(urlBathrooms, 10) : null);
    setAmenities(
      searchParams
        .getAll("amenityIds")
        .map(Number)
        .filter(Boolean)
        .map((id) => AMENITIES.find((a) => a.amenityId === id)?.id ?? "")
        .filter(Boolean)
    );
  }, [
    searchParams,
    urlMinPrice,
    urlMaxPrice,
    urlBedrooms,
    urlBeds,
    urlBathrooms,
  ]);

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

  const handleCounterChange = (
    value: number | null,
    setter: (value: number | null) => void
  ) => {
    if (value === null) {
      setter(1);
    } else if (value >= 20) {
      setter(null); // Back to "Any"
    } else {
      setter(value + 1);
    }
  };

  const handleCounterDecrement = (
    value: number | null,
    setter: (value: number | null) => void
  ) => {
    if (value === null || value <= 1) {
      setter(null); // Back to "Any"
    } else {
      setter(value - 1);
    }
  };

  const handleClearAll = () => {
    setStayTypes([]);
    setPriceRange([MIN_PRICE, MAX_PRICE]);
    setBedrooms(null);
    setBeds(null);
    setBathrooms(null);
    setAmenities([]);
    setCabinViews([]);
    setStepFreeAccess(false);
    setDisabilityParking(false);
    setWideEntrance(false);

    // Remove filter params from URL, keep booking params
    const params = new URLSearchParams(searchParams.toString());
    params.delete("productCodes");
    params.delete("amenityIds");
    params.delete("minPrice");
    params.delete("maxPrice");
    params.delete("noOfBedrooms");
    params.delete("noOfBeds");
    params.delete("noOfBathrooms");
    router.push(`/listings?${params.toString()}`, { scroll: false });
    setOpen(false);
  };

  const buildFilterUrl = (filters: FilterState): string => {
    const params = new URLSearchParams(searchParams.toString());

    // Remove existing filter params
    params.delete("productCodes");
    params.delete("amenityIds");
    params.delete("minPrice");
    params.delete("maxPrice");
    params.delete("noOfBedrooms");
    params.delete("noOfBeds");
    params.delete("noOfBathrooms");

    // Add new filter params (only if they have non-default values)
    filters.productCodes.forEach((code) => params.append("productCodes", code));

    filters.amenityIds.forEach((id) =>
      params.append("amenityIds", id.toString())
    );

    if (filters.priceRange[0] > MIN_PRICE)
      params.set("minPrice", filters.priceRange[0].toString());
    if (filters.priceRange[1] < MAX_PRICE)
      params.set("maxPrice", filters.priceRange[1].toString());

    if (filters.bedrooms != null)
      params.set("noOfBedrooms", filters.bedrooms.toString());
    if (filters.beds != null) params.set("noOfBeds", filters.beds.toString());
    if (filters.bathrooms != null)
      params.set("noOfBathrooms", filters.bathrooms.toString());

    return `/listings?${params.toString()}`;
  };

  const handleApply = () => {
    const selectedAmenityIds = amenities
      .map((id) => AMENITIES.find((a) => a.id === id)?.amenityId)
      .filter((id): id is number => id != null);

    const filters: FilterState = {
      productCodes: stayTypes,
      priceRange,
      bedrooms,
      beds,
      bathrooms,
      amenityIds: selectedAmenityIds,
    };

    onApply?.(filters);
    router.push(buildFilterUrl(filters), { scroll: false });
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
                {STAY_TYPES.map((type) => {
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
                  step={STEP}
                  min={MIN_PRICE}
                  max={MAX_PRICE}
                  onChange={(values) => setPriceRange([values[0], values[1]])}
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
                          min: MIN_PRICE,
                          max: MAX_PRICE,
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
                  <div className="w-[140px]">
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
                            MIN_PRICE,
                            Math.min(
                              MAX_PRICE,
                              parseInt(e.target.value) || MIN_PRICE
                            )
                          );
                          setPriceRange([value, priceRange[1]]);
                        }}
                        className="w-full pl-7 pr-3 py-2 border border-[#E2E2E2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F5A039]"
                      />
                    </div>
                  </div>
                  <div className="w-[140px]">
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
                              MAX_PRICE,
                              parseInt(e.target.value) || MAX_PRICE
                            )
                          );
                          setPriceRange([priceRange[0], value]);
                        }}
                        className="w-full pl-7 pr-3 py-2 border border-[#E2E2E2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F5A039]"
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
                    setter: setBedrooms,
                  },
                  { label: "No. of Beds", value: beds, setter: setBeds },
                  {
                    label: "No. of Bathrooms",
                    value: bathrooms,
                    setter: setBathrooms,
                  },
                ].map(({ label, value, setter }) => (
                  <div
                    key={label}
                    className="flex items-center justify-between filter-counter-row"
                  >
                    <span className="filter-counter-label">{label}</span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleCounterDecrement(value, setter)}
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
                        onClick={() => handleCounterChange(value, setter)}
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
                {AMENITIES.map((amenity) => {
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
                {CABIN_VIEWS.map((view) => {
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
