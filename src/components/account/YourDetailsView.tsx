"use client";

import Image from "next/image";
import { useState } from "react";
import type { UserData } from "../../types/account";
import styles from "./styles/YourDetailsView.module.scss";

interface YourDetailsViewProps {
  isEditing: boolean;
  setIsEditing: (value: boolean) => void;
}

const defaultUserData: UserData = {
  firstName: "Adrian",
  lastName: "Smith",
  email: "adrian.smith@example.com",
  mobile: "+1 (555) 123-4567",
  gender: "MALE",
  dob: "1990-05-15",
  profilePic: "",
  rewardLevel: "Gold",
  rewardPoints: 34900,
};

export default function YourDetailsView({
  isEditing,
  setIsEditing,
}: YourDetailsViewProps) {
  const [formData, setFormData] = useState<UserData>(defaultUserData);

  const handleInputChange = (field: keyof UserData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // TODO: Implement save functionality
    console.log("Saving:", formData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData(defaultUserData);
    setIsEditing(false);
  };

  return (
    <div className={styles.container}>
      {/* Row 1: Profile Picture */}
      <div className={styles.card}>
        <h3 className={styles.title}>Profile Picture</h3>
        <div className={styles.profileContainer}>
          <div className={styles.profileImage}>
            {formData.profilePic ? (
              <Image
                src={formData.profilePic}
                alt="Profile"
                width={128}
                height={128}
                className="w-full h-full object-cover"
              />
            ) : (
              <svg
                className={styles.profileImageIcon}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            )}
          </div>
          {isEditing && (
            <button className={styles.changePhotoButton}>Change Photo</button>
          )}
        </div>
      </div>

      {/* Row 2: Reward Information */}
      <div className={styles.card}>
        <h3 className={styles.title}>Reward Information</h3>
        <div className={styles.rewardInfo}>
          <div className={styles.rewardItem}>
            <p className={styles.rewardLabel}>Reward Level</p>
            <div className={styles.rewardLevel}>
              <span className={styles.rewardLevelText}>
                {formData.rewardLevel}
              </span>
              <svg
                className={styles.rewardLevelIcon}
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
            </div>
          </div>
          <div className={styles.rewardItem}>
            <p className={styles.rewardLabel}>Reward Points</p>
            <p className={styles.rewardPoints}>
              {formData.rewardPoints.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* Row 3: Personal Information Form */}
      <div className={styles.card}>
        <h3 className={styles.titleLarge}>Personal Information</h3>
        <div className={styles.formContainer}>
          {/* First Name & Last Name */}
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
          </div>

          {/* Email */}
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

          {/* Mobile */}
          <div className={styles.formField}>
            <label className={styles.label}>Mobile Number</label>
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

          {/* Gender & Date of Birth */}
          <div className={styles.formGrid}>
            <div className={styles.formField}>
              <label className={styles.label}>Gender</label>
              {isEditing ? (
                <select
                  value={formData.gender}
                  onChange={(e) => handleInputChange("gender", e.target.value)}
                  className={styles.select}
                >
                  <option value="MALE">Male</option>
                  <option value="FEMALE">Female</option>
                  <option value="OTHER">Other</option>
                </select>
              ) : (
                <p className={styles.displayText}>
                  {formData.gender === "MALE"
                    ? "Male"
                    : formData.gender === "FEMALE"
                      ? "Female"
                      : "Other"}
                </p>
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
                  {formData.dob
                    ? new Date(formData.dob).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : "Not set"}
                </p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className={styles.actionButtons}>
              <button onClick={handleSave} className={styles.saveButton}>
                Save Changes
              </button>
              <button onClick={handleCancel} className={styles.cancelButton}>
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
