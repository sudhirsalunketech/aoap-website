"use client";

import { COUNTRIES } from "@/lib/constants/countryCode";
import { getAllPhoneDialCountryOptions } from "@/lib/phone/phoneDialCountryOptions";
import { cn } from "@/lib/utils";
import { LIMITS, validatePhoneValue } from "@/schemas/proposalSchema";
import React, { forwardRef, useEffect, useMemo, useRef, useState } from "react";

type PhoneInputProps = {
  label: string;
  required?: boolean;
  error?: string;
  countryCode: string;
  onCountryCodeChange: (value: string) => void;
  showCountryShortInSelector?: boolean;
  formGroupClassName?: string;
  labelClassName?: string;
  inputWrapperClassName?: string;
  countryWrapperClassName?: string;
  countryTextClassName?: string;
  inputClassName?: string;
  maxLength?: number;
  minLength?: number;
  countrySelectClassName?: string;
  phoneValidateMode?: "blur" | "change";
  hideChevron?: boolean;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

const PhoneInput = forwardRef<HTMLInputElement, PhoneInputProps>(
  (
    {
      label,
      required,
      error,
      countryCode,
      onCountryCodeChange,
      showCountryShortInSelector = true,
      formGroupClassName,
      labelClassName,
      inputWrapperClassName,
      inputClassName,
      countrySelectClassName,
      countryTextClassName,
      countryWrapperClassName,
      maxLength,
      minLength,
      hideChevron = false,
      phoneValidateMode = "change",
      ...props
    },
    ref
  ) => {
    const {
      onChange: userOnChange,
      onBlur: userOnBlur,
      onKeyDown: userOnKeyDown,

      ...inputProps
    } = props;
    const [isCodeOpen, setIsCodeOpen] = useState(false);
    const [isMobileViewport, setIsMobileViewport] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputWrapperRef = useRef<HTMLDivElement>(null);
    const measureRef = useRef<HTMLSpanElement>(null);
    const [searchQuery, setSearchQuery] = useState<string>("");
    const [hint, setHint] = useState<string | null>(null);
    const hintTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const searchInputRef = useRef<HTMLInputElement>(null);

    const showHint = (msg: string = "Only numbers are allowed") => {
      setHint(msg);
      if (hintTimer.current) clearTimeout(hintTimer.current);
      hintTimer.current = setTimeout(() => setHint(null), 2000);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (
        e.key.length === 1 &&
        !/[0-9]/.test(e.key) &&
        !e.ctrlKey &&
        !e.metaKey
      ) {
        e.preventDefault();
        showHint();
        return;
      }
      userOnKeyDown?.(e);
    };

    const countryOptions = useMemo(() => {
      const fallbackData = COUNTRIES.map((c) => ({
        name: c.name,
        code: c.code,
        short: c.short,
      }));
      try {
        const options = getAllPhoneDialCountryOptions();
        return options && options.length > 0 ? options : fallbackData;
      } catch (error) {
        return fallbackData;
      }
    }, []);

    const filteredCountries = useMemo(() => {
      return countryOptions
        .map((country) => {
          let score = 0;
          const code = country.code.replace("+", "");
          const name = country.name.toLowerCase();
          const short = country.short.toLowerCase(); // 1. HIGHEST PRIORITY: Exact matches

          if (code === searchQuery) score += 100;
          if (short === searchQuery) score += 100;
          if (name === searchQuery) score += 100;
          else if (code.startsWith(searchQuery))
            // 2. HIGH PRIORITY: Starts with match
            score += 50;
          else if (name.startsWith(searchQuery)) score += 50;
          else if (short.startsWith(searchQuery)) score += 50;
          else if (code.includes(searchQuery))
            // 3. LOW PRIORITY: Just contains the query
            score += 10;
          else if (name.includes(searchQuery)) score += 10;
          else if (short.includes(searchQuery)) score += 10;

          return { ...country, score };
        })
        .filter((item) => item.score > 0) // Only keep items that matched something
        .sort((a, b) => b.score - a.score); // Sort by highest score first
    }, [countryOptions, searchQuery]);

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

    return (
      <div className={formGroupClassName}>
        <label className={labelClassName}>
          {label}
          {required && <span className="text-red-600">*</span>}
        </label>
        <div
          className={cn(
            "relative box-border w-full h-13 rounded-xs border border-[var(--border-light-blue)] bg-white",
            inputWrapperClassName
          )}
          style={error ? { borderColor: "var(--error-red)" } : undefined}
          ref={inputWrapperRef}
        >
          <span
            ref={measureRef}
            className="absolute invisible whitespace-nowrap pointer-events-none text-base"
            aria-hidden="true"
          />
          <div
            className={cn("relative h-full shrink-0", countryWrapperClassName)}
            ref={dropdownRef}
          >
            <button
              type="button"
              onClick={() => setIsCodeOpen((prev) => !prev)}
              className={cn(
                "h-full! border-r! border-r-[var(--border-periwinkle)]! rounded-l-md! pr-5! pl-2! text-left! flex! items-center!",
                "w-19 text-center",
                countrySelectClassName
              )}
              aria-haspopup="listbox"
              aria-expanded={isCodeOpen}
            >
              <span className={cn("text-xs text-center", countryTextClassName)}>
                {selectedLabel}
              </span>
            </button>

            {!hideChevron && (
              <span
                className="pointer-events-none absolute right-1.5 top-1/2 transition-transform duration-200"
                style={{
                  transform: isCodeOpen
                    ? "translateY(-50%) rotate(180deg)"
                    : "translateY(-50%)",
                }}
              >
                <span className="block w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-black" />
              </span>
            )}
          </div>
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
                  className="h-112 w-9/10 overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-[var(--shadow-elevated-md)] [scrollbar-color:var(--scrollbar-thumb)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--scrollbar-thumb)] [&::-webkit-scrollbar-thumb:hover]:bg-[var(--scrollbar-thumb-hover)]"
                  role="listbox"
                  onClick={(event) => event.stopPropagation()}
                  onWheel={(event) => event.stopPropagation()}
                  onTouchStart={(event) => event.stopPropagation()}
                  onTouchMove={(event) => event.stopPropagation()}
                  onTouchEnd={(event) => event.stopPropagation()}
                >
                  <div className="p-2 border-b border-[var(--divider-gray)] sticky top-0 bg-white z-10">
                    <input
                      ref={searchInputRef}
                      type="text"
                      placeholder="Search country..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full p-2 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-[var(--brand-orange)]"
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                  {filteredCountries.map((country) => {
                    const isSelected = selectedCountry.code === country.code;
                    return (
                      <button
                        key={`${country.name}-${country.code}`}
                        type="button"
                        onClick={() => {
                          onCountryCodeChange(country.code);
                          setIsCodeOpen(false);
                          setSearchQuery("");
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
                className="absolute top-full mt-1 inset-x-0 z-50 bg-white rounded-md border border-[var(--divider-gray)] shadow-[var(--shadow-elevated-md)] max-h-55 overflow-y-auto py-1 [scrollbar-color:var(--scrollbar-thumb)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--scrollbar-thumb)] [&::-webkit-scrollbar-thumb:hover]:bg-[var(--scrollbar-thumb-hover)]"
                role="listbox"
                ref={dropdownRef}
              >
                <div className="p-2 border-b border-[var(--divider-gray)]">
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Search country..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full p-2 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-[var(--brand-orange)]"
                    onClick={(e) => e.stopPropagation()}
                  />
                </div>
                {filteredCountries.map((country) => {
                  const isSelected = selectedCountry.code === country.code;
                  return (
                    <button
                      key={`${country.code}-${country.short}`}
                      onClick={() => {
                        onCountryCodeChange(country.code);
                        setIsCodeOpen(false);
                        setSearchQuery("");
                      }}
                      className={cn(
                        "w-full text-left px-3 py-2 text-sm flex items-center justify-between gap-3 transition-colors duration-150",
                        isSelected
                          ? "bg-linear-to-r from-[var(--gradient-cream-light)] to-[var(--gradient-cream)] text-[var(--brand-orange-200)] font-semibold"
                          : "text-[var(--text-dark)] hover:bg-[var(--light-orange-100)]"
                      )}
                      role="option"
                      aria-selected={isSelected}
                    >
                      <span className="whitespace-nowrap text-sm">
                        {country.code} ({country.short})
                      </span>
                      <span className="text-2xs text-[var(--placeholder-gray)] truncate ml-2">
                        {country.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}

          <div className="w-1 h-1" />
          <input
            ref={ref}
            type="text"
            className={inputClassName}
            maxLength={maxLength ?? LIMITS.PHONE_MAX}
            minLength={minLength ?? LIMITS.PHONE_MIN}
            aria-invalid={Boolean(error) || undefined}
            {...inputProps}
            onKeyDown={handleKeyDown}
            onChange={(e) => {
              const rawValue = e.currentTarget.value;
              validatePhoneValue(rawValue);
              userOnChange?.(e);
            }}
          />
        </div>
        {error ? (
          <span className="text-xs mt-1 italic text-red-500">{error}</span>
        ) : hint ? (
          <span className="text-amber-600 text-xs mt-1 animate-pulse">
            {hint}
          </span>
        ) : null}
      </div>
    );
  }
);

PhoneInput.displayName = "PhoneInput";

export default PhoneInput;
