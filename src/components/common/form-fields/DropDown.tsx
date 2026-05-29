"use client";

import { cn } from "@/lib/utils";
import { filterSortBySearchQuery } from "@/lib/utils/filterSortBySearchQuery";
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import styles from "./DropDown.module.scss";

export type DropDownOption = {
  id?: string | number;
  label: string;
  value: string;
  icon?: React.ReactNode;
};

export type DropDownProps = {
  label: string;
  required?: boolean;
  error?: string;
  errorClassName?: string;
  items: DropDownOption[];
  /** When true, selection is an array and options toggle on click. */
  multiple?: boolean;
  value?: string | string[];
  defaultValue?: string | string[];
  onChange?: (value: string | string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  id?: string;
  formGroupClassName?: string;
  labelClassName?: string;
  inputWrapperClassName?: string;
  inputClassName?: string;
  searchable?: boolean;
  searchPlaceholder?: string;
  noResultsText?: string;
  /** Custom search override. When provided, default label search is skipped. */
  searchFn?: (query: string, item: DropDownOption) => boolean;
  /** Multi-select list checkbox (base). Pass CSS module class from the page when styling. */
  multiSelectCheckboxClassName?: string;
  multiSelectCheckboxCheckedClassName?: string;
  /** Inner checkmark element inside the checkbox when selected */
  multiSelectCheckboxCheckClassName?: string;
};

function isMultiValue(v: string | string[] | undefined): v is string[] {
  return Array.isArray(v);
}

const MOBILE_MEDIA_QUERY = "(max-width: 47.9375rem)";
const DROPDOWN_ANCHOR_WIDTH_VAR = "--dropdown-anchor-width";

/** Portaled mobile sheet lives outside `dropdownRef`; ignore pointer events inside it. */
const MOBILE_PANEL_SELECTOR = "[data-dropdown-mobile-panel]";

function attachClickOutsideClose(
  root: React.RefObject<HTMLDivElement | null>,
  onClose: () => void
): () => void {
  const handlePointerDown = (event: PointerEvent) => {
    const target = event.target;
    if (!target || !(target instanceof Node)) return;
    if (target instanceof Element && target.closest(MOBILE_PANEL_SELECTOR)) {
      return;
    }
    if (!root.current || root.current.contains(target)) return;
    onClose();
  };
  document.addEventListener("pointerdown", handlePointerDown);
  return () => document.removeEventListener("pointerdown", handlePointerDown);
}

function attachMobileViewportListener(
  setMobile: (isMobile: boolean) => void
): () => void {
  const mediaQuery = window.matchMedia(MOBILE_MEDIA_QUERY);
  const syncViewport = () => setMobile(mediaQuery.matches);
  syncViewport();
  mediaQuery.addEventListener("change", syncViewport);
  return () => mediaQuery.removeEventListener("change", syncViewport);
}

function attachAnchorWidthSync(wrapper: HTMLDivElement): () => void {
  const sync = () => {
    const width = wrapper.getBoundingClientRect().width;
    if (width > 0) {
      wrapper.style.setProperty(DROPDOWN_ANCHOR_WIDTH_VAR, `${width}px`);
    }
  };
  sync();
  const resizeObserver = new ResizeObserver(sync);
  resizeObserver.observe(wrapper);
  window.addEventListener("resize", sync);
  return () => {
    resizeObserver.disconnect();
    window.removeEventListener("resize", sync);
  };
}

function setupDropDownEffects(
  dropdownRef: React.RefObject<HTMLDivElement | null>,
  inputWrapperRef: React.RefObject<HTMLDivElement | null>,
  onClose: () => void,
  setMobileViewport: (isMobile: boolean) => void
): () => void {
  const detachClickOutside = attachClickOutsideClose(dropdownRef, onClose);
  const detachViewport = attachMobileViewportListener(setMobileViewport);
  const wrapper = inputWrapperRef.current;
  const detachAnchorWidth = wrapper ? attachAnchorWidthSync(wrapper) : () => {};

  return () => {
    detachClickOutside();
    detachViewport();
    detachAnchorWidth();
  };
}

const DropDown = forwardRef<HTMLInputElement, DropDownProps>(
  (
    {
      label,
      required,
      error,
      errorClassName,
      items,
      multiple = false,
      value: valueProp,
      defaultValue,
      onChange,
      placeholder = "Select",
      disabled,
      id: idProp,
      formGroupClassName,
      labelClassName,
      inputWrapperClassName,
      inputClassName,
      searchable = false,
      searchPlaceholder = "Search",
      noResultsText = "No results",
      searchFn,
      multiSelectCheckboxClassName,
      multiSelectCheckboxCheckedClassName,
      multiSelectCheckboxCheckClassName,
    },
    ref
  ) => {
    const generatedId = useRef(
      `dropdown-${Math.random().toString(36).slice(2, 11)}`
    );
    const id = idProp ?? generatedId.current;

    const isControlled = valueProp !== undefined;
    const [internalValue, setInternalValue] = useState<string | string[]>(
      () => {
        if (multiple) {
          if (isMultiValue(defaultValue)) return defaultValue;
          if (typeof defaultValue === "string" && defaultValue)
            return [defaultValue];
          return [];
        }
        return typeof defaultValue === "string" ? defaultValue : "";
      }
    );

    const value = isControlled ? valueProp! : internalValue;

    const setValue = useCallback(
      (next: string | string[]) => {
        if (!isControlled) setInternalValue(next);
        onChange?.(next);
      },
      [isControlled, onChange]
    );

    const selectedValues = useMemo(() => {
      if (multiple) {
        return isMultiValue(value) ? value : value ? [value as string] : [];
      }
      return typeof value === "string" && value ? [value] : [];
    }, [multiple, value]);

    const displayText = useMemo(() => {
      if (selectedValues.length === 0) return "";
      return selectedValues
        .map((v) => items.find((item) => item.value === v)?.label ?? v)
        .join(", ");
    }, [items, selectedValues]);

    const [isOpen, setIsOpen] = useState(false);
    const [isMobileViewport, setIsMobileViewport] = useState(false);
    const [portalReady, setPortalReady] = useState(false);
    const [query, setQuery] = useState("");

    useEffect(() => {
      setPortalReady(true);
    }, []);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputWrapperRef = useRef<HTMLDivElement>(null);

    const close = useCallback(() => setIsOpen(false), []);

    useEffect(() => {
      if (!isOpen) setQuery("");
    }, [isOpen]);

    const handleSelect = useCallback(
      (optionValue: string) => {
        if (disabled) return;
        if (!multiple) {
          setValue(optionValue);
          close();
          return;
        }
        const next = new Set(selectedValues);
        if (next.has(optionValue)) next.delete(optionValue);
        else next.add(optionValue);
        setValue(Array.from(next));
        close();
      },
      [close, disabled, multiple, selectedValues, setValue]
    );

    const isSelected = useCallback(
      (optionValue: string) => selectedValues.includes(optionValue),
      [selectedValues]
    );

    useEffect(() => {
      return setupDropDownEffects(
        dropdownRef,
        inputWrapperRef,
        close,
        setIsMobileViewport
      );
    }, [close]);

    const openMenu = (e?: React.MouseEvent) => {
      e?.stopPropagation();
      if (!disabled) setIsOpen((prev) => !prev);
    };

    const listboxId = `${id}-listbox`;
    const queryText = query.trim();
    const filteredItems = useMemo(() => {
      if (!searchable || !queryText) return items;
      if (searchFn) {
        const q = queryText.toLowerCase();
        return items.filter((item) => searchFn(q, item));
      }
      return filterSortBySearchQuery(items, queryText, (item) => [
        item.label,
        item.value,
      ]);
    }, [items, queryText, searchable, searchFn]);

    const displayTags = useMemo(() => {
      if (!multiple || selectedValues.length === 0) return null;

      return selectedValues.map((v) => {
        const item = items.find((i) => i.value === v);
        return (
          <span key={v} className={styles.tagChip}>
            {item?.label ?? v}
          </span>
        );
      });
    }, [items, multiple, selectedValues]);

    return (
      <div className={formGroupClassName} ref={dropdownRef}>
        <label className={cn(labelClassName)} htmlFor={id}>
          {label} {""}
          {required ? (
            <span className={styles.labelRequired}>*</span>
          ) : (
            <span className="text-gray-400 font-normal "> (optional)</span>
          )}
        </label>
        <div
          className={cn(
            styles.inputWrapper,
            error && styles.inputWrapperError,
            inputWrapperClassName
          )}
          ref={inputWrapperRef}
        >
          <div className={styles.innerCell}>
            {isOpen &&
              isMobileViewport &&
              portalReady &&
              createPortal(
                <div
                  className={styles.mobileOverlay}
                  onClick={close}
                  onWheel={(e) => e.stopPropagation()}
                  onTouchMove={(e) => e.stopPropagation()}
                >
                  <div
                    id={listboxId}
                    data-dropdown-mobile-panel
                    className={styles.mobilePanel}
                    role="listbox"
                    aria-multiselectable={multiple || undefined}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {searchable && (
                      <div className={styles.searchWrap}>
                        <input
                          type="text"
                          value={query}
                          onChange={(event) => setQuery(event.target.value)}
                          className={styles.searchInput}
                          placeholder={searchPlaceholder}
                          aria-label={searchPlaceholder}
                        />
                      </div>
                    )}
                    {filteredItems.length === 0 ? (
                      <div className={styles.noResults}>{noResultsText}</div>
                    ) : (
                      filteredItems.map((item) => {
                        const selected = isSelected(item.value);
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleSelect(item.value)}
                            className={cn(
                              styles.mobileOptionButton,
                              multiple
                                ? styles.mobileOptionButtonMultiple
                                : styles.mobileOptionButtonSingle
                            )}
                            role="option"
                            aria-selected={selected}
                          >
                            {multiple && (
                              <span
                                className={cn(
                                  multiSelectCheckboxClassName ??
                                    styles.multiCbBase,
                                  selected &&
                                    (multiSelectCheckboxCheckedClassName ??
                                      styles.multiCbChecked)
                                )}
                                aria-hidden
                              >
                                {selected && (
                                  <span
                                    className={
                                      multiSelectCheckboxCheckClassName ??
                                      styles.multiCbCheck
                                    }
                                  />
                                )}
                              </span>
                            )}
                            <span className={styles.optionRow}>
                              {item.icon && (
                                <span className={styles.optionIconWrap}>
                                  {item.icon}
                                </span>
                              )}
                              <span className={styles.mobileOptionLabel}>
                                {item.label}
                              </span>
                            </span>
                            {!multiple && (
                              <span className={styles.mobileRadioOuter}>
                                {selected && (
                                  <span
                                    className={styles.mobileRadioInner}
                                    aria-hidden
                                  />
                                )}
                              </span>
                            )}
                          </button>
                        );
                      })
                    )}
                  </div>
                </div>,
                document.body
              )}
          </div>
          <div
            onClick={openMenu}
            className={cn(
              styles.inputTrigger,
              multiple
                ? styles.inputTriggerMultiple
                : styles.inputTriggerSingle,
              inputClassName
            )}
          >
            {multiple ? (
              <>
                {displayTags}
                {selectedValues.length === 0 && (
                  <span className={styles.textPlaceholder}>{placeholder}</span>
                )}
              </>
            ) : selectedValues.length > 0 ? (
              <span className={styles.textValue}>{displayText}</span>
            ) : (
              <span className={styles.textPlaceholder}>{placeholder}</span>
            )}

            <input
              ref={ref}
              id={id}
              type="hidden"
              value={
                multiple ? selectedValues.join(", ") : (selectedValues[0] ?? "")
              }
            />
          </div>
          <span
            onClick={openMenu}
            className={cn(styles.chevron, isOpen && styles.chevronOpen)}
            aria-hidden
          />
          {isOpen && !isMobileViewport && (
            <div
              id={listboxId}
              className={styles.desktopList}
              role="listbox"
              aria-multiselectable={multiple || undefined}
            >
              {searchable && (
                <div className={styles.searchWrap}>
                  <input
                    type="text"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    className={styles.searchInput}
                    placeholder={searchPlaceholder}
                    aria-label={searchPlaceholder}
                  />
                </div>
              )}
              {filteredItems.length === 0 ? (
                <div className={styles.noResults}>{noResultsText}</div>
              ) : (
                filteredItems.map((item) => {
                  const selected = isSelected(item.value);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.value)}
                      className={cn(
                        styles.desktopOptionButton,
                        multiple
                          ? styles.desktopOptionButtonMultiple
                          : styles.desktopOptionButtonSingle,
                        selected
                          ? styles.desktopOptionSelected
                          : styles.desktopOptionDefault
                      )}
                      role="option"
                      aria-selected={selected}
                    >
                      {multiple && (
                        <span
                          className={cn(
                            multiSelectCheckboxClassName ?? styles.multiCbBase,
                            selected &&
                              (multiSelectCheckboxCheckedClassName ??
                                styles.multiCbChecked)
                          )}
                          aria-hidden
                        >
                          {selected && (
                            <span
                              className={
                                multiSelectCheckboxCheckClassName ??
                                styles.multiCbCheck
                              }
                            />
                          )}
                        </span>
                      )}
                      <span className={styles.optionRow}>
                        {item.icon && (
                          <span className={styles.optionIconWrap}>
                            {item.icon}
                          </span>
                        )}
                        <span className={styles.optionLabelTruncate}>
                          {item.label}
                        </span>
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          )}
        </div>
        {error && (
          <span className={cn(errorClassName ?? styles.errorText)}>
            {error}
          </span>
        )}
      </div>
    );
  }
);

DropDown.displayName = "DropDown";

export default DropDown;
