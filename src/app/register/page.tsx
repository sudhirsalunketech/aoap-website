"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { RegisterFormSchema } from "@/schemas/auth";
import { RegisterFormValues } from "@/types/auth";
import { registerNewUser } from "@/lib/api/auth";

export default function RegisterPage() {
  const router = useRouter();

  const form = useForm<RegisterFormValues>({
    // @ts-expect-error: zodResolver type mismatch with RegisterFormSchema, but works as intended
    resolver: zodResolver(RegisterFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      gender: "MALE",
      dob: undefined,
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
    const { confirmPassword, ...payload } = values;
    try {
      await registerNewUser(payload);
      router.push("/login");
    } catch (error) {
      console.error("Registration error:", error);
    }
  };

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-semibold mb-6">Register</h1>
      {/* @ts-expect-error: zodResolver type mismatch with RegisterFormSchema, but works as intended */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* First Name */}
        <div>
          <label className="block mb-1">First Name</label>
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
          <label className="block mb-1">Last Name</label>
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
          <label className="block mb-1">Gender</label>
          <select
            {...register("gender")}
            className="w-full border rounded px-3 py-2"
          >
            <option value="">Select gender</option>
            <option value="MALE">Male</option>
            <option value="FEMALE">Female</option>
            <option value="OTHER">Other</option>
          </select>
          {errors.gender && (
            <p className="text-sm text-red-600">{errors.gender.message}</p>
          )}
        </div>

        {/* DOB */}
        <div>
          <label className="block mb-1">Date of Birth</label>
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
          <label className="block mb-1">Mobile Number</label>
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
          <label className="block mb-1">Email</label>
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
          <label className="block mb-1">Password</label>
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
          <label className="block mb-1">Confirm Password</label>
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
          Submit
        </button>
      </form>

      <p className="text-sm text-gray-600 mt-4">
        Already have an account?{" "}
        <Link href="/login" className="underline">
          Go to Login
        </Link>
      </p>
    </div>
  );
}




