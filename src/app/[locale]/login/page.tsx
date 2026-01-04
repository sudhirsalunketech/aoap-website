"use client";

import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";

import { loginUser } from "@/lib/api/auth";

type LoginValues = {
  email: string;
  password: string;
};

export default function LoginPage() {
  const t = useTranslations("Auth");

  const router = useRouter();
  const locale = useLocale();

  const Schema = z.object({
    email: z.string().min(1, t("errors.required")).email(t("errors.email")),
    password: z.string().min(6, t("errors.passwordMin")),
  });

  const form = useForm<LoginValues>({
    resolver: zodResolver(Schema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginValues) => {
    try {
      const response = await loginUser(values);
      if (response && typeof response === "object" && "data" in response) {
        const redirectUrl = response.data?.redirectUrl || "/";
        router.push(redirectUrl);
      }
    } catch (error) {
      console.error("Registration error:", error);
    }
  };

  const onGoogleSignIn = () => {
    // Use locale-aware callback URL
    const callbackUrl = `http://localhost:3000/${locale}/callback`;
    const apiBaseUrl =
      process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:9090/api";
    window.location.href = `${apiBaseUrl}/auth/google/callback?url=${encodeURIComponent(callbackUrl)}`;
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-semibold mb-6">{t("login")}</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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

        <button
          disabled={isSubmitting}
          type="submit"
          className="w-full rounded bg-blue-600 text-white py-2 font-medium disabled:opacity-60"
        >
          Sign In
        </button>
        <button
          disabled={isSubmitting}
          type="button"
          onClick={onGoogleSignIn}
          className="w-full rounded bg-red-600 text-white py-2 font-medium disabled:opacity-60"
        >
          {t("googleLogin")}
        </button>
      </form>

      <p className="text-sm text-gray-600 mt-4">
        {t("noAccount")}{" "}
        <Link href="/register" className="underline">
          {t("goToRegister")}
        </Link>
      </p>
    </div>
  );
}
