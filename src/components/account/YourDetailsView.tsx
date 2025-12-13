"use client";

import EditIcon from "@/components/icons/EditIcon";
import { getGuestById, updateGuestProfile } from "@/lib/api/guests";
import { UpdateProfileSchema } from "@/schemas/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import styles from "./styles/YourDetailsView.module.scss";

type UpdateProfileFormData = z.infer<typeof UpdateProfileSchema>;

interface YourDetailsViewProps {
  isEditing: boolean;
  setIsEditing: (value: boolean) => void;
}

// Extended form data based on GuestProfile with additional UI fields
interface ExtendedFormData {
  // GuestProfile fields
  profileId?: string;
  firstName: string;
  lastName: string;
  gender: "MALE" | "FEMALE" | "OTHER" | ""; // Allow empty string for form state
  dob: string;
  profilePicUrl: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  preferences?: Record<string, unknown>;
  // Additional fields for UI (not in GuestProfile)
  email: string;
  mobile: string;
  rewardLevel: string;
  rewardPoints: number;
  address: string; // Formatted address string for display
  password: string;
  // Alias for profilePicUrl to maintain compatibility
  profilePic: string;
}

const defaultExtendedData: ExtendedFormData = {
  firstName: "",
  lastName: "",
  gender: "",
  dob: "",
  profilePicUrl: "/images/account/profile.png",
  profilePic: "/images/account/profile.png",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  country: "",
  postalCode: "",
  email: "",
  mobile: "",
  rewardLevel: "Gold",
  rewardPoints: 0,
  address: "",
  password: ".........",
};

