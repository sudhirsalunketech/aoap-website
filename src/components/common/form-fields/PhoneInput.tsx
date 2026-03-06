"use client";

import { COUNTRIES } from "@/lib/constants/countryCode";
import React, { forwardRef, useEffect, useMemo, useRef, useState } from "react";

type PhoneInputProps = {
  label: string;
  required?: boolean;
  error?: string;
  countryCode: string;
  onCountryCodeChange: (value: string) => void;
  countryCodeOptions?: string[];
  formGroupClassName?: string;
  labelClassName?: string;
  inputWrapperClassName?: string;
  inputClassName?: string;
  countrySelectClassName?: string;
  dividerClassName?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(
  (
    {
      label,
      required,
      error,
      countryCode,
      onCountryCodeChange,
      countryCodeOptions = [],
      formGroupClassName,
      labelClassName,
      inputWrapperClassName,
      inputClassName,
      countrySelectClassName,
      dividerClassName,
      ...props
    },
    ref
  ) => {
    const [isCodeOpen, setIsCodeOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const measureRef = useRef<HTMLSpanElement>(null);
    const [selectWidth, setSelectWidth] = useState<number>(72);

    const countryOptions = useMemo(() => {
      const fallbackCodes = COUNTRIES.map((country) => country.code);
      const sourceCodes =
        countryCodeOptions.length > 0 ? countryCodeOptions : fallbackCodes;
      const uniqueCodes = Array.from(new Set(sourceCodes.filter(Boolean)));

      return uniqueCodes.map((code) => {
        const country = COUNTRIES.find((item) => item.code === code);
        return (
          country ?? {
            name: code,
            code,
            short: code.replace("+", ""),
          }
        );
      });
    }, [countryCodeOptions]);

    const selectedCountry =
      countryOptions.find((item) => item.code === countryCode) ??
      countryOptions[0] ??
      COUNTRIES[0];

    const selectedLabel = `${selectedCountry.code} (${selectedCountry.short})`;

    useEffect(() => {
      if (selectedCountry.code !== countryCode) {
        onCountryCodeChange(selectedCountry.code);
      }
    }, [countryCode, onCountryCodeChange, selectedCountry.code]);

    useEffect(() => {
      if (measureRef.current) {
        measureRef.current.textContent = selectedLabel;
        setSelectWidth(measureRef.current.offsetWidth + 28);
      }
    }, [selectedLabel]);

    useEffect(() => {
      const handleClickOutside = (e: MouseEvent) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(e.target as Node)
        ) {
          setIsCodeOpen(false);
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () =>
        document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
      <div className={formGroupClassName}>
        <label className={labelClassName}>
          {label}
          {required && <span className="text-red-600">*</span>}
        </label>
        <div className={inputWrapperClassName}>
          <span
            ref={measureRef}
            className="absolute invisible whitespace-nowrap pointer-events-none text-base"
            aria-hidden="true"
          />
          <div className="relative h-full flex-shrink-0" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsCodeOpen((prev) => !prev)}
              style={{ width: selectWidth }}
              className={`${countrySelectClassName ?? ""} !h-full !border-r !border-r-[#D6E0F5] !rounded-l-md !pr-5 !pl-2 !text-left !flex !items-center`}
              aria-haspopup="listbox"
              aria-expanded={isCodeOpen}
            >
              <span className="text-sm">{selectedLabel}</span>
            </button>

            <span
              className="pointer-events-none absolute right-[6px] top-1/2 w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-black transition-transform duration-200"
              style={{
                transform: isCodeOpen
                  ? "translateY(-50%) rotate(180deg)"
                  : "translateY(-50%)",
              }}
            />

            {isCodeOpen && (
              <div
                className="absolute top-[calc(100%+4px)] left-0 z-50 min-w-[88px] bg-white rounded-md border border-gray-200 shadow-[0_8px_24px_rgba(0,0,0,0.10)] max-h-[220px] overflow-y-auto py-1"
                role="listbox"
              >
                {countryOptions.map((country) => {
                  const isSelected = selectedCountry.code === country.code;
                  return (
                    <button
                      key={`${country.name}-${country.code}`}
                      type="button"
                      onClick={() => {
                        onCountryCodeChange(country.code);
                        setIsCodeOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 text-sm flex items-center justify-between gap-3 transition-colors duration-150 ${
                        isSelected
                          ? "bg-gradient-to-r from-[#fff7f1] to-[#f6e6d0] text-orange-600 font-semibold"
                          : "text-[#3A3A3A] hover:bg-[#fef7f0]"
                      }`}
                      role="option"
                      aria-selected={isSelected}
                    >
                      <span className="whitespace-nowrap text-sm">
                        {country.code} ({country.short})
                      </span>
                      <span className="text-[10px] text-[#9AA3B2] truncate ml-2">
                        {country.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <div className={dividerClassName}></div>
          <input ref={ref} type="text" className={inputClassName} {...props} />
        </div>
        {error && (
          <span className="text-red-500 text-xs mt-1 block">{error}</span>
        )}
      </div>
    );
  }
);

PhoneInput.displayName = "PhoneInput";

export default PhoneInput;
