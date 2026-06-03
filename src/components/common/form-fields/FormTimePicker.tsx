import { cn } from "@/lib/utils";
import { Listbox, Transition } from "@headlessui/react";
import { Check, ChevronDown, Clock, X } from "lucide-react";
import { Fragment, useEffect, useMemo, useState, type MouseEvent } from "react";
import type { FieldError, UseFormRegisterReturn } from "react-hook-form";

export interface TimePickerFieldProps {
  /** Controlled mode */
  value?: string | null; // e.g. "10:30 AM"
  onChange?: (val: string | null) => void;

  /** Uncontrolled (RHF register) */
  registration?: UseFormRegisterReturn;

  label?: string;
  description?: string;
  error?: string | FieldError;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  buttonClassName?: string;
  placeholder?: string;
  use24Hour?: boolean;
  listOptionsClassName?: string;
}

function TimePickerField({
  value,
  onChange,
  registration,
  label,
  description,
  error,
  required,
  disabled,
  className,
  buttonClassName,
  placeholder = "Select time…",
  use24Hour = false,
  listOptionsClassName = "",
}: TimePickerFieldProps) {
  const errorMsg =
    typeof error === "string" ? error : error?.message || undefined;

  // --- Generate times ---
  const times = useMemo(() => {
    const arr: string[] = [];
    const pad = (n: number) => String(n).padStart(2, "0");
    for (let h = 0; h < 24; h++) {
      for (let m = 0; m < 60; m += 30) {
        if (use24Hour) {
          arr.push(`${pad(h)}:${pad(m)}`);
        } else {
          const hour12 = h % 12 || 12;
          const suffix = h < 12 ? "AM" : "PM";
          arr.push(`${pad(hour12)}:${pad(m)} ${suffix}`);
        }
      }
    }
    return arr;
  }, [use24Hour]);

  const [selected, setSelected] = useState<string | null>(value || null);

  useEffect(() => {
    if (value !== undefined) setSelected(value || null);
  }, [value]);

  const handleChange = (val: string | null) => {
    setSelected(val);
    onChange?.(val ?? "");
    if (registration) {
      const evt = { target: { name: registration.name, value: val ?? "" } };
      registration.onChange?.(evt);
    }
  };

  const clearSelection = (event: MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    handleChange(null);
  };

  const fieldName = registration?.name;

  return (
    <div className={cn("w-full", className)}>
      {label && (
        <label className="mb-1.5 block font-medium text-gray-800 text-base">
          {label}
          {required && <span className="ml-0.5 text-rose-600">*</span>}
        </label>
      )}

      {registration && (
        <input
          type="hidden"
          name={fieldName}
          ref={registration.ref}
          value={selected ?? ""}
          onBlur={registration.onBlur}
          aria-hidden="true"
        />
      )}

      <Listbox value={selected} onChange={handleChange} disabled={disabled}>
        {({ open }) => (
          <div className="relative">
            <Listbox.Button
              className={cn(
                "flex h-10 w-full items-center gap-2 rounded-lg border border-[#d2d8e4] bg-white px-3 text-base text-gray-900 shadow-xs",
                "focus:outline-none focus:border-black",
                errorMsg && "border-rose-500 focus:border-rose-500",
                !errorMsg && "hover:border-gray-400",
                disabled && "cursor-not-allowed opacity-60",
                buttonClassName
              )}
            >
              <Clock className="h-4 w-4 shrink-0 text-gray-500" />
              <span
                className={cn(
                  "min-w-0 flex-1 truncate text-left",
                  selected ? "text-gray-900" : "text-gray-400"
                )}
              >
                {selected || placeholder}
              </span>
              {selected ? (
                <X
                  className="h-4 w-4 shrink-0 text-gray-500 hover:text-gray-900"
                  onClick={clearSelection}
                  aria-label="Clear time"
                />
              ) : null}
              <ChevronDown className="h-4 w-4 shrink-0 text-gray-500" />
            </Listbox.Button>

            <Transition
              as={Fragment}
              show={open}
              enter="transition ease-out duration-100"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="transition ease-in duration-75"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Listbox.Options
                className={cn(
                  "absolute z-20 mt-1 max-h-60 w-full overflow-auto rounded-lg border border-[#d2d8e4] bg-white p-1.5 text-base shadow-lg focus:outline-none",
                  listOptionsClassName
                )}
              >
                {times.map((t) => (
                  <Listbox.Option
                    key={t}
                    value={t}
                    className={({ active }) =>
                      cn(
                        "relative flex cursor-pointer select-none items-center gap-2 rounded-lg px-2 py-1.5",
                        active && "bg-orange-50"
                      )
                    }
                  >
                    {({ selected: isSel }) => (
                      <>
                        <span
                          className={cn(
                            "truncate",
                            isSel
                              ? "font-medium text-gray-900"
                              : "text-gray-700"
                          )}
                        >
                          {t}
                        </span>
                        {isSel && (
                          <Check className="ml-auto h-4 w-4 text-gray-700" />
                        )}
                      </>
                    )}
                  </Listbox.Option>
                ))}
              </Listbox.Options>
            </Transition>
          </div>
        )}
      </Listbox>

      {(description && !errorMsg) || errorMsg ? (
        <div className="mt-1.5 flex items-start justify-between">
          {description && !errorMsg && (
            <p className="text-[12px] text-gray-500">{description}</p>
          )}
          {errorMsg && <p className="text-[12px] text-rose-600">{errorMsg}</p>}
        </div>
      ) : null}
    </div>
  );
}

// Usage Examples
// Standalone
// <TimePickerField
//   label="Check-in Time"
//   value="10:00 AM"
//   onChange={(val) => console.log("Selected time:", val)}
// />

// With React Hook Form + Zod
// <TimePickerField
//   label="Check-out Time"
//   registration={register("checkOut")}
//   error={errors.checkOut}
// />

// 24-hour mode
// <TimePickerField use24Hour label="Check-in Time (24hr)" />

export default TimePickerField;
