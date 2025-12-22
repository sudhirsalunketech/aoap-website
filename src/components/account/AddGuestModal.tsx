"use client";

import { useState, FormEvent, useEffect } from "react";
import CTAButton from "../common/CTAButton";
import { COLORS } from "@/constants/colors";

interface AddGuestModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: {
    firstName: string;
    lastName: string;
    phoneCode: string;
    phoneNumber: string;
    dateOfBirth: string;
    emailAddress: string;
  }) => void;
  initialData?: {
    firstName: string;
    lastName: string;
    phoneNumber: string;
    dateOfBirth: string;
    emailAddress: string;
  } | null;
}

export default function AddGuestModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: AddGuestModalProps) {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phoneCode: "+1",
    phoneNumber: "",
    dateOfBirth: "",
    emailAddress: "",
  });

  // Auto-populate form when editing
  useEffect(() => {
    if (initialData) {
      // Parse phone number to extract code and number
      const phoneMatch = initialData.phoneNumber.match(/^(\+\d+)\s*(.+)$/);
      const phoneCode = phoneMatch ? phoneMatch[1] : "+1";
      const phoneNumber = phoneMatch ? phoneMatch[2] : initialData.phoneNumber;

      setFormData({
        firstName: initialData.firstName,
        lastName: initialData.lastName,
        phoneCode,
        phoneNumber,
        dateOfBirth: initialData.dateOfBirth,
        emailAddress: initialData.emailAddress,
      });
    } else {
      // Reset form when adding new guest
      setFormData({
        firstName: "",
        lastName: "",
        phoneCode: "+1",
        phoneNumber: "",
        dateOfBirth: "",
        emailAddress: "",
      });
    }
  }, [initialData, isOpen]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    // Reset form after submission
    setFormData({
      firstName: "",
      lastName: "",
      phoneCode: "+1",
      phoneNumber: "",
      dateOfBirth: "",
      emailAddress: "",
    });
  };

  if (!isOpen) return null;

  if (!isOpen) return null;

  return (
    <>
      {/* Modal Overlay */}
      <div
        className="fixed inset-0 bg-black/50 flex justify-end animate-[fadeIn_0.3s_ease-out]"
        style={{ zIndex: 9999999 }}
        onClick={onClose}
      >
        {/* Modal Content */}
        <div
          className="w-[40%] h-full bg-white flex flex-col shadow-xl animate-[slideInRight_0.3s_ease-out] overflow-y-auto"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex justify-between items-center px-4 py-3 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">
              {initialData ? "Edit" : "Add"} Guest&apos;s Details
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg
                className="w-5 h-5 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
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

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex-1 flex flex-col p-4">
            {/* Two Column Layout */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              {/* Left Column */}
              <div className="space-y-3">
                {/* First Name */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    First Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.firstName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        firstName: e.target.value,
                      })
                    }
                    required
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
                  />
                </div>

                {/* Phone No. */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Phone No. <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2">
                    <div className="relative w-24">
                      <select
                        value={formData.phoneCode}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            phoneCode: e.target.value,
                          })
                        }
                        className="w-full px-2 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent appearance-none bg-white pr-6"
                      >
                        <option value="+1">+1</option>
                        <option value="+44">+44</option>
                        <option value="+91">+91</option>
                      </select>
                      <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                        <svg
                          className="w-4 h-4 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                    </div>
                    <input
                      type="tel"
                      value={formData.phoneNumber}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          phoneNumber: e.target.value,
                        })
                      }
                      required
                      placeholder="512-670-3352"
                      className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Date of Birth */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Date of Birth <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.dateOfBirth}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          dateOfBirth: e.target.value,
                        })
                      }
                      required
                      placeholder="10/24/1967"
                      className="w-full px-3 py-2 text-sm pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                      <svg
                        className="w-5 h-5 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-3">
                {/* Last Name */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Last Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) =>
                      setFormData({ ...formData, lastName: e.target.value })
                    }
                    required
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.emailAddress}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        emailAddress: e.target.value,
                      })
                    }
                    required
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-center mt-auto pt-6">
              <CTAButton
                text="Save Guest Details"
                bgColor={COLORS.brandOrange}
                textColor={COLORS.white}
                iconBackgroundColor={COLORS.white}
                isMobile={false}
                icon={
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={COLORS.brandOrange}
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                }
              />
            </div>
          </form>
        </div>
      </div>

      {/* Add Tailwind animations */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideInRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
}
