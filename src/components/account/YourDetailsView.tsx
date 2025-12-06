"use client";

import Image from "next/image";
import { useState } from "react";
import type { UserData } from "../../types/account";
import EditIcon from "../icons/EditIcon";
import styles from "./styles/YourDetailsView.module.scss";

interface YourDetailsViewProps {
  isEditing: boolean;
  setIsEditing: (value: boolean) => void;
}

const defaultUserData: UserData = {
  firstName: "Adrian",
  lastName: "Adrian",
  email: "adriancapling@gmail.com",
  mobile: "+1 512-670-3358",
  gender: "MALE",
  dob: "1989-04-27",
  profilePic: "/images/account/profile.png",
  rewardLevel: "Gold",
  rewardPoints: 34900,
  address: "8700 Brodie Ln #1817\nAustin, Texas(TX), 78745, United States",
  password: ".........",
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

  const formatDateOfBirth = (dateString: string) => {
    if (!dateString) return "Not set";
    const date = new Date(dateString);
    const month = date.toLocaleDateString("en-US", { month: "short" });
    const day = date.getDate();
    const year = date.getFullYear();
    return `${month} ${day}, ${year}`;
  };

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
          <div className={styles.formField}>
            <label className={styles.label}>Address</label>
            {isEditing ? (
              <textarea
                value={formData.address || ""}
                onChange={(e) => handleInputChange("address", e.target.value)}
                className={styles.textarea}
                rows={3}
              />
            ) : (
              <p className={styles.displayText}>
                {formData.address?.split("\n").map((line, index) => (
                  <span key={index}>
                    {line}
                    {index < formData.address!.split("\n").length - 1 && <br />}
                  </span>
                )) || "Not set"}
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
            <button onClick={handleSave} className={styles.saveButton}>
              Save Changes
            </button>
            <button onClick={handleCancel} className={styles.cancelButton}>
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
