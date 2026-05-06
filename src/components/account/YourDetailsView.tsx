"use client";

import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import { COLORS } from "@/constants/colors";
import { useRouter } from "@/i18n/navigation";
import {
  changeGuestPassword,
  deleteGuestAccount,
  getGuestProfile,
  updateGuestProfile,
  type GuestData,
} from "@/lib/api/guests";
import { COUNTRIES } from "@/lib/constants/countryCode";
import { getErrorMessage } from "@/lib/utils";
import { UpdateProfileSchema } from "@/schemas/profile";
import { logout as logoutAction } from "@/store/features/authSlice";
import { useAppDispatch } from "@/store/hooks";
import { zodResolver } from "@hookform/resolvers/zod";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
} from "react";
import Cropper, { type Area } from "react-easy-crop";
import { useForm } from "react-hook-form";
import type { z } from "zod";
import { addressDetails } from "../../../data/checkoutFormConfig";
import styles from "./styles/YourDetailsView.module.scss";

type UpdateProfileFormData = z.infer<typeof UpdateProfileSchema>;
type SuccessModalType = "profile" | "password";

interface YourDetailsViewProps {
  isEditing: boolean;
  setIsEditing: (value: boolean) => void;
}

const PHONE_CODE_OPTIONS = COUNTRIES.filter(
  (country, index, self) =>
    self.findIndex((current) => current.code === country.code) === index
);
const STATE_OPTIONS =
  addressDetails.find((field) => field.id === "state")?.options || [];
const COUNTRY_OPTIONS =
  addressDetails.find((field) => field.id === "country")?.options || [];
const MAX_PHONE_DIGITS = 15;
type HintField =
  | "firstName"
  | "lastName"
  | "addressLine1"
  | "addressLine2"
  | "city"
  | "postalCode";
const ADDRESS_MAX_LENGTH = 100;
const CITY_MAX_LENGTH = 90;
const POSTAL_CODE_MAX_LENGTH = 10;
const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 16;

