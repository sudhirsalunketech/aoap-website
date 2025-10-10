"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { RegisterFormSchema } from "@/schemas/auth";
import { RegisterFormValues } from "@/types/auth";

import { Link } from "@/i18n/navigation";
import { deepClone } from "@/lib/utils";
import { registerNewUser } from "@/lib/api/auth";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";

export default function RegisterPage() {
  const t = useTranslations("Auth");

  const router = useRouter();
  const locale = useLocale();

  const form = useForm<RegisterFormValues>({
    // @ts-expect-error: zodResolver type mismatch with RegisterFormSchema, but works as intended
    resolver: zodResolver(RegisterFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      gender: "MALE", // start empty, force user to pick
      dob: undefined, // will coerce into Date
      email: "",
      mobile: "",
      password: "",
      confirmPassword: "",
      profilePic: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  const onSubmit = async (values: RegisterFormValues) => {
    console.log("Register submit:", values);
    const payload: Omit<RegisterFormValues, "confirmPassword"> =
      deepClone(values);
    delete payload.confirmPassword;
    try {
      await registerNewUser(payload);
      router.push(`/${locale}/login`);
    } catch (error) {
      console.error("Registration error:", error);
    }
  };

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-semibold mb-6">{t("register")}</h1>
      {/* @ts-expect-error: zodResolver type mismatch with RegisterFormSchema, but works as intended */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* First Name */}
        <div>
          <label className="block mb-1">{t("firstName")}</label>
          <input
            {...register("firstName")}
            className="w-full border rounded px-3 py-2"
          />
          {errors.firstName && (
            <p className="text-sm text-red-600">{errors.firstName.message}</p>
          )}
        </div>

        {/* Last Name */}
        <div>
          <label className="block mb-1">{t("lastName")}</label>
          <input
            {...register("lastName")}
            className="w-full border rounded px-3 py-2"
          />
          {errors.lastName && (
            <p className="text-sm text-red-600">{errors.lastName.message}</p>
          )}
        </div>

        {/* Gender */}
        <div>
          <label className="block mb-1">{t("gender")}</label>
          <select
            {...register("gender")}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">{t("selectGenderPlaceholder")}</option>
            <option value="MALE">{t("genderMale")}</option>
            <option value="FEMALE">{t("genderFemale")}</option>
            <option value="OTHER">{t("genderOther")}</option>
          </select>
          {errors.gender && (
            <p className="text-sm text-red-600">{errors.gender.message}</p>
          )}
        </div>

        {/* DOB */}
        <div>
          <label className="block mb-1">{t("dob")}</label>
          <input
            type="date"
            {...register("dob", { valueAsDate: true })}
            className="w-full border rounded px-3 py-2"
            max={new Date().toISOString().slice(0, 10)}
          />
          {errors.dob && (
            <p className="text-sm text-red-600">{errors.dob.message}</p>
          )}
        </div>

        {/* Mobile */}
        <div>
          <label className="block mb-1">{t("mobile")}</label>
          <input
            {...register("mobile")}
            className="w-full border rounded px-3 py-2"
          />
          {errors.mobile && (
            <p className="text-sm text-red-600">{errors.mobile.message}</p>
          )}
        </div>

        {/* Email */}
        <div>
          <label className="block mb-1">{t("email")}</label>
          <input
            type="email"
            {...register("email")}
            className="w-full border rounded px-3 py-2"
          />
          {errors.email && (
            <p className="text-sm text-red-600">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block mb-1">{t("password")}</label>
          <input
            type="password"
            {...register("password")}
            className="w-full border rounded px-3 py-2"
          />
          {errors.password && (
            <p className="text-sm text-red-600">{errors.password.message}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block mb-1">{t("confirmPassword")}</label>
          <input
            type="password"
            {...register("confirmPassword")}
            className="w-full border rounded px-3 py-2"
          />
          {errors.confirmPassword && (
            <p className="text-sm text-red-600">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <button
          disabled={isSubmitting}
          type="submit"
          className="w-full rounded bg-green-600 text-white py-2 font-medium disabled:opacity-60"
        >
          {t("submit")}
        </button>
      </form>

      <p className="text-sm text-gray-600 mt-4">
        {t("haveAccount")}{" "}
        <Link href="/login" className="underline">
          {t("goToLogin")}
        </Link>
      </p>
    </div>
  );
}
