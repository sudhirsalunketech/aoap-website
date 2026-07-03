"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

import CloseButton from "@/components/common/CloseButton";
import { CommonInput } from "@/components/common/CommonInput";
import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import { FormValidationTooltip } from "@/components/common/FormValidationTooltip";

import { useMobile } from "@/hooks/useMobile";
import { subscribeToNewsletter } from "@/lib/api/newsLetter";
import { PHONE_NUMBER } from "@/lib/constants/common";
import showToast from "@/lib/toast";
import { cn } from "@/lib/utils";
import {
  NewsletterFormData,
  newsletterSchema,
  validateNewsletterFormSequentially,
} from "@/schemas/newsLetterSchema";

function NewsletterBadge() {
  return (
    <div className="relative -top-14 w-3xs h-100 sm:w-42 sm:h-42">
      <img
        src="/images/NewsLetter.gif"
        alt="Newsletter"
        width={280}
        height={400}
        className="w-full h-full object-contain"
      />
    </div>
  );
}

function NewsletterBox() {
  const [loading, setLoading] = useState<boolean>(false);
  const [consentSMS, setConsentSMS] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const isMobile = useMobile();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    trigger,
    clearErrors,
    formState: { errors },
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterSchema),
    mode: "onSubmit",
    reValidateMode: "onSubmit",
    defaultValues: {
      name: "",
      email: "",
      privacyConsent: false,
    },
  });

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const isValid = await validateNewsletterFormSequentially(
      trigger,
      clearErrors
    );
    if (!isValid) return;

    void handleSubmit(onSubmit)();
  };

  const onSubmit = async (data: NewsletterFormData) => {
    try {
      setLoading(true);
      await subscribeToNewsletter({
        name: data.name,
        email: data.email,
        smsConsent: consentSMS,
        privacyConsent: data.privacyConsent,
      });

      setShowSuccessModal(true);
      reset();
      setConsentSMS(false);
    } catch {
      showToast.error("Error", "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className={cn(
        "relative mx-auto overflow-visible",
        isMobile ? "h-fill-content px-4 py-8" : "w-full max-w-130 px-10 py-8",
        "rounded-2xl"
      )}
    >
      <div className="absolute inset-0 pointer-events-none bg-(--accent-2) rounded-2xl" />
      <div className="absolute inset-0 pointer-events-none bg-[url('/images/svg/itineraries/lines.svg')] bg-repeat bg-cover rounded-2xl" />

      <div className="relative z-10 text-black md:flex flex-col items-center overflow-visible">
        <div className="relative flex justify-center h-12 mb-4 pointer-events-none">
          <NewsletterBadge />
        </div>

        <p className="w-full text-center text-sm px-11 pt-20 lg:text-xs font-normal leading-relaxed text-white sm:pt-5 mb-2 sm:px-3 sm:mb-4">
          Subscribe to our newsletter and be the first to learn about new
          collaborations, exclusive, important events, and much more happening
          at AOAP!
        </p>

        <form
          id="newsletter-form"
          noValidate
          onSubmit={handleFormSubmit}
          className={cn(
            "w-full overflow-visible",
            isMobile
              ? "max-w-89 mx-auto space-y-3"
              : "max-w-105 flex gap-3 items-end",
            "mb-2 z-10"
          )}
        >
          <div
            className={cn("relative", isMobile ? "justify-center" : "flex-1")}
          >
            <CommonInput
              type="text"
              placeholder="Name"
              maxLength={50}
              aria-invalid={Boolean(errors.name)}
              registeration={register("name", {
                onChange: (e) => {
                  const value = e.target.value;
                  const formatted =
                    value.charAt(0).toUpperCase() + value.slice(1);
                  setValue("name", formatted);
                  clearErrors("name");
                },
              })}
              containerClassName="contents"
              className={cn(
                "w-full !text-sm !h-12",
                isMobile && "max-w-88 mx-auto",
                " px-4 py-2.5 rounded-4xl bg-white text-(--gray-medium-dark) placeholder-gray-400 focus:outline-none",
                errors.name
                  ? "ring-2 ring-(--error-red)"
                  : "focus:ring-2 focus:ring-(--accent-orange)"
              )}
            />
            {errors.name?.message && (
              <FormValidationTooltip message={errors.name.message} />
            )}
          </div>

          <div className={cn("relative", isMobile ? "w-full" : "flex-1")}>
            <CommonInput
              type="email"
              placeholder="Email ID"
              aria-invalid={Boolean(errors.email)}
              registeration={register("email", {
                onChange: () => clearErrors("email"),
              })}
              containerClassName="contents"
              className={cn(
                "w-full !text-sm !h-12",
                isMobile && "max-w-88 mx-auto",
                " px-4 py-2.5 rounded-4xl bg-white text-(--gray-medium-dark) placeholder-gray-400 focus:outline-none",
                errors.email
                  ? "ring-2 ring-(--error-red)"
                  : "focus:ring-2 focus:ring-(--accent-orange)"
              )}
            />
            {errors.email?.message && (
              <FormValidationTooltip message={errors.email.message} />
            )}
          </div>

          <div className={isMobile ? "flex justify-center pt-2" : ""}>
            <CTAButtonV2
              type="submit"
              text={loading ? "Submitting..." : "Submit"}
              showAnimation
              className={
                isMobile
                  ? "!text-xl w-48 h-11 [&_span]:!text-center"
                  : "px-6 py-2"
              }
            />
          </div>
        </form>

        <div
          className={cn(
            "mt-6 flex flex-col gap-3 text-sm sm:text-[8.5px] font-light text-white leading-snug accent-(--bronze) sm:accent-white overflow-visible",
            isMobile
              ? "w-9/10 mx-auto text-left px-0"
              : "max-w-105 mx-auto px-2 sm:px-0"
          )}
        >
          <label className="relative pl-5 block">
            <input
              type="checkbox"
              checked={consentSMS}
              onChange={(e) => setConsentSMS(e.target.checked)}
              className="absolute left-0 top-1 h-3 w-3"
            />
            <span className="block leading-relaxed max-sm:text-xs">
              I consent to receive SMS notifications, alerts & occasional
              marketing communication from the company. Message frequency
              varies. Message & data rates may apply. Text HELP to{" "}
              {PHONE_NUMBER} for assistance. You can reply STOP to unsubscribe
              at any time.
            </span>
          </label>

          <Controller
            name="privacyConsent"
            control={control}
            render={({ field }) => (
              <div className="relative w-full flex items-center">
                <label className="relative pl-5 block text-white leading-3.5">
                  <input
                    type="checkbox"
                    checked={field.value}
                    onChange={(e) => {
                      field.onChange(e.target.checked);
                      clearErrors("privacyConsent");
                    }}
                    className="absolute left-0 top-1 h-3 w-3"
                  />
                  <span className="block sm:mt-1 leading-relaxed max-sm:text-xs">
                    I have understood and agree to the{" "}
                    <Link
                      href="/privacy-policy"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline underline-offset-2 font-medium hover:text-(--accent-orange) transition-colors cursor-pointer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Privacy Policy{" "}
                      <span aria-hidden className="text-xs">
                        ↗
                      </span>
                    </Link>{" "}
                    |{" "}
                    <Link
                      href="/terms-and-conditions"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline underline-offset-2 font-medium hover:text-(--accent-orange) transition-colors cursor-pointer"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Terms & Conditions{" "}
                      <span aria-hidden className="text-xs">
                        ↗
                      </span>
                    </Link>
                  </span>
                </label>
                {errors.privacyConsent?.message && (
                  <FormValidationTooltip
                    message={errors.privacyConsent.message}
                  />
                )}
              </div>
            )}
          />
        </div>
      </div>

      {showSuccessModal && (
        <div className="fixed inset-0 z-110 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
          <div className="relative bg-(--accent-warm-brown) text-white rounded-2xl shadow-2xl max-w-md w-full p-8 text-center animate-fadeIn">
            <CloseButton
              iconClassName="hover:text-(--brand-orange) size-5"
              onClick={() => setShowSuccessModal(false)}
            />
            <div className="flex justify-center mb-4">
              <div className="bg-(--success-green) text-white rounded-full w-16 h-16 flex items-center justify-center text-3xl shadow-md">
                <Check className="size-8" />
              </div>
            </div>
            <h3 className="text-2xl font-semibold mb-3">
              Successfully Subscribed!
            </h3>
            <p className="text-sm opacity-90 mb-6 leading-relaxed">
              Thank you for subscribing to our newsletter. Stay tuned for
              exciting updates from AOAP!
            </p>
            <button
              onClick={() => setShowSuccessModal(false)}
              className="bg-(--accent-orange) hover:bg-(--brand-orange-200) font-semibold px-6 py-2 rounded-lg transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function NewsletterSection() {
  return (
    <section
      className="relative w-full overflow-visible py-24 pb-24 z-0"
      style={{
        backgroundImage: "url('/images/adventure-bg-image.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "300px",
      }}
    >
      <NewsletterBox />
    </section>
  );
}
