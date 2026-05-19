"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2";
import DropDown from "@/components/common/form-fields/DropDown";
import PhoneInput from "@/components/common/form-fields/PhoneInput";
import {
  emailFieldSchema,
  nameFieldSchema,
  phoneFieldSchema,
} from "@/data/signUpPopupSchemas";

import { type SavedGuestFormModalPayload } from "@/lib/api/savedGuest";
import { SAVED_GUEST_TYPE_OPTIONS } from "@/lib/constants/savedGuest";
import { GuestRow, GuestType } from "@/types";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { createPortal } from "react-dom";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";

export type SavedGuestFormModalProps = {
  mode: "create" | "edit";
  initialGuest?: GuestRow | null;
  onClose: () => void;
  onSubmit: (payload: SavedGuestFormModalPayload) => Promise<void>;
};

const guestFormSchema = z.object({
  firstName: nameFieldSchema("First"),
  lastName: nameFieldSchema("Last"),
  phoneNumber: phoneFieldSchema,
  email: emailFieldSchema,
  type: z.nativeEnum(GuestType),
  phoneCode: z.string(),
});

type GuestFormValues = z.infer<typeof guestFormSchema>;

export default function SavedGuestFormModal({
  mode,
  initialGuest,
  onClose,
  onSubmit,
}: SavedGuestFormModalProps) {
  const {
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<GuestFormValues>({
    resolver: zodResolver(guestFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      type: GuestType.ADULT,
      phoneCode: "+1",
      phoneNumber: "",
      email: "",
    },
  });

  useEffect(() => {
    if (!initialGuest) return;

    const [firstName, lastName] = initialGuest.fullName.split(" ");

    let phoneCode = "+1";
    let phoneNumber = "";

    if (initialGuest.phoneNumber && initialGuest.phoneNumber !== "NA") {
      const [code, ...rest] = initialGuest.phoneNumber.split(" ");
      phoneCode = code || "+1";
      phoneNumber = rest.join(" ").replace(/\D/g, "").slice(0, 10);
    }

    reset({
      firstName: firstName ?? "",
      lastName: lastName ?? "",
      type:
        initialGuest.type === GuestType.CHILD
          ? GuestType.CHILD
          : GuestType.ADULT,
      phoneCode,
      phoneNumber,
      email: initialGuest.emailId !== "NA" ? initialGuest.emailId.trim() : "",
    });
  }, [initialGuest, reset]);

  const onFormSubmit = async (data: GuestFormValues) => {
    await onSubmit({
      id: initialGuest?.id,
      firstName: data.firstName.trim(),
      lastName: data.lastName.trim(),
      type: data.type,
      phoneCode: data.phoneCode,
      phoneNumber: data.phoneNumber.trim(),
      email: data.email.trim(),
    });
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fixed inset-0 z-70 flex items-end bg-black/55 md:block"
      onClick={onClose}
    >
      <div
        className="absolute bottom-0 left-0 right-0 z-60 flex w-full max-w-full flex-col overflow-visible rounded-t-[22px] bg-white md:relative md:ml-auto md:h-full md:rounded-none md:rounded-tl-3xl md:max-w-[37%] md:min-w-[360px] lg:max-w-[35%]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#d7d7d7] px-6 py-5">
          <h2 className="text-xl font-semibold text-gray-900">
            {mode === "edit" ? "Edit Guest's Details" : "Add Guest's Details"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-700"
          >
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              className="h-5 w-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <form className="px-6 pb-8 pt-5" onSubmit={handleSubmit(onFormSubmit)}>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-800">
                First Name <span className="text-red-500">*</span>
              </label>
              <Controller
                control={control}
                name="firstName"
                render={({ field }) => (
                  <input
                    {...field}
                    disabled={isSubmitting}
                    className="h-11 w-full rounded-xl border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                    placeholder="Dylan Sr"
                  />
                )}
              />
              {errors.firstName && (
                <span className="mt-px ml-[10px] block text-xs text-red-600">
                  {errors.firstName.message}
                </span>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-800">
                Last Name <span className="text-red-500">*</span>
              </label>

              <Controller
                control={control}
                name="lastName"
                render={({ field }) => (
                  <input
                    {...field}
                    disabled={isSubmitting}
                    className="h-11 w-full rounded-xl border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                    placeholder="Capling"
                  />
                )}
              />

              {errors.lastName && (
                <span className="mt-px ml-[10px] block text-xs text-red-600">
                  {errors.lastName.message}
                </span>
              )}
            </div>

            <Controller
              control={control}
              name="phoneNumber"
              render={({ field }) => (
                <div className="flex flex-col gap-2">
                  <PhoneInput
                    label="Phone No."
                    required
                    countryCode={control._formValues.phoneCode || "+1"}
                    onCountryCodeChange={(value) =>
                      setValue("phoneCode", value)
                    }
                    value={field.value}
                    disabled={isSubmitting}
                    placeholder="512-670-3352"
                    labelClassName="text-sm font-medium text-gray-800"
                    formGroupClassName="flex flex-col gap-2"
                    inputWrapperClassName="flex items-center !h-11 rounded-xl border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus-within:border-orange-500 focus-within:ring-2 focus-within:ring-orange-200"
                    inputClassName="h-full w-full border-none bg-transparent px-3 text-sm text-gray-900 outline-none"
                    showCountryShortInSelector={true}
                  />
                </div>
              )}
            />

            <div className="flex flex-col gap-2">
              <label className="text-sm font-medium text-gray-800">
                Email Address <span className="text-red-500">*</span>
              </label>

              <Controller
                control={control}
                name="email"
                render={({ field }) => (
                  <input
                    {...field}
                    disabled={isSubmitting}
                    className="h-11 w-full rounded-xl border border-gray-300 px-3 text-sm text-gray-900 outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                    placeholder="dcap@gmail.com"
                  />
                )}
              />

              {errors.email && (
                <span className="mt-px ml-[10px] block text-xs text-red-600">
                  {errors.email.message}
                </span>
              )}
            </div>

            <Controller
              control={control}
              name="type"
              render={({ field }) => (
                <div className="flex flex-col gap-2 md:col-span-1 md:max-w-xs">
                  <DropDown
                    label="Type"
                    required
                    items={SAVED_GUEST_TYPE_OPTIONS}
                    value={field.value}
                    onChange={field.onChange}
                    formGroupClassName="flex flex-col gap-2 md:col-span-1 md:max-w-xs"
                    labelClassName="text-sm font-medium text-gray-800"
                    inputWrapperClassName="h-11 rounded-xl border border-gray-300"
                    inputClassName="text-sm text-gray-900"
                  />
                </div>
              )}
            />
          </div>

          <div className="mt-10 flex justify-center">
            <CTAButtonV2
              type="submit"
              text={isSubmitting ? "Saving..." : "Save Guest Details"}
              variant="orange"
              iconSrc="/images/svg/arrow-forward.svg"
              className="h-[44px] pl-6 pr-1 text-sm font-semibold"
              textClassName="text-sm font-semibold"
              iconWrapperClassName="h-8 w-8"
              disabled={isSubmitting}
            />
          </div>
        </form>
      </div>
    </div>,
    document.body
  );
}
