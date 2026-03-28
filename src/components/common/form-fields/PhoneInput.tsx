"use client";

import { COUNTRIES } from "@/lib/constants/countryCode";
import { cn } from "@/lib/utils";
import React, { forwardRef, useEffect, useMemo, useRef, useState } from "react";

const DEFAULT_COUNTRY_SELECT_CLASSNAME =
  "h-full! border-r! border-r-[var(--border-periwinkle)]! rounded-l-md! pr-5! pl-2! text-left! flex! items-center!";

type PhoneInputProps = {
  label: string;
  required?: boolean;
  error?: string;
  errorClassName?: string;
  countryCode: string;
  onCountryCodeChange: (value: string) => void;
  countryCodeOptions?: string[];
  showCountryShortInSelector?: boolean;
  formGroupClassName?: string;
  labelClassName?: string;
  inputWrapperClassName?: string;
  countryTextClassName?: string;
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
      errorClassName,
      countryCode,
      onCountryCodeChange,
      countryCodeOptions = [],
      showCountryShortInSelector = true,
      formGroupClassName,
      labelClassName,
      inputWrapperClassName,
      inputClassName,
      countrySelectClassName,
      countryTextClassName,
      dividerClassName,
      ...props
    },
    ref
  ) => {
    const [isCodeOpen, setIsCodeOpen] = useState(false);
    const [isMobileViewport, setIsMobileViewport] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputWrapperRef = useRef<HTMLDivElement>(null);
    const measureRef = useRef<HTMLSpanElement>(null);
    const [selectWidth, setSelectWidth] = useState<number>(72);
    const [dropdownWidth, setDropdownWidth] = useState<number>(400);
    const [desktopDropdownOffsetLeft, setDesktopDropdownOffsetLeft] =
      useState<number>(0);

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

    const selectedLabel = showCountryShortInSelector
      ? `${selectedCountry.code} (${selectedCountry.short})`
      : selectedCountry.code;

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

    useEffect(() => {
      const mediaQuery = window.matchMedia("(max-width: 767px)");
      const updateViewport = () => setIsMobileViewport(mediaQuery.matches);
      updateViewport();
      mediaQuery.addEventListener("change", updateViewport);
      return () => mediaQuery.removeEventListener("change", updateViewport);
    }, []);

    useEffect(() => {
      const wrapper = inputWrapperRef.current;
      if (!wrapper) return;

      const updateWidth = () => {
        const wrapperRect = wrapper.getBoundingClientRect();
        const width = wrapperRect.width;
        if (width > 0) {
          setDropdownWidth(width);
        }

        const triggerRect = dropdownRef.current?.getBoundingClientRect();
        if (triggerRect) {
          setDesktopDropdownOffsetLeft(triggerRect.left - wrapperRect.left);
        }
      };

      updateWidth();
      const observer = new ResizeObserver(updateWidth);
      observer.observe(wrapper);
      window.addEventListener("resize", updateWidth);

      return () => {
        observer.disconnect();
        window.removeEventListener("resize", updateWidth);
      };
    }, []);

    return (
      <div className={formGroupClassName}>
        <label className={labelClassName}>
          {label}
          {required && <span className="text-red-600">*</span>}
        </label>
        <div
          className={`relative box-border w-full h-[53px] rounded-[10px] border border-[var(--border-light-blue)] bg-white ${
            inputWrapperClassName ?? ""
          }`}
          style={error ? { borderColor: "var(--error-red)" } : undefined}
          ref={inputWrapperRef}
        >
          <span
            ref={measureRef}
            className="absolute invisible whitespace-nowrap pointer-events-none text-base"
            aria-hidden="true"
          />
          <div className="relative h-full shrink-0" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsCodeOpen((prev) => !prev)}
              style={{ width: selectWidth }}
              className={cn(
                DEFAULT_COUNTRY_SELECT_CLASSNAME,
                countrySelectClassName
              )}
              aria-haspopup="listbox"
              aria-expanded={isCodeOpen}
            >
              <span className={cn("text-sm", countryTextClassName)}>
                {selectedLabel}
              </span>
            </button>

            <span
              className="pointer-events-none absolute right-[6px] top-1/2 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-black transition-transform duration-200"
              style={{
                transform: isCodeOpen
                  ? "translateY(-50%) rotate(180deg)"
                  : "translateY(-50%)",
              }}
            />

            {isCodeOpen &&
              (isMobileViewport ? (
                <div
                  className="fixed inset-0 z-70 flex items-center justify-center bg-black/60 p-4"
                  onClick={() => setIsCodeOpen(false)}
                  onWheel={(event) => event.stopPropagation()}
                  onTouchStart={(event) => event.stopPropagation()}
                  onTouchMove={(event) => event.stopPropagation()}
                  onTouchEnd={(event) => event.stopPropagation()}
                >
                  <div
                    className="h-[448px] overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-[var(--shadow-elevated-md)] [scrollbar-color:var(--scrollbar-thumb)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--scrollbar-thumb)] [&::-webkit-scrollbar-thumb:hover]:bg-[var(--scrollbar-thumb-hover)]"
                    style={{
                      width: `${dropdownWidth}px`,
                      maxWidth: "calc(100vw - 32px)",
                    }}
                    role="listbox"
                    onClick={(event) => event.stopPropagation()}
                    onWheel={(event) => event.stopPropagation()}
                    onTouchStart={(event) => event.stopPropagation()}
                    onTouchMove={(event) => event.stopPropagation()}
                    onTouchEnd={(event) => event.stopPropagation()}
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
                          className="flex h-16 w-full items-center justify-between px-5 text-left"
                          role="option"
                          aria-selected={isSelected}
                        >
                          <span className="truncate text-base font-normal leading-6 text-black">
                            {country.name} ({country.code})
                          </span>
                          <span className="relative h-5 w-5 shrink-0 rounded-full border border-black">
                            {isSelected && (
                              <span className="absolute inset-0 rounded-full border-4 border-[var(--brand-orange)]" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div
                  className="absolute top-[calc(100%+4px)] left-0 z-50 bg-white rounded-md border border-[var(--divider-gray)] shadow-[var(--shadow-elevated-md)] max-h-[220px] overflow-y-auto py-1 [scrollbar-color:var(--scrollbar-thumb)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--scrollbar-thumb)] [&::-webkit-scrollbar-thumb:hover]:bg-[var(--scrollbar-thumb-hover)]"
                  style={{
                    width: `${dropdownWidth}px`,
                    left: `${-desktopDropdownOffsetLeft}px`,
                  }}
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
                            ? "bg-linear-to-r from-[var(--gradient-cream-light)] to-[var(--gradient-cream)] text-[var(--brand-orange-200)] font-semibold"
                            : "text-[var(--text-dark)] hover:bg-[var(--light-orange-100)]"
                        }`}
                        role="option"
                        aria-selected={isSelected}
                      >
                        <span className="whitespace-nowrap text-sm">
                          {country.code} ({country.short})
                        </span>
                        <span className="text-[10px] text-[var(--placeholder-gray)] truncate ml-2">
                          {country.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              ))}
          </div>
          <div className={dividerClassName}></div>
          <input ref={ref} type="text" className={inputClassName} {...props} />
        </div>
        {error && (
          <span
            className={errorClassName ?? "text-xs mt-1 block"}
            style={!errorClassName ? { color: "var(--error-red)" } : undefined}
          >
            {error}
          </span>
        )}
      </div>
    );
  }
);

PhoneInput.displayName = "PhoneInput";

export default PhoneInput;