export default function YourDetailsView({
  isEditing,
  setIsEditing,
}: YourDetailsViewProps) {
  const [formData, setFormData] =
    useState<ExtendedFormData>(defaultExtendedData);
  const [originalData, setOriginalData] =
    useState<ExtendedFormData>(defaultExtendedData);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);

  const form = useForm<UpdateProfileFormData>({
    resolver: zodResolver(UpdateProfileSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      gender: "",
      dob: "",
      profilePicUrl: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      country: "",
      postalCode: "",
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = form;

  // Fetch guest data when component mounts
  useEffect(() => {
    const fetchGuestData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const guestId = "2";
        const response = await getGuestById(guestId);

        if (response.success && response.data) {
          const guestData = response.data;
          const profile = guestData.profile;

          // Map API response to ExtendedFormData format (based on GuestProfile)
          const profilePicUrl =
            profile?.profilePicUrl || "/images/account/profile.png";
          const mappedData: ExtendedFormData = {
            profileId: profile?.profileId,
            firstName:
              profile?.firstName || guestData.email?.split("@")[0] || "",
            lastName: profile?.lastName || "",
            gender: profile?.gender || "",
            dob: profile?.dob ? profile.dob.split("T")[0] : "", // Convert ISO date to YYYY-MM-DD
            profilePicUrl: profilePicUrl,
            profilePic: profilePicUrl, // Alias for backward compatibility
            preferences: profile?.preferences,
            addressLine1: profile?.addressLine1 || "",
            addressLine2: profile?.addressLine2 || "",
            city: profile?.city || "",
            state: profile?.state || "",
            country: profile?.country || "",
            postalCode: profile?.postalCode || "",
            email: guestData.email || "",
            mobile: guestData.mobile || "",
            rewardLevel: "Gold", // Not in API response, keeping default
            rewardPoints: 0, // Not in API response, keeping default
            password: ".........", // Never expose password
            address: "", // Will be set below
          };

          // Format address string for display
          const addressParts = [
            mappedData.addressLine1,
            mappedData.addressLine2,
            mappedData.city,
            mappedData.state,
            mappedData.postalCode,
            mappedData.country,
          ].filter(Boolean);
          mappedData.address = addressParts.join("\n");

          setFormData(mappedData);
          setOriginalData(mappedData); // Store original data for cancel

          // Reset form with fetched data
          reset({
            firstName: mappedData.firstName,
            lastName: mappedData.lastName,
            gender: mappedData.gender || "",
            dob: mappedData.dob,
            profilePicUrl: mappedData.profilePicUrl,
            addressLine1: mappedData.addressLine1,
            addressLine2: mappedData.addressLine2,
            city: mappedData.city,
            state: mappedData.state,
            country: mappedData.country,
            postalCode: mappedData.postalCode,
          });
        }
      } catch (err: unknown) {
        console.error("❌ Error fetching guest data:", err);
        const error = err as {
          response?: { status?: number; data?: { message?: string } };
          message?: string;
        };
        setError(
          error.response?.data?.message ||
            error.message ||
            "Failed to load profile data"
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchGuestData();
  }, []); // Empty dependency array - fetch once on mount

  // Reset image error when profile picture changes
  useEffect(() => {
    setImageError(false);
  }, [formData.profilePicUrl, formData.profilePic]);

  const onSubmit = async (data: UpdateProfileFormData) => {
    try {
      setError(null);

      // Map form data to API payload format (using GuestProfile structure)
      const payload = {
        firstName: data.firstName,
        lastName: data.lastName,
        gender: data.gender as "MALE" | "FEMALE" | "OTHER",
        dob: data.dob, // Already in YYYY-MM-DD format
        profilePicUrl: data.profilePicUrl || "/images/account/profile.png",
        addressLine1: data.addressLine1 || "",
        addressLine2: data.addressLine2 || "",
        city: data.city || "",
        state: data.state || "",
        country: data.country || "",
        postalCode: data.postalCode || "",
        preferences: formData.preferences || {},
      };

      // Uses JWT token from localStorage (handled by axios interceptor)
      const response = await updateGuestProfile(payload);

      if (response.success) {
        // Update formData and originalData
        const updatedData: ExtendedFormData = {
          ...formData,
          firstName: data.firstName,
          lastName: data.lastName,
          gender: data.gender as "MALE" | "FEMALE" | "OTHER" | "",
          dob: data.dob,
          profilePicUrl: data.profilePicUrl || "/images/account/profile.png",
          profilePic: data.profilePicUrl || "/images/account/profile.png",
          addressLine1: data.addressLine1 || "",
          addressLine2: data.addressLine2 || "",
          city: data.city || "",
          state: data.state || "",
          country: data.country || "",
          postalCode: data.postalCode || "",
        };
        setFormData(updatedData);
        setOriginalData(updatedData);
        setIsEditing(false);
      } else {
        setError(response.message || "Failed to save profile");
      }
    } catch (err: unknown) {
      console.error("❌ Error saving profile:", err);
      const error = err as {
        response?: { data?: { message?: string } };
        message?: string;
      };
      setError(
        error.response?.data?.message ||
          error.message ||
          "Failed to save profile data"
      );
    }
  };

  const handleCancel = () => {
    setFormData(originalData); // Reset to original fetched data
    reset({
      firstName: originalData.firstName,
      lastName: originalData.lastName,
      gender: originalData.gender || "",
      dob: originalData.dob,
      profilePicUrl: originalData.profilePicUrl,
      addressLine1: originalData.addressLine1,
      addressLine2: originalData.addressLine2,
      city: originalData.city,
      state: originalData.state,
      country: originalData.country,
      postalCode: originalData.postalCode,
    });
    setIsEditing(false);
  };

  const formatDateOfBirth = (dateString: string) => {
    if (!dateString) return "Not set";
    const date = new Date(dateString);
    const month = date.toLocaleDateString("en-US", { month: "short" });
    const day = date.getDate();
    const year = date.getFullYear();
    return `${month} ${day}, ${year}`;
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <p>Loading profile data...</p>
        </div>
      </div>
    );
  }

  // Show error state
  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.card}>
          <p style={{ color: "red" }}>Error: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Personal Information Section */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3 className={styles.title}>Personal Information</h3>
          <button
            className={styles.editButton}
            onClick={() => setIsEditing(!isEditing)}
          >
            <EditIcon width={16} height={16} />
            Edit
          </button>
        </div>

        <div className={styles.profileContainer}>
          <div className={styles.profileImage}>
            {(() => {
              const fallbackImage = "/images/account/profile.png";
              // Use profilePicUrl from GuestProfile, fallback to profilePic alias
              const profilePic = formData.profilePicUrl || formData.profilePic;

              // Use fallback if no profile pic, if it's already the fallback, or if image failed to load
              const shouldUseFallback =
                !profilePic || profilePic === fallbackImage || imageError;

              const imageSrc = shouldUseFallback ? fallbackImage : profilePic;
              const isExternalUrl =
                imageSrc.startsWith("http://") ||
                imageSrc.startsWith("https://");

              return (
                <Image
                  src={imageSrc}
                  alt="Profile"
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                  unoptimized={isExternalUrl}
                  onError={() => {
                    if (!shouldUseFallback) {
                      setImageError(true);
                    }
                  }}
                />
              );
            })()}
          </div>
        </div>

        {/* PERSONAL INFORMATION Sub-section */}
        <div className={styles.sectionBanner}>
          <span className={styles.bannerText}>PERSONAL INFORMATION</span>
        </div>

        <div className={styles.formContainer}>
          <div className={styles.formGrid}>
            <div className={styles.formField}>
              <label className={styles.label}>First Name</label>
              {isEditing ? (
                <>
                  <input
                    type="text"
                    {...register("firstName")}
                    className={styles.input}
                  />
                  {errors.firstName && (
                    <p className={styles.errorText}>
                      {errors.firstName.message}
                    </p>
                  )}
                </>
              ) : (
                <p className={styles.displayText}>{formData.firstName}</p>
              )}
            </div>
            <div className={styles.formField}>
              <label className={styles.label}>Last Name</label>
              {isEditing ? (
                <>
                  <input
                    type="text"
                    {...register("lastName")}
                    className={styles.input}
                  />
                  {errors.lastName && (
                    <p className={styles.errorText}>
                      {errors.lastName.message}
                    </p>
                  )}
                </>
              ) : (
                <p className={styles.displayText}>{formData.lastName}</p>
              )}
            </div>
            <div className={styles.formField}>
              <label className={styles.label}>Date of Birth</label>
              {isEditing ? (
                <>
                  <input
                    type="date"
                    {...register("dob")}
                    max={new Date().toISOString().slice(0, 10)}
                    className={styles.input}
                  />
                  {errors.dob && (
                    <p className={styles.errorText}>{errors.dob.message}</p>
                  )}
                </>
              ) : (
                <p className={styles.displayText}>
                  {formatDateOfBirth(formData.dob)}
                </p>
              )}
            </div>
            <div className={styles.formField}>
              <label className={styles.label}>Gender</label>
              {isEditing ? (
                <>
                  <select {...register("gender")} className={styles.input}>
                    <option value="">Select Gender</option>
                    <option value="MALE">Male</option>
                    <option value="FEMALE">Female</option>
                    <option value="OTHER">Other</option>
                  </select>
                  {errors.gender && (
                    <p className={styles.errorText}>{errors.gender.message}</p>
                  )}
                </>
              ) : (
                <p className={styles.displayText}>
                  {formData.gender || "Not set"}
                </p>
              )}
            </div>
          </div>

          <div className={styles.formGrid}>
            <div className={styles.formField}>
              <label className={styles.label}>Phone Number</label>
              <p className={styles.displayText}>{formData.mobile}</p>
            </div>

            <div className={styles.formField}>
              <label className={styles.label}>Email Address</label>
              <p className={styles.displayText}>{formData.email}</p>
            </div>
          </div>
        </div>

        {/* MAILING ADDRESS Sub-section */}
        <div className={styles.sectionBanner}>
          <span className={styles.bannerText}>MAILING ADDRESS</span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.formContainer}>
            {isEditing ? (
              <>
                <div className={styles.formField}>
                  <label className={styles.label}>Address Line 1</label>
                  <input
                    type="text"
                    {...register("addressLine1")}
                    className={styles.input}
                    placeholder="Street address"
                  />
                </div>
                <div className={styles.formField}>
                  <label className={styles.label}>Address Line 2</label>
                  <input
                    type="text"
                    {...register("addressLine2")}
                    className={styles.input}
                    placeholder="Apartment, suite, etc."
                  />
                </div>
                <div className={styles.formGrid}>
                  <div className={styles.formField}>
                    <label className={styles.label}>City</label>
                    <input
                      type="text"
                      {...register("city")}
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.formField}>
                    <label className={styles.label}>State</label>
                    <input
                      type="text"
                      {...register("state")}
                      className={styles.input}
                    />
                  </div>
                </div>
                <div className={styles.formGrid}>
                  <div className={styles.formField}>
                    <label className={styles.label}>Country</label>
                    <input
                      type="text"
                      {...register("country")}
                      className={styles.input}
                    />
                  </div>
                  <div className={styles.formField}>
                    <label className={styles.label}>Postal Code</label>
                    <input
                      type="text"
                      {...register("postalCode")}
                      className={styles.input}
                    />
                  </div>
                </div>
                <div className={styles.formField}>
                  <label className={styles.label}>Profile Picture URL</label>
                  <input
                    type="url"
                    {...register("profilePicUrl")}
                    className={styles.input}
                    placeholder="https://example.com/profile.jpg"
                  />
                  {errors.profilePicUrl && (
                    <p className={styles.errorText}>
                      {errors.profilePicUrl.message}
                    </p>
                  )}
                </div>
              </>
            ) : (
              <div className={styles.formField}>
                <label className={styles.label}>Address</label>
                <p className={styles.displayText}>
                  {formData.address?.split("\n").map((line, index) => (
                    <span key={index}>
                      {line}
                      {index < formData.address!.split("\n").length - 1 && (
                        <br />
                      )}
                    </span>
                  )) || "Not set"}
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className={styles.actionButtons}>
              <button
                type="submit"
                className={styles.saveButton}
                disabled={isSubmitting}
              >
                {isSubmitting ? "Saving..." : "Save Changes"}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className={styles.cancelButton}
                disabled={isSubmitting}
              >
                Cancel
              </button>
            </div>
          )}
        </form>
      </div>

      {/* Account Security Section */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3 className={styles.title}>Account Security</h3>
          <button
            className={styles.editButton}
            onClick={() => setIsEditing(!isEditing)}
          >
            <EditIcon width={16} height={16} />
            Edit
          </button>
        </div>

        {/* PASSWORD MANAGEMENT Sub-section */}
        <div className={styles.sectionBanner}>
          <span className={styles.bannerText}>PASSWORD MANAGEMENT</span>
        </div>

        <div className={styles.formContainer}>
          <div className={styles.formField}>
            <label className={styles.label}>Your Password</label>
            <p className={styles.displayText}>
              {formData.password || "........."}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        {isEditing && (
          <div className={styles.actionButtons}>
            <button
              type="button"
              onClick={handleCancel}
              className={styles.cancelButton}
            >
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Manage Account Section */}
      <div className={styles.card}>
        <h3 className={styles.title}>Manage Account</h3>

        {/* DANGER ZONE Sub-section */}
        <div className={styles.dangerBanner}>
          <span className={styles.bannerText}>DANGER ZONE</span>
        </div>

        <div className={styles.formContainer}>
          <button className={styles.deleteButton}>Delete Account</button>
        </div>
      </div>
    </div>
  );
}
