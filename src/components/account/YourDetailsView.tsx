"use client";

import EditIcon from "@/components/icons/EditIcon";
import {
  getGuestById,
  updateGuestProfile,
  type GuestData,
} from "@/lib/api/guests";
import { getErrorMessage } from "@/lib/utils";
import { UpdateProfileSchema } from "@/schemas/profile";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import { useEffect, useState, useCallback, useMemo } from "react";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import styles from "./styles/YourDetailsView.module.scss";
import { COLORS } from "@/constants/colors";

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
  gender: "MALE" | "FEMALE" | "OTHER" | undefined; // Match schema type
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
}

const defaultExtendedData: ExtendedFormData = {
  firstName: "",
  lastName: "",
  gender: undefined,
  dob: "",
  profilePicUrl: "/images/account/profile.png",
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

// Helper function to format address string from address parts
const formatAddressString = (
  addressLine1: string,
  addressLine2: string,
  city: string,
  state: string,
  postalCode: string,
  country: string
): string => {
  const addressParts = [
    addressLine1,
    addressLine2,
    city,
    state,
    postalCode,
    country,
  ].filter(Boolean);
  return addressParts.join("\n");
};

// Helper function to map API response to ExtendedFormData
const mapGuestDataToFormData = (guestData: GuestData): ExtendedFormData => {
  const profile = guestData.profile;
  const profilePicUrl = profile?.profilePicUrl || "/images/account/profile.png";

  const mappedData: ExtendedFormData = {
    profileId: profile?.profileId,
    firstName: profile?.firstName || guestData.email?.split("@")[0] || "",
    lastName: profile?.lastName || "",
    gender: profile?.gender || undefined,
    dob: profile?.dob ? profile.dob.split("T")[0] : "", // Convert ISO date to YYYY-MM-DD
    profilePicUrl: profilePicUrl,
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
    address: "", // Will be set by caller
  };

  // Format address string for display
  mappedData.address = formatAddressString(
    mappedData.addressLine1,
    mappedData.addressLine2,
    mappedData.city,
    mappedData.state,
    mappedData.postalCode,
    mappedData.country
  );

  return mappedData;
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
      gender: undefined,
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

  // Helper function to update form with mapped data
  const updateFormWithData = useCallback(
    (data: ExtendedFormData) => {
      reset({
        firstName: data.firstName,
        lastName: data.lastName,
        gender: data.gender,
        dob: data.dob,
        profilePicUrl: data.profilePicUrl,
        addressLine1: data.addressLine1,
        addressLine2: data.addressLine2,
        city: data.city,
        state: data.state,
        country: data.country,
        postalCode: data.postalCode,
      });
    },
    [reset]
  );

  // Helper function to build updated form data
  const buildUpdatedFormData = useCallback(
    (data: UpdateProfileFormData): ExtendedFormData => ({
      ...formData,
      firstName: data.firstName,
      lastName: data.lastName,
      gender: data.gender,
      dob: data.dob,
      profilePicUrl: data.profilePicUrl || "/images/account/profile.png",
      addressLine1: data.addressLine1 || "",
      addressLine2: data.addressLine2 || "",
      city: data.city || "",
      state: data.state || "",
      country: data.country || "",
      postalCode: data.postalCode || "",
    }),
    [formData]
  );

  // Helper function to load guest profile data
  const loadGuestProfile = useCallback(
    async (guestId: string): Promise<ExtendedFormData | null> => {
      const response = await getGuestById(guestId);

      if (response.success && response.data) {
        return mapGuestDataToFormData(response.data);
      }

      return null;
    },
    []
  );

  // Fetch guest data when component mounts
  useEffect(() => {
    const initializeProfile = async () => {
      try {
        setIsLoading(true);
        setError(null);

        const guestId = "2";
        const profileData = await loadGuestProfile(guestId);

        if (profileData) {
          setFormData(profileData);
          setOriginalData(profileData);
          updateFormWithData(profileData);
        }
      } catch (err: unknown) {
        // Don't set error state - allow UI to render with default data
      } finally {
        setIsLoading(false);
      }
    };

    initializeProfile();
  }, [loadGuestProfile, updateFormWithData]);

  // Reset image error when profile picture changes
  useEffect(() => {
    setImageError(false);
  }, [formData.profilePicUrl]);

  const onSubmit = useCallback(
    async (data: UpdateProfileFormData) => {
      try {
        setError(null);

        const payload = {
          firstName: data.firstName,
          lastName: data.lastName,
          gender: data.gender as "MALE" | "FEMALE" | "OTHER",
          dob: data.dob,
          profilePicUrl: data.profilePicUrl || "/images/account/profile.png",
          addressLine1: data.addressLine1 || "",
          addressLine2: data.addressLine2 || "",
          city: data.city || "",
          state: data.state || "",
          country: data.country || "",
          postalCode: data.postalCode || "",
          preferences: formData.preferences || {},
        };

        const response = await updateGuestProfile(payload);

        if (response.success) {
          const updatedData = buildUpdatedFormData(data);
          setFormData(updatedData);
          setOriginalData(updatedData);
          setIsEditing(false);
        } else {
          setError(response.message || "Failed to save profile");
        }
      } catch (err: unknown) {
        setError(getErrorMessage(err, "Failed to save profile data"));
      }
    },
    [formData.preferences, buildUpdatedFormData, setIsEditing]
  );

  const handleCancel = useCallback(() => {
    setFormData(originalData);
    updateFormWithData(originalData);
    setIsEditing(false);
  }, [originalData, updateFormWithData, setIsEditing]);

  const formatDateOfBirth = useCallback((dateString: string) => {
    if (!dateString) return "Not set";
    const date = new Date(dateString);
    const month = date.toLocaleDateString("en-US", { month: "short" });
    const day = date.getDate();
    const year = date.getFullYear();
    return `${month} ${day}, ${year}`;
  }, []);

  // Calculate profile image source (must be before conditional returns)
  const imageConfig = useMemo(() => {
    const fallbackImage = "/images/account/profile.png";
    const profilePicUrl = formData.profilePicUrl;
    const shouldUseFallback =
      !profilePicUrl || profilePicUrl === fallbackImage || imageError;
    const imageSrc = shouldUseFallback ? fallbackImage : profilePicUrl;
    const isExternalUrl =
      imageSrc.startsWith("http://") || imageSrc.startsWith("https://");

    return { imageSrc, isExternalUrl, shouldUseFallback };
  }, [formData.profilePicUrl, imageError]);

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
          <p style={{ color: COLORS.errorRed }}>Error: {error}</p>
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
            <Image
              src={imageConfig.imageSrc}
              alt="Profile"
              width={128}
              height={128}
              className="w-full h-full object-cover"
              unoptimized={imageConfig.isExternalUrl}
              onError={() => {
                if (!imageConfig.shouldUseFallback) {
                  setImageError(true);
                }
              }}
            />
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