const sanitizeNameInput = (value: string): string =>
  value
    .replace(/[^A-Za-z\s'-]/g, "")
    .replace(/\s{2,}/g, " ")
    .slice(0, 40);

const sanitizeAddressInput = (value: string): string =>
  value.replace(/[^A-Za-z0-9\s,.'#/\-]/g, "").slice(0, ADDRESS_MAX_LENGTH);

const sanitizeCityInput = (value: string): string =>
  value
    .replace(/[^A-Za-z\s]/g, "")
    .replace(/\s{2,}/g, " ")
    .slice(0, CITY_MAX_LENGTH);

const sanitizePostalCodeInput = (value: string): string =>
  value.replace(/[^A-Za-z0-9\s-]/g, "").slice(0, POSTAL_CODE_MAX_LENGTH);

const validatePasswordStrength = (value: string): string | null => {
  if (
    value.length < MIN_PASSWORD_LENGTH ||
    value.length > MAX_PASSWORD_LENGTH
  ) {
    return `Password must be ${MIN_PASSWORD_LENGTH}-${MAX_PASSWORD_LENGTH} characters long.`;
  }
  if (!/[A-Z]/.test(value)) {
    return "Password must include at least one uppercase letter.";
  }
  if (!/[a-z]/.test(value)) {
    return "Password must include at least one lowercase letter.";
  }
  if (!/[0-9]/.test(value)) {
    return "Password must include at least one number.";
  }
  if (!/[^A-Za-z0-9]/.test(value)) {
    return "Password must include at least one special character.";
  }
  return null;
};

const getMissingPasswordRequirements = (value: string): string[] => {
  const missing: string[] = [];
  if (
    value.length < MIN_PASSWORD_LENGTH ||
    value.length > MAX_PASSWORD_LENGTH
  ) {
    missing.push(`${MIN_PASSWORD_LENGTH}-${MAX_PASSWORD_LENGTH} characters`);
  }
  if (!/[A-Z]/.test(value)) {
    missing.push("one uppercase letter");
  }
  if (!/[a-z]/.test(value)) {
    missing.push("one lowercase letter");
  }
  if (!/[0-9]/.test(value)) {
    missing.push("one number");
  }
  if (!/[^A-Za-z0-9]/.test(value)) {
    missing.push("one special character");
  }
  return missing;
};

const getFirstAlphabet = (value: string): string => {
  const match = value.match(/[A-Za-z]/);
  return match ? match[0].toUpperCase() : "";
};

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
  profilePicUrl: "",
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

const normalizeDobForInput = (dob?: string): string => {
  if (!dob) return "";
  const raw = String(dob).trim();
  if (!raw) return "";

  // Already in input-ready format
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;

  // Common API/db format like "YYYY-MM-DD HH:mm:ss"
  const yearFirstMatch = raw.match(
    /^(\d{4})[-/](\d{1,2})[-/](\d{1,2})(?:\s|T|$)/
  );
  if (yearFirstMatch) {
    const [, year, month, day] = yearFirstMatch;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  const dayFirstMatch = raw.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
  if (dayFirstMatch) {
    const [, day, month, year] = dayFirstMatch;
    return `${year}-${month.padStart(2, "0")}-${day.padStart(2, "0")}`;
  }

  const parsed = Date.parse(raw);
  if (Number.isNaN(parsed)) return "";
  return new Date(parsed).toISOString().slice(0, 10);
};

const loadImage = (url: string): Promise<HTMLImageElement> =>
  new Promise((resolve, reject) => {
    const image = new window.Image();
    image.addEventListener("load", () => resolve(image));
    image.addEventListener("error", () =>
      reject(new Error("Failed to load image for cropping."))
    );
    image.src = url;
  });

const getCroppedImageDataUrl = async (
  imageSrc: string,
  pixelCrop: Area
): Promise<string> => {
  const image = await loadImage(imageSrc);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  if (!context) {
    throw new Error("Unable to process selected image.");
  }

  canvas.width = Math.max(1, Math.round(pixelCrop.width));
  canvas.height = Math.max(1, Math.round(pixelCrop.height));

  context.drawImage(
    image,
    pixelCrop.x,
    pixelCrop.y,
    pixelCrop.width,
    pixelCrop.height,
    0,
    0,
    canvas.width,
    canvas.height
  );

  return canvas.toDataURL("image/jpeg", 0.92);
};

// Helper function to map API response to ExtendedFormData
const mapGuestDataToFormData = (guestData: GuestData): ExtendedFormData => {
  const profile = guestData.profile;
  const profilePicUrl = profile?.profilePicUrl || "";

  const mappedData: ExtendedFormData = {
    profileId: profile?.profileId,
    firstName: profile?.firstName || guestData.email?.split("@")[0] || "",
    lastName: profile?.lastName || "",
    gender: profile?.gender || undefined,
    dob: normalizeDobForInput(profile?.dob),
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

type GuestProfileApiResponse = {
  data?: {
    guest?: {
      guestId?: string;
      email?: string;
      mobile?: string;
      dob?: string;
      dateOfBirth?: string;
      profile?: {
        firstName?: string;
        lastName?: string;
        gender?: "MALE" | "FEMALE" | "OTHER";
        dob?: string;
        dateOfBirth?: string;
        profilePicUrl?: string;
        addressLine1?: string;
        addressLine2?: string;
        city?: string;
        state?: string;
        country?: string;
        postalCode?: string;
        preferences?: Record<string, unknown>;
      };
    };
    profile?: {
      firstName?: string;
      lastName?: string;
      gender?: "MALE" | "FEMALE" | "OTHER";
      dob?: string;
      dateOfBirth?: string;
      profilePicUrl?: string;
      addressLine1?: string;
      addressLine2?: string;
      city?: string;
      state?: string;
      country?: string;
      postalCode?: string;
      preferences?: Record<string, unknown>;
    };
    firstName?: string;
    lastName?: string;
    gender?: "MALE" | "FEMALE" | "OTHER";
    dob?: string;
    dateOfBirth?: string;
    profilePicUrl?: string;
    addressLine1?: string;
    addressLine2?: string;
    city?: string;
    state?: string;
    country?: string;
    postalCode?: string;
    preferences?: Record<string, unknown>;
  };
};

const normalizeGuestResponse = (response: unknown): GuestData | null => {
  const typed = response as
    | {
        success?: boolean;
        data?: GuestData;
      }
    | GuestProfileApiResponse
    | undefined;

  // Old shape: { success, data: GuestData }
  if (
    typed &&
    "success" in typed &&
    typed.success &&
    typed.data &&
    "profile" in typed.data
  ) {
    return typed.data as GuestData;
  }

  // /guest/profile shape: { statusCode, data: { guest, firstName, ... } }
  const profileData = (typed as GuestProfileApiResponse)?.data;
  if (!profileData) return null;

  const guest = profileData.guest ?? {};
  const mergedProfile =
    profileData.guest?.profile ?? profileData.profile ?? profileData;
  const profileRecord = mergedProfile as Record<string, unknown>;
  const guestRecord = guest as Record<string, unknown>;
  const dobCandidate =
    mergedProfile.dob ??
    (typeof profileRecord.dateOfBirth === "string"
      ? profileRecord.dateOfBirth
      : undefined) ??
    (typeof guestRecord.dob === "string" ? guestRecord.dob : undefined) ??
    (typeof guestRecord.dateOfBirth === "string"
      ? guestRecord.dateOfBirth
      : undefined);

  return {
    guestId: String(guest.guestId ?? ""),
    email: guest.email ?? "",
    mobile: guest.mobile ?? "",
    isRegistered: true,
    isEmailVerified: false,
    isMobileVerified: false,
    isActive: true,
    isPromotionsOptIn: false,
    isWhatsappOptIn: false,
    createdAt: "",
    updatedAt: "",
    profile: {
      profileId: "",
      firstName: mergedProfile.firstName ?? "",
      lastName: mergedProfile.lastName ?? "",
      gender: mergedProfile.gender ?? "OTHER",
      dob: normalizeDobForInput(dobCandidate),
      profilePicUrl: mergedProfile.profilePicUrl ?? "",
      addressLine1: mergedProfile.addressLine1 ?? "",
      addressLine2: mergedProfile.addressLine2 ?? "",
      city: mergedProfile.city ?? "",
      state: mergedProfile.state ?? "",
      country: mergedProfile.country ?? "",
      postalCode: mergedProfile.postalCode ?? "",
      preferences: mergedProfile.preferences ?? {},
      isActive: true,
      createdAt: "",
      updatedAt: "",
    },
  };
};

export default function YourDetailsView({
  isEditing,
  setIsEditing,
}: YourDetailsViewProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const dobInputRef = useRef<HTMLInputElement | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const [isSecurityEditing, setIsSecurityEditing] = useState(false);
  const [securityError, setSecurityError] = useState<string | null>(null);
  const [isSecuritySubmitting, setIsSecuritySubmitting] = useState(false);
  const [passwordValidationMessage, setPasswordValidationMessage] = useState<
    string | null
  >(null);
  const [hasInteractedWithNewPassword, setHasInteractedWithNewPassword] =
    useState(false);
  const [showSecurityPasswords, setShowSecurityPasswords] = useState({
    current: false,
    next: false,
  });
  const [securityPasswords, setSecurityPasswords] = useState({
    currentPassword: "",
    newPassword: "",
  });
  const [formData, setFormData] =
    useState<ExtendedFormData>(defaultExtendedData);
  const [originalData, setOriginalData] =
    useState<ExtendedFormData>(defaultExtendedData);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [imageError, setImageError] = useState(false);
  const [selectedPhoneCode, setSelectedPhoneCode] = useState("+1");
  const [phoneInputValue, setPhoneInputValue] = useState("");
  const [phoneCodeWidth, setPhoneCodeWidth] = useState(72);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successModalType, setSuccessModalType] =
    useState<SuccessModalType>("profile");
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isDeletingAccount, setIsDeletingAccount] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<
    "phone" | "state" | "country" | null
  >(null);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(
    null
  );
  const [cropSourceUrl, setCropSourceUrl] = useState<string | null>(null);
  const [cropPosition, setCropPosition] = useState({ x: 0, y: 0 });
  const [cropZoom, setCropZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [inputHint, setInputHint] = useState<string | null>(null);
  const [activeHintField, setActiveHintField] = useState<HintField | null>(
    null
  );
  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = form;

  const missingPasswordRequirements = useMemo(
    () => getMissingPasswordRequirements(securityPasswords.newPassword.trim()),
    [securityPasswords.newPassword]
  );

  const showInputHint = useCallback((field: HintField, message: string) => {
    setActiveHintField(field);
    setInputHint(message);
    if (hintTimerRef.current) {
      clearTimeout(hintTimerRef.current);
    }
    hintTimerRef.current = setTimeout(() => {
      setInputHint(null);
      setActiveHintField(null);
    }, 2000);
  }, []);

  // Helper function to update form with mapped data
  const updateFormWithData = useCallback(
    (data: ExtendedFormData) => {
      const normalizedDob = normalizeDobForInput(data.dob);
      reset({
        firstName: data.firstName,
        lastName: data.lastName,
        gender: data.gender || "MALE",
        dob: normalizedDob,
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

  // Helper function to load guest profile data
  const loadGuestProfile =
    useCallback(async (): Promise<ExtendedFormData | null> => {
      const response = await getGuestProfile();
      const normalizedData = normalizeGuestResponse(response);
      return normalizedData ? mapGuestDataToFormData(normalizedData) : null;
    }, []);

  // Fetch guest data when component mounts
  useEffect(() => {
    const initializeProfile = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const profileData = await loadGuestProfile();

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

  useEffect(() => {
    return () => {
      if (uploadedPreviewUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(uploadedPreviewUrl);
      }
    };
  }, [uploadedPreviewUrl]);

  useEffect(() => {
    return () => {
      if (cropSourceUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(cropSourceUrl);
      }
    };
  }, [cropSourceUrl]);

  useEffect(() => {
    return () => {
      if (hintTimerRef.current) {
        clearTimeout(hintTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isSecurityEditing || !hasInteractedWithNewPassword) {
      setPasswordValidationMessage(null);
      return;
    }

    const timeoutId = setTimeout(() => {
      if (!securityPasswords.newPassword.trim()) {
        setPasswordValidationMessage(null);
        return;
      }
      if (missingPasswordRequirements.length > 0) {
        setPasswordValidationMessage(
          "Password must be 8–16 characters with at least one uppercase, lowercase, number, and special character."
        );
        return;
      }
      setPasswordValidationMessage("Password looks good.");
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [
    isSecurityEditing,
    hasInteractedWithNewPassword,
    securityPasswords.newPassword,
    missingPasswordRequirements,
  ]);

  const onSubmit = useCallback(
    async (data: UpdateProfileFormData) => {
      try {
        setError(null);
        const normalizedDob = normalizeDobForInput(data.dob || formData.dob);
        if (!normalizedDob) {
          setError("Please select a valid Date of Birth.");
          return;
        }
        const normalizedPhone = phoneInputValue.trim();
        if (
          !normalizedPhone ||
          normalizedPhone.length < 7 ||
          normalizedPhone.length > MAX_PHONE_DIGITS
        ) {
          setError("Please enter a valid phone number (7-15 digits).");
          return;
        }
        const fullMobile = normalizedPhone
          ? `${selectedPhoneCode}${normalizedPhone}`.trim()
          : "";

        const payload = {
          firstName: data.firstName,
          lastName: data.lastName,
          gender: data.gender as "MALE" | "FEMALE" | "OTHER",
          dob: `${normalizedDob}T00:00:00.000Z`,
          // mobile: fullMobile,
          profilePic: formData.profilePicUrl || "",
          addressLine1: data.addressLine1 || "",
          addressLine2: data.addressLine2 || "",
          city: data.city || "",
          state: data.state || "",
          country: data.country || "",
          postalCode: data.postalCode || "",
          preferences: formData.preferences || {},
        };

        const response = await updateGuestProfile(payload);
        const isUpdateSuccess =
          (typeof response?.success === "boolean" && response.success) ||
          ((response as { statusCode?: number })?.statusCode ?? 0) < 400;

        if (isUpdateSuccess) {
          setError(null);
          const refreshedProfile = await loadGuestProfile();
          if (refreshedProfile) {
            setFormData(refreshedProfile);
            setOriginalData(refreshedProfile);
            updateFormWithData(refreshedProfile);
          } else {
            const fallbackUpdated = {
              ...formData,
              ...data,
              dob: normalizedDob,
              mobile: fullMobile,
            };
            setFormData(fallbackUpdated);
            setOriginalData(fallbackUpdated);
            updateFormWithData(fallbackUpdated);
          }
          setActiveDropdown(null);
          setIsEditing(false);
          setSuccessModalType("profile");
          setShowSuccessModal(true);
        } else {
          setError(response.message || "Failed to save profile");
        }
      } catch (err: unknown) {
        setError(getErrorMessage(err, "Failed to save profile data"));
      }
    },
    [
      selectedPhoneCode,
      phoneInputValue,
      formData,
      formData.profilePicUrl,
      formData.preferences,
      loadGuestProfile,
      updateFormWithData,
      setIsEditing,
    ]
  );

  const handleCancel = useCallback(() => {
    setError(null);
    setFormData(originalData);
    updateFormWithData(originalData);
    if (uploadedPreviewUrl?.startsWith("blob:")) {
      URL.revokeObjectURL(uploadedPreviewUrl);
    }
    setUploadedPreviewUrl(null);
    if (cropSourceUrl?.startsWith("blob:")) {
      URL.revokeObjectURL(cropSourceUrl);
    }
    setCropSourceUrl(null);
    setIsEditing(false);
    setIsSecurityEditing(false);
  }, [
    originalData,
    updateFormWithData,
    setIsEditing,
    uploadedPreviewUrl,
    cropSourceUrl,
  ]);

  const formatDateOfBirth = useCallback((dateString: string) => {
    if (!dateString) return "Not set";
    const parsedTimestamp = Date.parse(dateString);
    if (Number.isNaN(parsedTimestamp)) return "Not set";
    const date = new Date(parsedTimestamp);
    const month = date.toLocaleDateString("en-US", { month: "short" });
    const day = date.getDate();
    const year = date.getFullYear();
    return `${month} ${day}, ${year}`;
  }, []);

  const selectedState = watch("state");
  const selectedCountry = watch("country");
  const dobValue = watch("dob");
  const firstNameValue = watch("firstName");
  const dobField = register("dob");

  // Calculate profile image source (must be before conditional returns)
  const imageConfig = useMemo(() => {
    const fallbackImage = "/images/account/profile.png";
    const profilePicUrl = (
      uploadedPreviewUrl ||
      formData.profilePicUrl ||
      ""
    ).trim();
    const shouldUseFallback = !profilePicUrl || profilePicUrl === fallbackImage;
    const imageSrc = shouldUseFallback ? "" : profilePicUrl;
    const isExternalUrl =
      imageSrc.startsWith("http://") || imageSrc.startsWith("https://");
    const shouldRenderImage = Boolean(imageSrc) && !imageError;

    return { imageSrc, isExternalUrl, shouldRenderImage };
  }, [uploadedPreviewUrl, formData.profilePicUrl, imageError]);

  const avatarInitial = useMemo(() => {
    const nameCandidate = isEditing ? firstNameValue : formData.firstName;
    const firstAlphabet = getFirstAlphabet((nameCandidate || "").trim());
    return firstAlphabet || "G";
  }, [isEditing, firstNameValue, formData.firstName]);

  const handlePhotoSelection = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const selectedFile = event.target.files?.[0];
      if (!selectedFile) return;

      if (!selectedFile.type.startsWith("image/")) return;

      if (cropSourceUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(cropSourceUrl);
      }

      const nextCropSourceUrl = URL.createObjectURL(selectedFile);
      setCropSourceUrl(nextCropSourceUrl);
      setCropPosition({ x: 0, y: 0 });
      setCropZoom(1);
      setCroppedAreaPixels(null);
      event.target.value = "";
    },
    [cropSourceUrl]
  );

  const handleCropComplete = useCallback((_: Area, pixelArea: Area) => {
    setCroppedAreaPixels(pixelArea);
  }, []);

  const handleApplyCrop = useCallback(async () => {
    if (!cropSourceUrl || !croppedAreaPixels) return;

    try {
      const croppedImageDataUrl = await getCroppedImageDataUrl(
        cropSourceUrl,
        croppedAreaPixels
      );

      if (uploadedPreviewUrl?.startsWith("blob:")) {
        URL.revokeObjectURL(uploadedPreviewUrl);
      }

      setUploadedPreviewUrl(croppedImageDataUrl);
      setFormData((prev) => ({
        ...prev,
        profilePicUrl: croppedImageDataUrl,
      }));
      setValue("profilePicUrl", croppedImageDataUrl, {
        shouldDirty: true,
        shouldValidate: true,
      });
      setImageError(false);
      if (cropSourceUrl.startsWith("blob:")) {
        URL.revokeObjectURL(cropSourceUrl);
      }
      setCropSourceUrl(null);
    } catch {
      setError("Could not crop the selected image. Please try another photo.");
    }
  }, [cropSourceUrl, croppedAreaPixels, uploadedPreviewUrl, setValue]);

  const handleCancelCrop = useCallback(() => {
    if (cropSourceUrl?.startsWith("blob:")) {
      URL.revokeObjectURL(cropSourceUrl);
    }
    setCropSourceUrl(null);
  }, [cropSourceUrl]);

  const parsedMobile = useMemo(() => {
    const cleanedMobile = (formData.mobile || "").trim();
    const matchedCode = PHONE_CODE_OPTIONS.find((code) =>
      cleanedMobile.startsWith(code.code)
    );

    if (matchedCode) {
      return {
        code: matchedCode.code,
        number: cleanedMobile.replace(matchedCode.code, "").trim(),
      };
    }

    return {
      code: "+1",
      number: cleanedMobile,
    };
  }, [formData.mobile]);

  const handleStartEditing = useCallback(() => {
    setError(null);
    setActiveDropdown(null);
    setSelectedPhoneCode(parsedMobile.code);
    setPhoneInputValue(parsedMobile.number);
    setIsEditing(true);
  }, [parsedMobile.code, parsedMobile.number, setIsEditing]);

  const handleSecurityEdit = useCallback(() => {
    setSecurityError(null);
    setPasswordValidationMessage(null);
    setHasInteractedWithNewPassword(false);
    setIsSecurityEditing(true);
  }, []);

  const handleSecurityCancel = useCallback(() => {
    setSecurityError(null);
    setPasswordValidationMessage(null);
    setHasInteractedWithNewPassword(false);
    setSecurityPasswords({
      currentPassword: "",
      newPassword: "",
    });
    setShowSecurityPasswords({
      current: false,
      next: false,
    });
    setIsSecurityEditing(false);
  }, []);

  const handleSecuritySave = useCallback(async () => {
    const currentPassword = securityPasswords.currentPassword.trim();
    const newPassword = securityPasswords.newPassword.trim();

    if (!currentPassword || !newPassword) {
      setSecurityError("Please fill in both current and new password.");
      return;
    }

    if (currentPassword === newPassword) {
      setSecurityError("New password must be different from current password.");
      return;
    }

    const passwordValidationError = validatePasswordStrength(newPassword);
    if (passwordValidationError) {
      setSecurityError(null);
      setHasInteractedWithNewPassword(true);
      setPasswordValidationMessage(
        "Password must be 8–16 characters with at least one uppercase, lowercase, number, and symbol."
      );
      return;
    }

    try {
      setSecurityError(null);
      setIsSecuritySubmitting(true);
      const response = await changeGuestPassword({
        currentPassword,
        newPassword,
      });
      const isUpdateSuccess =
        (typeof response?.success === "boolean" && response.success) ||
        ((response as { statusCode?: number })?.statusCode ?? 0) < 400;

      if (isUpdateSuccess) {
        setSecurityPasswords({
          currentPassword: "",
          newPassword: "",
        });
        setPasswordValidationMessage(null);
        setHasInteractedWithNewPassword(false);
        setShowSecurityPasswords({
          current: false,
          next: false,
        });
        setIsSecurityEditing(false);
        setSuccessModalType("password");
        setShowSuccessModal(true);
      } else {
        setSecurityError(response?.message || "Failed to update password");
      }
    } catch (err: unknown) {
      const fallbackError = getErrorMessage(err, "Failed to update password");
      if (fallbackError.includes("data and hash arguments required")) {
        setSecurityError(
          "Password could not be changed. Please verify your current password and try again."
        );
      } else {
        setSecurityError(fallbackError);
      }
    } finally {
      setIsSecuritySubmitting(false);
    }
  }, [securityPasswords.currentPassword, securityPasswords.newPassword]);

  const handleOpenDeleteModal = useCallback(() => {
    setDeleteError(null);
    setShowDeleteModal(true);
  }, []);

  const handleCloseDeleteModal = useCallback(() => {
    setDeleteError(null);
    setShowDeleteModal(false);
  }, []);

  const handleConfirmDeleteAccount = useCallback(async () => {
    try {
      setDeleteError(null);
      setIsDeletingAccount(true);
      const response = await deleteGuestAccount();
      const isDeleteSuccess =
        (typeof response?.success === "boolean" && response.success) ||
        ((response as { statusCode?: number })?.statusCode ?? 0) < 400;

      if (isDeleteSuccess) {
        dispatch(logoutAction());
        setShowDeleteModal(false);
        router.push("/");
      } else {
        setDeleteError(response?.message || "Failed to delete account");
      }
    } catch (err: unknown) {
      setDeleteError(getErrorMessage(err, "Failed to delete account"));
    } finally {
      setIsDeletingAccount(false);
    }
  }, [dispatch, router]);

  useEffect(() => {
    if (!isEditing) return;
    const selectedCountry =
      PHONE_CODE_OPTIONS.find(
        (country) => country.code === selectedPhoneCode
      ) || PHONE_CODE_OPTIONS[0];
    const text = `${selectedCountry.code} (${selectedCountry.short})`;
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");
    if (!context) return;
    context.font = "500 14px Poppins";
    const measuredWidth = Math.ceil(context.measureText(text).width) + 20;
    setPhoneCodeWidth(Math.max(72, measuredWidth));
  }, [selectedPhoneCode, isEditing]);

  useEffect(() => {
    if (!isEditing) return;
    const handleOutsideClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const clickedInsideCustom =
        target.closest(`.${styles.customSelectWrapper}`) ||
        target.closest(`.${styles.countryDropdown}`);
      if (!clickedInsideCustom) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [isEditing]);

  useEffect(() => {
    if (!showDeleteModal) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        handleCloseDeleteModal();
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [showDeleteModal, handleCloseDeleteModal]);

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

  return (
    <div className={styles.container}>
      {/* Personal Information Section */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3 className={styles.title}>Personal Information</h3>
          {isEditing ? (
            <button
              className={styles.headerCancelButton}
              onClick={handleCancel}
            >
              Cancel
            </button>
          ) : (
            <button className={styles.editButton} onClick={handleStartEditing}>
              <Image
                src="/icons/edit-cart.svg"
                alt=""
                width={14}
                height={14}
                aria-hidden="true"
              />
              Edit
            </button>
          )}
        </div>
        {error && (
          <p className={styles.errorText} style={{ color: COLORS.errorRed }}>
            {error}
          </p>
        )}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.profileContainer}>
            <div className={styles.profileImage}>
              {imageConfig.shouldRenderImage ? (
                <Image
                  src={imageConfig.imageSrc}
                  alt="Profile"
                  width={128}
                  height={128}
                  className="w-full h-full object-cover"
                  unoptimized={imageConfig.isExternalUrl}
                  onError={() => setImageError(true)}
                />
              ) : (
                <span className={styles.profileInitial} aria-hidden="true">
                  {avatarInitial}
                </span>
              )}
            </div>
            {isEditing && (
              <>
                <button
                  type="button"
                  className={styles.changePhotoButton}
                  onClick={() => photoInputRef.current?.click()}
                >
                  <Image
                    src="/icons/photo-camera.svg"
                    alt=""
                    width={14}
                    height={14}
                    aria-hidden="true"
                  />
                  Change Photo
                </button>
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/*"
                  className={styles.hiddenFileInput}
                  onChange={handlePhotoSelection}
                />
              </>
            )}
          </div>

          {/* PERSONAL INFORMATION Sub-section */}
          <div className={styles.sectionBanner}>
            <span className={styles.bannerText}>PERSONAL INFORMATION</span>
          </div>

          <div className={styles.formContainer}>
            <div className={styles.formGrid}>
              <div className={styles.formField}>
                <label className={styles.label}>
                  First Name <span className={styles.requiredMark}>*</span>
                </label>
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      {...register("firstName", {
                        onChange: (event) => {
                          const rawValue = event.target.value;
                          const sanitizedValue = sanitizeNameInput(rawValue);
                          if (rawValue !== sanitizedValue) {
                            showInputHint(
                              "firstName",
                              "Special characters are not allowed"
                            );
                          }
                          event.target.value = sanitizedValue;
                        },
                      })}
                      className={styles.input}
                      maxLength={40}
                    />
                    {errors.firstName && (
                      <p className={styles.errorText}>
                        {errors.firstName.message}
                      </p>
                    )}
                    {!errors.firstName &&
                      activeHintField === "firstName" &&
                      inputHint && (
                        <p className={styles.hintText}>{inputHint}</p>
                      )}
                  </>
                ) : (
                  <p className={styles.displayText}>{formData.firstName}</p>
                )}
              </div>
              <div className={styles.formField}>
                <label className={styles.label}>
                  Last Name <span className={styles.requiredMark}>*</span>
                </label>
                {isEditing ? (
                  <>
                    <input
                      type="text"
                      {...register("lastName", {
                        onChange: (event) => {
                          const rawValue = event.target.value;
                          const sanitizedValue = sanitizeNameInput(rawValue);
                          if (rawValue !== sanitizedValue) {
                            showInputHint(
                              "lastName",
                              "Special characters are not allowed"
                            );
                          }
                          event.target.value = sanitizedValue;
                        },
                      })}
                      className={styles.input}
                      maxLength={40}
                    />
                    {errors.lastName && (
                      <p className={styles.errorText}>
                        {errors.lastName.message}
                      </p>
                    )}
                    {!errors.lastName &&
                      activeHintField === "lastName" &&
                      inputHint && (
                        <p className={styles.hintText}>{inputHint}</p>
                      )}
                  </>
                ) : (
                  <p className={styles.displayText}>{formData.lastName}</p>
                )}
              </div>
              <div className={styles.formField}>
                <label className={styles.label}>
                  Date of Birth <span className={styles.requiredMark}>*</span>
                </label>
                {isEditing ? (
                  <>
                    <div className={styles.dateFieldWrapper}>
                      <input
                        id="account-dob"
                        type="date"
                        {...dobField}
                        value={dobValue || ""}
                        onChange={(event) => {
                          dobField.onChange(event);
                          setValue("dob", event.target.value, {
                            shouldDirty: true,
                            shouldValidate: true,
                          });
                        }}
                        ref={(element) => {
                          dobField.ref(element);
                          dobInputRef.current = element;
                        }}
                        max={new Date().toISOString().slice(0, 10)}
                        className={`${styles.input} ${styles.dateInput}`}
                      />
                      <button
                        type="button"
                        className={styles.dateIconButton}
                        aria-label="Open calendar"
                        onClick={() => {
                          const dateInput = dobInputRef.current;
                          if (!dateInput) return;
                          if (typeof dateInput.showPicker === "function") {
                            dateInput.showPicker();
                            return;
                          }
                          dateInput.focus();
                          dateInput.click();
                        }}
                      >
                        <Image
                          src="/icons/booking-widget/calendar_month.svg"
                          alt=""
                          width={16}
                          height={16}
                        />
                      </button>
                    </div>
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
            </div>

            {/* Keep schema-required value in sync without displaying the field */}
            <input type="hidden" {...register("gender")} />
            {isEditing && (errors.gender || errors.profilePicUrl) && (
              <p className={styles.errorText}>
                {errors.gender?.message || errors.profilePicUrl?.message}
              </p>
            )}

            <div className={styles.formGridTwoInThree}>
              <div className={styles.formField}>
                <label className={styles.label}>
                  Phone No. <span className={styles.requiredMark}>*</span>
                </label>
                {isEditing ? (
                  <div className={styles.phoneWrapper}>
                    <div
                      className={styles.countryDropdown}
                      style={{ width: phoneCodeWidth }}
                    >
                      <button
                        type="button"
                        className={styles.countryTrigger}
                        disabled
                        aria-disabled="true"
                      >
                        <span>
                          {(() => {
                            const selected = PHONE_CODE_OPTIONS.find(
                              (country) => country.code === selectedPhoneCode
                            );
                            return selected
                              ? `${selected.code} (${selected.short})`
                              : selectedPhoneCode;
                          })()}
                        </span>
                        <span
                          className={`${styles.countryArrow} ${
                            activeDropdown === "phone" ? styles.arrowOpen : ""
                          }`}
                        >
                          <Image
                            src="/images/svg/BlackArrow-dropDown.svg"
                            alt=""
                            width={8}
                            height={8}
                          />
                        </span>
                      </button>

                      {activeDropdown === "phone" && (
                        <div
                          className={styles.countryPanel}
                          role="listbox"
                          style={{ minWidth: 170 }}
                        >
                          {PHONE_CODE_OPTIONS.map((country) => {
                            const isSelected =
                              selectedPhoneCode === country.code;
                            return (
                              <button
                                key={`${country.name}-${country.code}`}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                className={`${styles.countryOption} ${
                                  isSelected ? styles.countryOptionSelected : ""
                                }`}
                                onClick={() => {
                                  setSelectedPhoneCode(country.code);
                                  setActiveDropdown(null);
                                }}
                                onMouseDown={(event) => event.stopPropagation()}
                              >
                                <span className={styles.countryOptionCode}>
                                  {`${country.code} (${country.short})`}
                                </span>
                                <span className={styles.countryOptionName}>
                                  {country.name}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                    <input
                      type="text"
                      className={styles.phoneInput}
                      value={phoneInputValue}
                      readOnly
                      maxLength={MAX_PHONE_DIGITS}
                    />
                  </div>
                ) : (
                  <p className={styles.displayText}>
                    {parsedMobile.number
                      ? `${parsedMobile.code} ${parsedMobile.number}`.trim()
                      : formData.mobile}
                  </p>
                )}
              </div>

              <div className={styles.formField}>
                <label className={styles.label}>
                  Email Address <span className={styles.requiredMark}>*</span>
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    className={styles.input}
                    defaultValue={formData.email}
                    readOnly
                  />
                ) : (
                  <p className={styles.displayText}>{formData.email}</p>
                )}
              </div>
              <div className={styles.gridSpacer} aria-hidden="true" />
            </div>
          </div>

          {/* MAILING ADDRESS Sub-section */}
          <div className={styles.sectionBanner}>
            <span className={styles.bannerText}>MAILING ADDRESS</span>
          </div>

          <div className={styles.formContainer}>
            {isEditing ? (
              <>
                <div className={styles.formGridTwoColumns}>
                  <div className={styles.formField}>
                    <label className={styles.label}>
                      Address Line 1{" "}
                      <span className={styles.requiredMark}>*</span>
                    </label>
                    <input
                      type="text"
                      {...register("addressLine1", {
                        onChange: (event) => {
                          const rawValue = event.target.value;
                          const sanitizedValue = sanitizeAddressInput(rawValue);
                          if (rawValue !== sanitizedValue) {
                            showInputHint(
                              "addressLine1",
                              "Special characters are not allowed"
                            );
                          }
                          event.target.value = sanitizedValue;
                        },
                      })}
                      className={styles.input}
                      placeholder="Enter Address Line 1"
                      maxLength={ADDRESS_MAX_LENGTH}
                    />
                    {errors.addressLine1 && (
                      <p className={styles.errorText}>
                        {errors.addressLine1.message}
                      </p>
                    )}
                    {!errors.addressLine1 &&
                      activeHintField === "addressLine1" &&
                      inputHint && (
                        <p className={styles.hintText}>{inputHint}</p>
                      )}
                  </div>
                  <div className={styles.formField}>
                    <label className={styles.label}>
                      Address Line 2 (Optional)
                    </label>
                    <input
                      type="text"
                      {...register("addressLine2", {
                        onChange: (event) => {
                          const rawValue = event.target.value;
                          const sanitizedValue = sanitizeAddressInput(rawValue);
                          if (rawValue !== sanitizedValue) {
                            showInputHint(
                              "addressLine2",
                              "Special characters are not allowed"
                            );
                          }
                          event.target.value = sanitizedValue;
                        },
                      })}
                      className={styles.input}
                      placeholder="Enter Address Line 2"
                      maxLength={ADDRESS_MAX_LENGTH}
                    />
                    {errors.addressLine2 && (
                      <p className={styles.errorText}>
                        {errors.addressLine2.message}
                      </p>
                    )}
                    {!errors.addressLine2 &&
                      activeHintField === "addressLine2" &&
                      inputHint && (
                        <p className={styles.hintText}>{inputHint}</p>
                      )}
                  </div>
                </div>
                <div className={styles.formGrid}>
                  <div className={styles.formField}>
                    <label className={styles.label}>
                      Postal Code <span className={styles.requiredMark}>*</span>
                    </label>
                    <input
                      type="text"
                      {...register("postalCode", {
                        onChange: (event) => {
                          const rawValue = event.target.value;
                          const sanitizedValue =
                            sanitizePostalCodeInput(rawValue);
                          if (/[^A-Za-z0-9\s-]/.test(rawValue)) {
                            showInputHint(
                              "postalCode",
                              "Only letters, numbers, spaces and hyphens are allowed"
                            );
                          }
                          event.target.value = sanitizedValue;
                        },
                      })}
                      className={styles.input}
                      maxLength={POSTAL_CODE_MAX_LENGTH}
                    />
                    {errors.postalCode && (
                      <p className={styles.errorText}>
                        {errors.postalCode.message}
                      </p>
                    )}
                    {!errors.postalCode &&
                      activeHintField === "postalCode" &&
                      inputHint && (
                        <p className={styles.hintText}>{inputHint}</p>
                      )}
                  </div>
                  <div className={styles.formField}>
                    <label className={styles.label}>
                      City <span className={styles.requiredMark}>*</span>
                    </label>
                    <input
                      type="text"
                      {...register("city", {
                        onChange: (event) => {
                          const rawValue = event.target.value;
                          const sanitizedValue = sanitizeCityInput(rawValue);
                          if (rawValue !== sanitizedValue) {
                            showInputHint(
                              "city",
                              "Special characters are not allowed"
                            );
                          }
                          event.target.value = sanitizedValue;
                        },
                      })}
                      className={styles.input}
                      maxLength={CITY_MAX_LENGTH}
                    />
                    {errors.city && (
                      <p className={styles.errorText}>{errors.city.message}</p>
                    )}
                    {!errors.city &&
                      activeHintField === "city" &&
                      inputHint && (
                        <p className={styles.hintText}>{inputHint}</p>
                      )}
                  </div>
                  <div className={styles.formField}>
                    <label className={styles.label}>
                      State <span className={styles.requiredMark}>*</span>
                    </label>
                    <div className={styles.customSelectWrapper}>
                      <button
                        type="button"
                        className={`${styles.input} ${styles.customSelectTrigger}`}
                        onClick={() =>
                          setActiveDropdown((prev) =>
                            prev === "state" ? null : "state"
                          )
                        }
                      >
                        <span>{selectedState || "Select State"}</span>
                        <span
                          className={`${styles.customSelectArrow} ${
                            activeDropdown === "state"
                              ? styles.customSelectArrowOpen
                              : ""
                          }`}
                        >
                          <Image
                            src="/images/svg/BlackArrow-dropDown.svg"
                            alt=""
                            width={8}
                            height={8}
                          />
                        </span>
                      </button>
                      {activeDropdown === "state" && (
                        <div
                          className={styles.customSelectPanel}
                          role="listbox"
                        >
                          {STATE_OPTIONS.map((state) => {
                            const isSelected = selectedState === state;
                            return (
                              <button
                                key={state}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                className={`${styles.customSelectOption} ${
                                  isSelected
                                    ? styles.customSelectOptionSelected
                                    : ""
                                }`}
                                onClick={() => {
                                  setValue("state", state, {
                                    shouldDirty: true,
                                    shouldValidate: true,
                                  });
                                  setActiveDropdown(null);
                                }}
                              >
                                <span>{state}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                      <input type="hidden" {...register("state")} />
                      {errors.state && (
                        <p className={styles.errorText}>
                          {errors.state.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                <div className={styles.formGridOneInThree}>
                  <div className={styles.formField}>
                    <label className={styles.label}>
                      Country <span className={styles.requiredMark}>*</span>
                    </label>
                    <div
                      className={`${styles.customSelectWrapper} ${styles.countrySelect}`}
                    >
                      <button
                        type="button"
                        className={`${styles.input} ${styles.customSelectTrigger}`}
                        onClick={() =>
                          setActiveDropdown((prev) =>
                            prev === "country" ? null : "country"
                          )
                        }
                      >
                        <span>{selectedCountry || "Select Country"}</span>
                        <span
                          className={`${styles.customSelectArrow} ${
                            activeDropdown === "country"
                              ? styles.customSelectArrowOpen
                              : ""
                          }`}
                        >
                          <Image
                            src="/images/svg/BlackArrow-dropDown.svg"
                            alt=""
                            width={8}
                            height={8}
                          />
                        </span>
                      </button>
                      {activeDropdown === "country" && (
                        <div
                          className={styles.customSelectPanel}
                          role="listbox"
                        >
                          {COUNTRY_OPTIONS.map((country) => {
                            const isSelected = selectedCountry === country;
                            return (
                              <button
                                key={country}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                className={`${styles.customSelectOption} ${
                                  isSelected
                                    ? styles.customSelectOptionSelected
                                    : ""
                                }`}
                                onClick={() => {
                                  setValue("country", country, {
                                    shouldDirty: true,
                                    shouldValidate: true,
                                  });
                                  setActiveDropdown(null);
                                }}
                              >
                                <span>{country}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                      <input type="hidden" {...register("country")} />
                      {errors.country && (
                        <p className={styles.errorText}>
                          {errors.country.message}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className={styles.gridSpacer} aria-hidden="true" />
                  <div className={styles.gridSpacer} aria-hidden="true" />
                </div>
              </>
            ) : (
              <div className={styles.formField}>
                <label className={styles.label}>Address</label>
                <p className={styles.displayText}>
                  {(() => {
                    const firstLine = [
                      formData.addressLine1,
                      formData.addressLine2,
                    ]
                      .filter(Boolean)
                      .join(", ");
                    const secondLine = [
                      formData.city,
                      formData.state,
                      formData.postalCode,
                      formData.country,
                    ]
                      .filter(Boolean)
                      .join(", ");

                    if (!firstLine && !secondLine) return "Not set";

                    return (
                      <>
                        {firstLine || secondLine}
                        {firstLine && secondLine && <br />}
                        {firstLine && secondLine ? secondLine : null}
                      </>
                    );
                  })()}
                </p>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          {isEditing && (
            <div className={styles.actionButtons}>
              <CTAButtonV2
                type="submit"
                text={isSubmitting ? "Saving..." : "Save Details"}
                iconSrc="/images/svg/arrow-forward.svg"
                className={styles.saveDetailsButton}
                disabled={isSubmitting}
              />
            </div>
          )}
        </form>
      </div>

      {/* Account Security Section */}
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <h3 className={styles.title}>Account Security</h3>
          {isSecurityEditing ? (
            <button
              type="button"
              className={styles.headerCancelButton}
              onClick={handleSecurityCancel}
            >
              Cancel
            </button>
          ) : (
            <button
              type="button"
              className={styles.editButton}
              onClick={handleSecurityEdit}
            >
              <Image
                src="/icons/edit-cart.svg"
                alt=""
                width={14}
                height={14}
                aria-hidden="true"
              />
              Edit
            </button>
          )}
        </div>

        {/* PASSWORD MANAGEMENT Sub-section */}
        <div className={styles.sectionBanner}>
          <span className={styles.bannerText}>PASSWORD MANAGEMENT</span>
        </div>
        {securityError && (
          <p className={styles.errorText} style={{ color: COLORS.errorRed }}>
            {securityError}
          </p>
        )}

        {isSecurityEditing ? (
          <div
            className={`${styles.formContainer} ${styles.securityEditContainer}`}
          >
            <div className={styles.formField}>
              <div className={styles.securityLabelRow}>
                <label className={styles.label}>
                  Current Password{" "}
                  <span className={styles.requiredMark}>*</span>
                </label>
                <button type="button" className={styles.forgotPasswordButton}>
                  Forgot Password?
                </button>
              </div>
              <div className={styles.passwordInputWrapper}>
                <input
                  type={showSecurityPasswords.current ? "text" : "password"}
                  className={`${styles.input} ${styles.passwordInput}`}
                  value={securityPasswords.currentPassword}
                  maxLength={MAX_PASSWORD_LENGTH}
                  onChange={(event) =>
                    setSecurityPasswords((prev) => ({
                      ...prev,
                      currentPassword: event.target.value,
                    }))
                  }
                />
                <button
                  type="button"
                  className={styles.passwordToggleButton}
                  aria-label={
                    showSecurityPasswords.current
                      ? "Hide current password"
                      : "Show current password"
                  }
                  onClick={() =>
                    setShowSecurityPasswords((prev) => ({
                      ...prev,
                      current: !prev.current,
                    }))
                  }
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 12C3.7 8.7 7.3 6.5 12 6.5C16.7 6.5 20.3 8.7 22 12C20.3 15.3 16.7 17.5 12 17.5C7.3 17.5 3.7 15.3 2 12Z"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    {showSecurityPasswords.current && (
                      <path
                        d="M4 20L20 4"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />
                    )}
                  </svg>
                </button>
              </div>
            </div>

            <div className={styles.formField}>
              <div className={styles.securityLabelRow}>
                <label className={styles.label}>
                  New Password <span className={styles.requiredMark}>*</span>
                </label>
              </div>
              <div className={styles.passwordInputWrapper}>
                <input
                  type={showSecurityPasswords.next ? "text" : "password"}
                  className={`${styles.input} ${styles.passwordInput}`}
                  value={securityPasswords.newPassword}
                  maxLength={MAX_PASSWORD_LENGTH}
                  onChange={(event) => {
                    setHasInteractedWithNewPassword(true);
                    setSecurityError(null);
                    setSecurityPasswords((prev) => ({
                      ...prev,
                      newPassword: event.target.value,
                    }));
                  }}
                />
                <button
                  type="button"
                  className={styles.passwordToggleButton}
                  aria-label={
                    showSecurityPasswords.next
                      ? "Hide new password"
                      : "Show new password"
                  }
                  onClick={() =>
                    setShowSecurityPasswords((prev) => ({
                      ...prev,
                      next: !prev.next,
                    }))
                  }
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M2 12C3.7 8.7 7.3 6.5 12 6.5C16.7 6.5 20.3 8.7 22 12C20.3 15.3 16.7 17.5 12 17.5C7.3 17.5 3.7 15.3 2 12Z"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <circle
                      cx="12"
                      cy="12"
                      r="3"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    {showSecurityPasswords.next && (
                      <path
                        d="M4 20L20 4"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />
                    )}
                  </svg>
                </button>
              </div>
              {passwordValidationMessage && (
                <p
                  className={`${styles.errorText} ${styles.passwordValidationText}`}
                  style={{
                    color:
                      missingPasswordRequirements.length > 0
                        ? COLORS.errorRed
                        : COLORS.successGreen,
                  }}
                >
                  {passwordValidationMessage}
                </p>
              )}
            </div>

            <div className={styles.ctaRowLeft}>
              <CTAButtonV2
                type="button"
                text={isSecuritySubmitting ? "Saving..." : "Save Password"}
                iconSrc="/images/svg/arrow-forward.svg"
                className={styles.savePasswordButton}
                onClick={handleSecuritySave}
                disabled={
                  isSecuritySubmitting ||
                  !securityPasswords.currentPassword.trim() ||
                  !securityPasswords.newPassword.trim() ||
                  missingPasswordRequirements.length > 0
                }
              />
            </div>
          </div>
        ) : (
          <div className={styles.formContainer}>
            <div
              className={`${styles.formField} ${styles.passwordDisplayCompact}`}
            >
              <label className={styles.label}>Your Password</label>
              <p className={`${styles.displayText} ${styles.passwordDotsText}`}>
                .........
              </p>
            </div>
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
          <button
            type="button"
            className={styles.deleteButton}
            onClick={handleOpenDeleteModal}
          >
            Delete Account
          </button>
        </div>
      </div>

      {cropSourceUrl && (
        <div className={styles.cropOverlay}>
          <div className={styles.cropModal}>
            <div className={styles.cropHeader}>
              <h3 className={styles.cropTitle}>Adjust Photo</h3>
              <button
                type="button"
                className={styles.cropCloseButton}
                onClick={handleCancelCrop}
              >
                ✕
              </button>
            </div>

            <div className={styles.cropperArea}>
              <Cropper
                image={cropSourceUrl}
                crop={cropPosition}
                zoom={cropZoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCropPosition}
                onZoomChange={setCropZoom}
                onCropComplete={handleCropComplete}
              />
            </div>

            <div className={styles.cropControls}>
              <label htmlFor="photo-zoom-range">Zoom</label>
              <input
                id="photo-zoom-range"
                type="range"
                min={1}
                max={3}
                step={0.1}
                value={cropZoom}
                onChange={(event) => setCropZoom(Number(event.target.value))}
              />
            </div>

            <div className={styles.cropActionRow}>
              <button
                type="button"
                className={styles.cropCancelButton}
                onClick={handleCancelCrop}
              >
                Cancel
              </button>
              <button
                type="button"
                className={styles.cropApplyButton}
                onClick={handleApplyCrop}
              >
                Apply Photo
              </button>
            </div>
          </div>
        </div>
      )}

      {showSuccessModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalCard}>
            <button
              type="button"
              onClick={() => setShowSuccessModal(false)}
              className={styles.modalClose}
            >
              ✕
            </button>

            <div className={styles.modalIconWrapper}>
              <div className={styles.modalIcon}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-8 h-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={3}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
            </div>

            <h3 className={styles.modalHeading}>
              {successModalType === "password"
                ? "Password Updated!"
                : "Profile Updated!"}
            </h3>

            <p className={styles.modalMessage}>
              {successModalType === "password"
                ? "Your password was updated successfully."
                : "Your account details were saved successfully."}
            </p>

            <button
              type="button"
              onClick={() => setShowSuccessModal(false)}
              className={styles.modalCta}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* {showDeleteModal && (
        <div
          className={styles.deleteModalOverlay}
          onClick={handleCloseDeleteModal}
          role="presentation"
        >
          <div
            className={styles.deleteModalCard}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-account-heading"
          >
            <button
              type="button"
              onClick={handleCloseDeleteModal}
              className={styles.deleteModalClose}
              aria-label="Close delete account confirmation"
            >
              ✕
            </button>

            <div className={styles.deleteIconWrapper}>
              <div className={styles.deleteIcon} aria-hidden="true">
                <Image
                  src="/icons/alert.svg"
                  alt=""
                  width={68}
                  height={68}
                  className={styles.deleteIconImage}
                />
              </div>
            </div>

            <h3
              id="delete-account-heading"
              className={styles.deleteModalHeading}
            >
              Delete your account permanently?
            </h3>
            <p className={styles.deleteModalMessage}>
              This action will delete your entire account, including all your
              saved data and preferences.
              <br />
              <strong>This cannot be undone!</strong>
            </p>

            {deleteError && <p className={styles.errorText}>{deleteError}</p>}

            <div className={styles.deleteModalActions}>
              <CTAButtonV2
                type="button"
                text={isDeletingAccount ? "Deleting..." : "Delete my account"}
                iconSrc="/images/svg/arrow-forward.svg"
                variant="white"
                className={styles.deleteConfirmButton}
                onClick={handleConfirmDeleteAccount}
                disabled={isDeletingAccount}
              />
              <CTAButtonV2
                type="button"
                text="Keep my account"
                iconSrc="/images/svg/arrow-forward.svg"
                className={styles.keepAccountButton}
                onClick={handleCloseDeleteModal}
                disabled={isDeletingAccount}
              />
            </div>
          </div>
        </div>
      )} */}

      {showDeleteModal && (
        <div
          className={styles.deleteModalOverlay}
          onClick={handleCloseDeleteModal}
          role="presentation"
        >
          <div
            className={styles.deleteModalCard}
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-account-heading"
          >
            <button
              type="button"
              onClick={handleCloseDeleteModal}
              className={styles.deleteModalClose}
              aria-label="Close delete account confirmation"
            >
              <span aria-hidden="true">✕</span>
            </button>

            <div className={styles.deleteGifWrapper} aria-hidden="true">
              <Image
                src="/images/deleteAccount.gif"
                alt=""
                width={220}
                height={220}
                className={styles.deleteGifImage}
                unoptimized
              />
            </div>

            <h3
              id="delete-account-heading"
              className={styles.deleteModalHeading}
            >
              Delete your account permanently
            </h3>
            <p className={styles.deleteModalMessage}>
              This action will delete your entire account, including all your
              saved data and preferences. This cannot be undone!
            </p>

            {deleteError && <p className={styles.errorText}>{deleteError}</p>}

            <div className={styles.deleteModalDivider} aria-hidden="true" />

            <div className={styles.deleteModalActions}>
              <CTAButtonV2
                type="button"
                text={isDeletingAccount ? "Deleting..." : "Delete Account"}
                iconSrc="/images/svg/arrow-forward.svg"
                variant="white"
                className={styles.deleteConfirmButton}
                onClick={() => {
                  if (isDeletingAccount) return;
                  void handleConfirmDeleteAccount();
                }}
                disabled={isDeletingAccount}
              />
              <CTAButtonV2
                type="button"
                text="Keep Account"
                iconSrc="/images/svg/arrow-forward.svg"
                variant="white"
                className={styles.keepAccountButton}
                onClick={() => {
                  handleCloseDeleteModal();
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
