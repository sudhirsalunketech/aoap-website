"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { loginUser } from "@/lib/api/auth";

type LoginValues = {
  email: string;
  password: string;
};

const LoginSchema = z.object({
  email: z
    .string()
    .min(1, "This field is required")
    .email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function LoginPage() {
  const router = useRouter();

  const form = useForm<LoginValues>({
    resolver: zodResolver(LoginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginValues) => {
    try {
      const response = await loginUser(values);
      if (response && typeof response === "object" && "data" in response) {
        const redirectUrl = (response as { data?: { redirectUrl?: string } }).data?.redirectUrl || "/";
        router.push(redirectUrl);
      }
    } catch (error) {
      console.error("Login error:", error);
    }
  };

  const onGoogleSignIn = () => {
    const url = "http://localhost:3000/callback"; // where to land after login
    window.location.href = `http://localhost:9191/api/auth/google/callback?url=${encodeURIComponent(
      url
    )}`;
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = form;

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-semibold mb-6">Login</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block mb-1">Email</label>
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
          <label className="block mb-1">Password</label>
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
          Sign in with Google
        </button>
      </form>

      <p className="text-sm text-gray-600 mt-4">
        Don’t have an account?{" "}
        <Link href="/register" className="underline">
          Register
        </Link>
      </p>
    </div>
  );
}




