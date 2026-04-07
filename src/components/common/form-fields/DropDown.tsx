"use client";

import { cn } from "@/lib/utils";
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

export type DropDownOption = {
  id: string | number;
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

const panelWidthClass =
  "w-[var(--dropdown-anchor-width,100%)] w-[92%] max-w-full mx-auto";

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

    useEffect(() => {
      setPortalReady(true);
    }, []);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputWrapperRef = useRef<HTMLDivElement>(null);

    const close = useCallback(() => setIsOpen(false), []);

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

    const multiCbBase =
      multiSelectCheckboxClassName ??
      "box-border flex h-4 w-4 shrink-0 items-center justify-center rounded border-2 border-black bg-white";
    const multiCbChecked =
      multiSelectCheckboxCheckedClassName ??
      "border-[var(--brand-orange)] bg-[var(--brand-orange)]";
    const multiCbCheck =
      multiSelectCheckboxCheckClassName ??
      "box-border h-1.5 w-2.5 border-b-2 border-l-2 border-white -translate-y-px translate-x-px rotate-[-45deg]";

    const displayTags = useMemo(() => {
      if (!multiple || selectedValues.length === 0) return null;

      return selectedValues.map((v) => {
        const item = items.find((i) => i.value === v);
        return (
          <span
            key={v}
            className="mr-1 flex shrink-0 items-center gap-1 whitespace-nowrap rounded border border-gray-300 bg-gray-200 px-2 py-0.5 text-xs text-gray-800"
          >
            {item?.label ?? v}
          </span>
        );
      });
    }, [items, multiple, selectedValues]);

    return (
      <div className={formGroupClassName} ref={dropdownRef}>
        <label className={labelClassName} htmlFor={id}>
          {label} {""}
          {required && <span className="text-red-500">*</span>}
        </label>
        <div
          className={cn(
            "relative box-border flex h-12 min-h-12 w-full rounded-lg border border-border-light-blue bg-white md:rounded-xl",
            error && "border-[var(--error-red)]",
            inputWrapperClassName
          )}
          ref={inputWrapperRef}
        >
          <div className="relative h-full shrink-0">
            {isOpen &&
              isMobileViewport &&
              portalReady &&
              createPortal(
                <div
                  className="fixed inset-0 z-40 flex items-center justify-center p-4 backdrop-blur-md backdrop-saturate-150"
                  onClick={close}
                  onWheel={(e) => e.stopPropagation()}
                  onTouchMove={(e) => e.stopPropagation()}
                >
                  <div
                    id={listboxId}
                    data-dropdown-mobile-panel
                    className="max-h-[28rem] w-full max-w-sm overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-[var(--shadow-elevated-md)] [scrollbar-color:var(--scrollbar-thumb)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--scrollbar-thumb)] [&::-webkit-scrollbar-thumb:hover]:bg-[var(--scrollbar-thumb-hover)]"
                    role="listbox"
                    aria-multiselectable={multiple || undefined}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {items.map((item) => {
                      const selected = isSelected(item.value);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelect(item.value)}
                          className={cn(
                            "flex min-h-16 w-full items-center gap-3 px-5 text-left",
                            multiple ? "justify-start" : "justify-between"
                          )}
                          role="option"
                          aria-selected={selected}
                        >
                          {multiple && (
                            <span
                              className={cn(
                                multiCbBase,
                                selected && multiCbChecked
                              )}
                              aria-hidden
                            >
                              {selected && <span className={multiCbCheck} />}
                            </span>
                          )}
                          <span className="flex min-w-0 flex-1 items-center gap-2">
                            {item.icon && (
                              <span className="shrink-0">{item.icon}</span>
                            )}
                            <span className="truncate text-base font-normal leading-6 text-black">
                              {item.label}
                            </span>
                          </span>
                          {!multiple && (
                            <span className="relative size-5 shrink-0 rounded-full border border-black">
                              {selected && (
                                <span className="absolute inset-0 rounded-full border-4 border-[var(--brand-orange)]" />
                              )}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>,
                document.body
              )}
            {isOpen && !isMobileViewport && (
              <div
                id={listboxId}
                className={cn(
                  panelWidthClass,
                  "absolute left-0 top-full z-30 mt-1 max-h-48 overflow-y-auto rounded-md bg-white py-1 shadow-[var(--shadow-elevated-md)] [scrollbar-color:var(--scrollbar-thumb)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--scrollbar-thumb)] [&::-webkit-scrollbar-thumb:hover]:bg-[var(--scrollbar-thumb-hover)]"
                )}
                role="listbox"
                aria-multiselectable={multiple || undefined}
              >
                {items.map((item) => {
                  const selected = isSelected(item.value);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.value)}
                      className={cn(
                        "flex w-full items-center gap-3 px-3 py-2 text-left text-sm transition-colors duration-150",
                        multiple ? "justify-start" : "justify-between",
                        selected
                          ? "bg-linear-to-r from-[var(--gradient-cream-light)] to-[var(--gradient-cream)] font-semibold text-[var(--brand-orange-200)]"
                          : "text-[var(--text-dark)] hover:bg-[var(--light-orange-100)]"
                      )}
                      role="option"
                      aria-selected={selected}
                    >
                      {multiple && (
                        <span
                          className={cn(
                            multiCbBase,
                            selected && multiCbChecked
                          )}
                          aria-hidden
                        >
                          {selected && <span className={multiCbCheck} />}
                        </span>
                      )}
                      <span className="flex min-w-0 flex-1 items-center gap-2">
                        {item.icon && (
                          <span className="shrink-0">{item.icon}</span>
                        )}
                        <span className="truncate text-sm">{item.label}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
          <div
            onClick={openMenu}
            className={cn(
              "min-w-0 flex-1 cursor-pointer rounded-r-lg border-0 bg-transparent px-3 py-1 md:rounded-r-xl",
              multiple
                ? "ml-2 mr-6 flex items-center gap-1"
                : "flex items-center",
              inputClassName
            )}
          >
            {multiple ? (
              <>
                {displayTags}
                {selectedValues.length === 0 && (
                  <span className="text-base text-placeholder-gray">
                    {placeholder}
                  </span>
                )}
              </>
            ) : selectedValues.length > 0 ? (
              <span className="truncate text-base text-text-dark">
                {displayText}
              </span>
            ) : (
              <span className="text-base text-placeholder-gray">
                {placeholder}
              </span>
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
            className={cn(
              "absolute right-2.5 top-1/2 size-0 -translate-y-1/2 border-x-4 border-t-4 border-x-transparent border-t-black transition-transform duration-200",
              isOpen && "rotate-180"
            )}
            aria-hidden
          />
        </div>
        {error && (
          <span
            className={cn(
              errorClassName ?? "mt-1 block text-xs text-[var(--error-red)]"
            )}
          >
            {error}
          </span>
        )}
      </div>
    );
  }
);

DropDown.displayName = "DropDown";

export default DropDown;
