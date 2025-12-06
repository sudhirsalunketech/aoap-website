"use client";

import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useState } from "react";
import { Range, getTrackBackground } from "react-range";

type FiltersPopupProps = {
  children: React.ReactNode;
  onApply?: (filters: FilterState) => void;
};

export type FilterState = {
  stayTypes: string[];
  priceRange: [number, number];
  bedrooms: number | null;
  beds: number | null;
  bathrooms: number | null;
  amenities: string[];
};

const STAY_TYPES = [
  "Duplex Cabins",
  "Dry Cabins",
  "Lakehouse Cabin",
  "Family Cabins",
  "Trackside Cabins",
  "Luxury One Bedroom",
];

const AMENITIES = [
  {
    id: "air-conditioning",
    label: "Air Conditioning",
    icon: "/icons/air-conditioning.svg",
  },
  { id: "electricity", label: "Electricity", icon: "/icons/power-cable.svg" },
  { id: "heat", label: "Heat", icon: "/icons/thermometer.svg" },
  { id: "wifi", label: "WiFi", icon: "/icons/wifi-rounded-border.svg" },
  { id: "ceiling-fan", label: "Ceiling Fan", icon: "/icons/fan.svg" },
  { id: "king-size-bed", label: "King Size Bed", icon: "/icons/bed.svg" },
];

const MIN_PRICE = 0;
const MAX_PRICE = 10000;
const STEP = 100;

export default function FiltersPopup({ children, onApply }: FiltersPopupProps) {
  const [open, setOpen] = useState(false);
  const [stayTypes, setStayTypes] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([1000, 10000]);
  const [bedrooms, setBedrooms] = useState<number | null>(null);
  const [beds, setBeds] = useState<number | null>(null);
  const [bathrooms, setBathrooms] = useState<number | null>(null);
  const [amenities, setAmenities] = useState<string[]>([]);

  const handleStayTypeToggle = (type: string) => {
    setStayTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleAmenityToggle = (amenityId: string) => {
    setAmenities((prev) =>
      prev.includes(amenityId)
        ? prev.filter((a) => a !== amenityId)
        : [...prev, amenityId]
    );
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
  };

  const handleApply = () => {
    const filters: FilterState = {
      stayTypes,
      priceRange,
      bedrooms,
      beds,
      bathrooms,
      amenities,
    };
    onApply?.(filters);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="max-w-[500px] w-full max-h-[85vh] h-auto overflow-y-auto p-0 bg-white rounded-[1.875rem] border-0 shadow-lg [&>button]:hidden">
        <div className="px-5 pb-4">
          {/* Header */}
          <div className="relative flex items-center justify-center py-2.5">
            <h2 className="filter-popup-title">Filters</h2>
            <button
              onClick={() => setOpen(false)}
              className="absolute right-0 top-1/2 -translate-y-1/2 p-2 hover:opacity-70 transition-opacity"
              aria-label="Close filters"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 6L6 18M6 6L18 18"
                  stroke="#000"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>

          <div className="space-y-4 pb-2">
            {/* Type of Stay */}
            <div>
              <h3 className="filter-section-title">Type of Stay</h3>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {STAY_TYPES.map((type) => {
                  const isSelected = stayTypes.includes(type);
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handleStayTypeToggle(type)}
                      className={cn(
                        "filter-pill",
                        isSelected
                          ? "filter-pill-selected"
                          : "filter-pill-unselected"
                      )}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <h3 className="filter-section-title">Price Range</h3>
              <p className="filter-price-subtitle">
                Trip price, includes all fees
              </p>
              <div className="mt-2">
                <Range
                  values={priceRange}
                  step={STEP}
                  min={MIN_PRICE}
                  max={MAX_PRICE}
                  onChange={(values) => setPriceRange([values[0], values[1]])}
                  renderTrack={({ props, children }) => (
                    <div
                      {...props}
                      className="h-2 w-full rounded-full"
                      style={{
                        ...props.style,
                        background: getTrackBackground({
                          values: priceRange,
                          colors: ["#E2E2E2", "#F5A039", "#E2E2E2"],
                          min: MIN_PRICE,
                          max: MAX_PRICE,
                        }),
                      }}
                    >
                      {children}
                    </div>
                  )}
                  renderThumb={({ props }) => (
                    <div
                      {...props}
                      className="h-5 w-5 rounded-full bg-white border-2 border-[#F5A039] shadow-md focus:outline-none focus:ring-2 focus:ring-[#F5A039] focus:ring-offset-2"
                      style={{
                        ...props.style,
                      }}
                    />
                  )}
                />
                <div className="flex justify-between mt-3 gap-3">
                  <div className="flex-1">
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
                  <div className="flex-1">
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
            </div>

            {/* Stay and Beds */}
            <div>
              <h3 className="filter-section-title">Stay and Beds</h3>
              <div className="space-y-2.5 mt-1.5">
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
                        className="filter-counter-button"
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
                        className="filter-counter-button"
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
            </div>

            {/* Amenities */}
            <div>
              <h3 className="filter-section-title">Amenities</h3>
              <div className="flex flex-wrap gap-1.5 mt-1.5">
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
            </div>
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="px-5 pb-4 pt-3 flex justify-between gap-3">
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
          >
            Apply
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.5 15L12.5 10L7.5 5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
