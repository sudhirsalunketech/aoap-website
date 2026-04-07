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

    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [isMobileViewport, setIsMobileViewport] = useState<boolean>(false);
    const dropdownRef = useRef<HTMLDivElement>(null);
    const inputWrapperRef = useRef<HTMLDivElement>(null);
    const [dropdownWidth, setDropdownWidth] = useState<number>(400);
    const [desktopDropdownOffsetLeft, setDesktopDropdownOffsetLeft] =
      useState<number>(0);

    const close = useCallback(() => setIsOpen(false), []);

    const handleSelect = useCallback(
      (optionValue: string) => {
        if (disabled) return;
        if (!multiple) {
          setValue(optionValue);
          close();
          return;
        }
        const set = new Set(selectedValues);
        if (set.has(optionValue)) set.delete(optionValue);
        else set.add(optionValue);
        setValue(Array.from(set));
      },
      [close, disabled, multiple, selectedValues, setValue]
    );

    const isSelected = useCallback(
      (optionValue: string) => selectedValues.includes(optionValue),
      [selectedValues]
    );
    const MOBILE_MEDIA_QUERY = "(max-width: 47.9375rem)";

    function attachClickOutsideClose(
      root: React.RefObject<HTMLDivElement | null>,
      onClose: () => void
    ): () => void {
      const handleMouseDown = (event: MouseEvent) => {
        const node = event.target as Node | null;
        if (!node || !root.current || root.current.contains(node)) return;
        onClose();
      };
      document.addEventListener("mousedown", handleMouseDown);
      return () => document.removeEventListener("mousedown", handleMouseDown);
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

    function attachAnchorWidthSync(
      wrapper: HTMLDivElement,
      setDropdownWidth: (w: number) => void,
      setDesktopDropdownOffsetLeft: (n: number) => void
    ): () => void {
      const sync = () => {
        const width = wrapper.getBoundingClientRect().width;
        if (width > 0) setDropdownWidth(width);
        setDesktopDropdownOffsetLeft(0);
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
      setMobileViewport: (isMobile: boolean) => void,
      setDropdownWidth: (w: number) => void,
      setDesktopDropdownOffsetLeft: (n: number) => void
    ): () => void {
      const detachClickOutside = attachClickOutsideClose(dropdownRef, onClose);
      const detachViewport = attachMobileViewportListener(setMobileViewport);
      const wrapper = inputWrapperRef.current;
      const detachAnchorWidth = wrapper
        ? attachAnchorWidthSync(
            wrapper,
            setDropdownWidth,
            setDesktopDropdownOffsetLeft
          )
        : () => {};

      return () => {
        detachClickOutside();
        detachViewport();
        detachAnchorWidth();
      };
    }

    useEffect(() => {
      return setupDropDownEffects(
        dropdownRef,
        inputWrapperRef,
        close,
        setIsMobileViewport,
        setDropdownWidth,
        setDesktopDropdownOffsetLeft
      );
    }, [close]);

    const openMenu = (e?: React.MouseEvent) => {
      if (e) {
        e.stopPropagation();
      }
      if (!disabled) setIsOpen((prev) => !prev);
    };

    const listboxId = `${id}-listbox`;

    const multiCbBase =
      multiSelectCheckboxClassName ??
      "box-border flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded border-2 border-black bg-white";
    const multiCbChecked =
      multiSelectCheckboxCheckedClassName ??
      "border-[var(--brand-orange)] bg-[var(--brand-orange)]";
    const multiCbCheck =
      multiSelectCheckboxCheckClassName ??
      "box-border h-[6px] w-[10px] border-b-2 border-l-2 border-white -translate-y-px translate-x-px rotate-[-45deg]";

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
            "relative box-border flex w-full h-[53px] rounded-[10px] border border-[var(--border-light-blue)] bg-white",
            inputWrapperClassName
          )}
          style={error ? { borderColor: "var(--error-red)" } : undefined}
          ref={inputWrapperRef}
        >
          <div className="relative h-full shrink-0">
            {isOpen &&
              (isMobileViewport ? (
                <div
                  className="fixed inset-0 z-70 flex items-center justify-center bg-black p-4"
                  onClick={close}
                  onWheel={(event) => event.stopPropagation()}
                  onTouchStart={(event) => event.stopPropagation()}
                  onTouchMove={(event) => event.stopPropagation()}
                  onTouchEnd={(event) => event.stopPropagation()}
                >
                  <div
                    id={listboxId}
                    className="overflow-y-auto overscroll-contain rounded-2xl bg-white shadow-[var(--shadow-elevated-md)] [scrollbar-color:var(--scrollbar-thumb)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--scrollbar-thumb)] [&::-webkit-scrollbar-thumb:hover]:bg-[var(--scrollbar-thumb-hover)]"
                    style={{
                      width: `${dropdownWidth}px`,
                      maxWidth: "calc(100vw - 32px)",
                    }}
                    role="listbox"
                    aria-multiselectable={multiple || undefined}
                    onClick={(event) => event.stopPropagation()}
                    onWheel={(event) => event.stopPropagation()}
                    onTouchStart={(event) => event.stopPropagation()}
                    onTouchMove={(event) => event.stopPropagation()}
                    onTouchEnd={(event) => event.stopPropagation()}
                  >
                    {items.map((item) => {
                      const selected = isSelected(item.value);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelect(item.value)}
                          className={cn(
                            "flex h-16 w-full items-center gap-3 px-5 text-left",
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
                            <span className="relative h-5 w-5 shrink-0 rounded-full border border-black">
                              {selected && (
                                <span className="absolute inset-0 rounded-full border-4 border-[var(--brand-orange)]" />
                              )}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div
                  id={listboxId}
                  className="absolute top-[calc(100%+4px)] left-0 z-30 max-h-[190px] overflow-y-auto rounded-md bg-white py-1 shadow-[var(--shadow-elevated-md)] [scrollbar-color:var(--scrollbar-thumb)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-[6px] [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--scrollbar-thumb)] [&::-webkit-scrollbar-thumb:hover]:bg-[var(--scrollbar-thumb-hover)]"
                  style={{
                    width: `${dropdownWidth}px`,
                    left: `${-desktopDropdownOffsetLeft}px`,
                  }}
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
              ))}
          </div>
          <div
            onClick={openMenu}
            className={cn(
              "min-w-0 flex-1 cursor-pointer rounded-r-[10px] border-0 bg-transparent px-3 py-1",
              multiple
                ? "flex items-center gap-1 mr-6 ml-2"
                : "flex items-center",
              inputClassName
            )}
          >
            {multiple ? (
              <>
                {displayTags}
                {selectedValues.length === 0 && (
                  <span className="text-base text-[var(--placeholder-gray)]">
                    {placeholder}
                  </span>
                )}
              </>
            ) : selectedValues.length > 0 ? (
              <span className="truncate text-base text-[var(--text-dark)]">
                {displayText}
              </span>
            ) : (
              <span className="text-base text-[var(--placeholder-gray)]">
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
            className={`pointer-events-none absolute right-[10px] top-1/2 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-black transition-transform duration-200`}
            style={{
              transform: isOpen
                ? "translateY(-50%) rotate(180deg)"
                : "translateY(-50%)",
            }}
            aria-hidden
          />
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

DropDown.displayName = "DropDown";

export default DropDown;
