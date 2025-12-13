"use client";

import EditIcon from "@/components/icons/EditIcon";
import { getGuestById, updateGuestProfile } from "@/lib/api/guests";
import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./styles/YourDetailsView.module.scss";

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
  const [isSaving, setIsSaving] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Fetch guest data when component mounts
  useEffect(() => {
    const fetchGuestData = async () => {
      try {
        setIsLoading(true);
        setError(null);

        // Get guest ID - for now using "2" for testing
        // TODO: Replace with actual user ID from auth store or token
        // const guestId = user?.id || localStorage.getItem("guestId") || "2";
        const guestId = "2";

        // Log for debugging
        const apiBaseUrl =
          process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:9191/api";
        console.log("🌐 Fetching guest data:", {
          guestId,
          apiBaseUrl,
          fullUrl: `${apiBaseUrl}/master/guests/${guestId}`,
          frontendProtocol: window.location.protocol,
          frontendOrigin: window.location.origin,
        });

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
        }
      } catch (err: unknown) {
        console.error("❌ Error fetching guest data:", err);

        // Detailed error logging for debugging
        const error = err as {
          code?: string;
          message?: string;
          response?: { status?: number; data?: { message?: string } };
        };
        if (error.code === "ERR_NETWORK" || error.message === "Network Error") {
          const apiBaseUrl =
            process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:9191/api";
          const frontendProtocol = window.location.protocol;
          const apiProtocol = apiBaseUrl.startsWith("https") ? "https" : "http";

          console.error("Network Error Details:", {
            frontendProtocol,
            apiProtocol,
            protocolMismatch:
              frontendProtocol === "https:" && apiProtocol === "http",
            apiBaseUrl,
            errorCode: error.code,
            errorMessage: error.message,
          });

          // Check for mixed content issue
          if (frontendProtocol === "https:" && apiProtocol === "http") {
            setError(
              "Mixed Content Error: Frontend is HTTPS but API is HTTP. Please use HTTPS for API or run frontend on HTTP."
            );
          } else {
            // CORS error - backend is not sending Access-Control-Allow-Origin header
            setError(
              "CORS Error: The backend API is not configured to allow requests from this origin. Please configure CORS on the backend to allow 'http://localhost:3000'. See CORS_ISSUE.md for details."
            );
          }
        } else if (error.response?.status === 404) {
          setError("Guest profile not found");
        } else if (error.response?.status === 401) {
          setError("Unauthorized: Please log in again");
        } else {
          setError(
            error.response?.data?.message ||
              error.message ||
              "Failed to load profile data"
          );
        }
        // Keep default/empty data on error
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

  const handleInputChange = (field: keyof ExtendedFormData, value: string) => {
    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      // Update address string when address fields change
      if (
        field.startsWith("address") ||
        field === "city" ||
        field === "state" ||
        field === "country" ||
        field === "postalCode"
      ) {
        const parts = [
          updated.addressLine1,
          updated.addressLine2,
          updated.city,
          updated.state,
          updated.postalCode,
          updated.country,
        ].filter(Boolean);
        updated.address = parts.join("\n");
      }
      return updated;
    });
  };

  const handleSave = async () => {
    try {
      setIsSaving(true);
      setError(null);

      // Map form data to API payload format (using GuestProfile structure)
      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        gender: formData.gender as "MALE" | "FEMALE" | "OTHER",
        dob: formData.dob, // Already in YYYY-MM-DD format
        profilePicUrl: formData.profilePicUrl || formData.profilePic, // Use profilePicUrl from GuestProfile
        addressLine1: formData.addressLine1,
        addressLine2: formData.addressLine2,
        city: formData.city,
        state: formData.state,
        country: formData.country,
        postalCode: formData.postalCode,
        preferences: formData.preferences || {}, // Use preferences from GuestProfile
      };

      console.log("Saving profile:", payload);

      // Uses JWT token from localStorage (handled by axios interceptor)
      const response = await updateGuestProfile(payload);

      if (response.success) {
        // Update original data to reflect saved changes
        setOriginalData(formData);
        setIsEditing(false);

        // Optionally refetch to get the latest data
        // await fetchGuestData();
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
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData(originalData); // Reset to original fetched data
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

              // Use Next.js Image for all images (with unoptimized for external URLs)
              if (
                imageSrc.startsWith("http://") ||
                imageSrc.startsWith("https://")
              ) {
                return (
                  <Image
                    src={imageSrc}
                    alt="Profile"
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                    unoptimized
                    onError={() => {
                      if (!shouldUseFallback) {
                        setImageError(true);
                      }
                    }}
                  />
                );
              } else {
                return (
                  <Image
                    src={imageSrc}
                    alt="Profile"
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                    onError={() => {
                      if (!shouldUseFallback) {
                        setImageError(true);
                      }
                    }}
                  />
                );
              }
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
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) =>
                    handleInputChange("firstName", e.target.value)
                  }
                  className={styles.input}
                />
              ) : (
                <p className={styles.displayText}>{formData.firstName}</p>
              )}
            </div>
            <div className={styles.formField}>
              <label className={styles.label}>Last Name</label>
              {isEditing ? (
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) =>
                    handleInputChange("lastName", e.target.value)
                  }
                  className={styles.input}
                />
              ) : (
                <p className={styles.displayText}>{formData.lastName}</p>
              )}
            </div>
            <div className={styles.formField}>
              <label className={styles.label}>Date of Birth</label>
              {isEditing ? (
                <input
                  type="date"
                  value={formData.dob}
                  onChange={(e) => handleInputChange("dob", e.target.value)}
                  max={new Date().toISOString().slice(0, 10)}
                  className={styles.input}
                />
              ) : (
                <p className={styles.displayText}>
                  {formatDateOfBirth(formData.dob)}
                </p>
              )}
            </div>
            <div className={styles.formField}>
              <label className={styles.label}>Gender</label>
              {isEditing ? (
                <select
                  value={formData.gender}
                  onChange={(e) => handleInputChange("gender", e.target.value)}
                  className={styles.input}
                >
                  <option value="">Select Gender</option>
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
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
              {isEditing ? (
                <input
                  type="tel"
                  value={formData.mobile}
                  onChange={(e) => handleInputChange("mobile", e.target.value)}
                  className={styles.input}
                />
              ) : (
                <p className={styles.displayText}>{formData.mobile}</p>
              )}
            </div>

            <div className={styles.formField}>
              <label className={styles.label}>Email Address</label>
              {isEditing ? (
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  className={styles.input}
                />
              ) : (
                <p className={styles.displayText}>{formData.email}</p>
              )}
            </div>
          </div>
        </div>

        {/* MAILING ADDRESS Sub-section */}
        <div className={styles.sectionBanner}>
          <span className={styles.bannerText}>MAILING ADDRESS</span>
        </div>

        <div className={styles.formContainer}>
          {isEditing ? (
            <>
              <div className={styles.formField}>
                <label className={styles.label}>Address Line 1</label>
                <input
                  type="text"
                  value={formData.addressLine1}
                  onChange={(e) =>
                    handleInputChange("addressLine1", e.target.value)
                  }
                  className={styles.input}
                  placeholder="Street address"
                />
              </div>
              <div className={styles.formField}>
                <label className={styles.label}>Address Line 2</label>
                <input
                  type="text"
                  value={formData.addressLine2}
                  onChange={(e) =>
                    handleInputChange("addressLine2", e.target.value)
                  }
                  className={styles.input}
                  placeholder="Apartment, suite, etc."
                />
              </div>
              <div className={styles.formGrid}>
                <div className={styles.formField}>
                  <label className={styles.label}>City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    className={styles.input}
                  />
                </div>
                <div className={styles.formField}>
                  <label className={styles.label}>State</label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => handleInputChange("state", e.target.value)}
                    className={styles.input}
                  />
                </div>
              </div>
              <div className={styles.formGrid}>
                <div className={styles.formField}>
                  <label className={styles.label}>Country</label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) =>
                      handleInputChange("country", e.target.value)
                    }
                    className={styles.input}
                  />
                </div>
                <div className={styles.formField}>
                  <label className={styles.label}>Postal Code</label>
                  <input
                    type="text"
                    value={formData.postalCode}
                    onChange={(e) =>
                      handleInputChange("postalCode", e.target.value)
                    }
                    className={styles.input}
                  />
                </div>
              </div>
              <div className={styles.formField}>
                <label className={styles.label}>Profile Picture URL</label>
                <input
                  type="url"
                  value={formData.profilePicUrl || formData.profilePic}
                  onChange={(e) => {
                    handleInputChange("profilePicUrl", e.target.value);
                    handleInputChange("profilePic", e.target.value); // Keep alias in sync
                  }}
                  className={styles.input}
                  placeholder="https://example.com/profile.jpg"
                />
              </div>
            </>
          ) : (
            <div className={styles.formField}>
              <label className={styles.label}>Address</label>
              <p className={styles.displayText}>
                {formData.address?.split("\n").map((line, index) => (
                  <span key={index}>
                    {line}
                    {index < formData.address!.split("\n").length - 1 && <br />}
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
              onClick={handleSave}
              className={styles.saveButton}
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
            <button
              onClick={handleCancel}
              className={styles.cancelButton}
              disabled={isSaving}
            >
              Cancel
            </button>
          </div>
        )}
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
            {isEditing ? (
              <input
                type="password"
                value={formData.password || ""}
                onChange={(e) => handleInputChange("password", e.target.value)}
                className={styles.input}
                placeholder="Enter new password"
              />
            ) : (
              <p className={styles.displayText}>
                {formData.password || "........."}
              </p>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        {isEditing && (
          <div className={styles.actionButtons}>
            <button
              onClick={handleSave}
              className={styles.saveButton}
              disabled={isSaving}
            >
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
            <button
              onClick={handleCancel}
              className={styles.cancelButton}
              disabled={isSaving}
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
