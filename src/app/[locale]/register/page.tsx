"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "@/i18n/navigation";

type RegisterValues = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

export default function RegisterPage() {
  const t = useTranslations("Auth");

  const Schema = z
    .object({
      firstName: z.string().min(1, t("errors.required")),
      lastName: z.string().min(1, t("errors.required")),
      email: z.string().min(1, t("errors.required")).email(t("errors.email")),
      password: z.string().min(6, t("errors.passwordMin")),
      confirmPassword: z.string().min(6, t("errors.passwordMin")),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: t("errors.passwordMismatch"),
      path: ["confirmPassword"],
    });

  const form = useForm<RegisterValues>({
    resolver: zodResolver(Schema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  const onSubmit = (values: RegisterValues) => {
    // TODO: call your API (axios) eg. api.post('/auth/register', values)
    console.log("Register submit:", values);
  };

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-semibold mb-6">{t("register")}</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block mb-1">{t("firstName")}</label>
          <input
            {...register("firstName")}
            className="w-full border rounded px-3 py-2"
          />
          {errors.firstName && (
            <p className="text-sm text-red-600 mt-1">
              {errors.firstName.message}
            </p>
          )}
        </div>

        <div>
          <label className="block mb-1">{t("lastName")}</label>
          <input
            {...register("lastName")}
            className="w-full border rounded px-3 py-2"
          />
          {errors.lastName && (
            <p className="text-sm text-red-600 mt-1">
              {errors.lastName.message}
            </p>
          )}
        </div>

        <div>
          <label className="block mb-1">{t("email")}</label>
          <input
            type="email"
            {...register("email")}
            className="w-full border rounded px-3 py-2"
          />
          {errors.email && (
            <p className="text-sm text-red-600 mt-1">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label className="block mb-1">{t("password")}</label>
          <input
            type="password"
            {...register("password")}
            className="w-full border rounded px-3 py-2"
          />
          {errors.password && (
            <p className="text-sm text-red-600 mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <label className="block mb-1">{t("confirmPassword")}</label>
          <input
            type="password"
            {...register("confirmPassword")}
            className="w-full border rounded px-3 py-2"
          />
          {errors.confirmPassword && (
            <p className="text-sm text-red-600 mt-1">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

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
