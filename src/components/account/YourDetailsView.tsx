"use client";
import CTAButtonV2 from "@/components/common/CTAButtonV2/CTAButtonV2";
import DropDown, {
  type DropDownOption,
} from "@/components/common/form-fields/DropDown";
import { COLORS } from "@/constants/colors";
import { MAX_SIZE_MB } from "@/constants/configKeys";
import {
  ADDRESS_MAX_LENGTH,
  CITY_MAX_LENGTH,
  POSTAL_CODE_MAX_LENGTH,
} from "@/data/checkoutFormData";
import {
  PASSWORD_MAX_LENGTH,
  PASSWORD_MIN_LENGTH,
} from "@/data/signUpPopupSchemas";
import { useRouter } from "@/i18n/navigation";
import {
  changeGuestPassword,
  deleteGuestAccount,
  getGuestProfile,
  updateGuestProfile,
  type GuestProfileData,
} from "@/lib/api/guests";
import { COUNTRIES } from "@/lib/constants/countryCode";
import {
  DEFAULT_MAILING_COUNTRY,
  getRegionsForCountryName,
} from "@/lib/geo/checkoutStateOptions";
import {
  cn,
  getDateFormat,
  getErrorMessage,
  getNameInitials,
} from "@/lib/utils";
import { GUEST_PHONE_NATIONAL_MAX } from "@/schemas/guestDetailsForm";
import { UpdateProfileSchema } from "@/schemas/profile";
import {
  prioritizeSelectedOption,
  sanitizeAddressInput,
  sanitizeNameInput,
  sanitizeStateInput,
} from "@/schemas/viewYourDetails.schema";
import { logout as logoutAction } from "@/store/features/authSlice";
import { useAppDispatch } from "@/store/hooks";
import { DateFormat } from "@/types/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Camera, Eye, EyeOff, X } from "lucide-react";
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
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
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
type HintField =
  | "firstName"
  | "lastName"
  | "addressLine1"
  | "addressLine2"
  | "city"
  | "state"
  | "postalCode";

const securityNewPasswordSchema = z
  .string()
  .trim()
  .min(
    PASSWORD_MIN_LENGTH,
    `Password must be ${PASSWORD_MIN_LENGTH}-${PASSWORD_MAX_LENGTH} characters long.`
  )
  .max(
    PASSWORD_MAX_LENGTH,
    `Password must be ${PASSWORD_MIN_LENGTH}-${PASSWORD_MAX_LENGTH} characters long.`
  )
  .regex(/[A-Z]/, "Password must include at least one uppercase letter.")
  .regex(/[a-z]/, "Password must include at least one lowercase letter.")
  .regex(/[0-9]/, "Password must include at least one number.")
  .regex(
    /[^A-Za-z0-9]/,
    "Password must include at least one special character."
  );

const securityPasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .trim()
      .min(1, "Please fill in both current and new password."),
    newPassword: securityNewPasswordSchema,
  })
  .refine((data) => data.currentPassword !== data.newPassword, {
    message: "New password must be different from current password.",
    path: ["currentPassword"],
  });

// Extended form data based on GuestProfile with additional UI fields
interface ExtendedFormData {
  // GuestProfile fields
  profileId?: string;
  firstName: string;
  lastName: string;
  dob: string;
  profilePicUrl: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  preferences?: Record<string, unknown>;
  email: string;
  mobile: string;
  rewardLevel: string;
  rewardPoints: number;
  address: string;
  password: string;
}

const defaultExtendedData: ExtendedFormData = {
  firstName: "",
  lastName: "",
  dob: "",
  profilePicUrl: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  state: "",
  country: DEFAULT_MAILING_COUNTRY,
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
const mapGuestProfileToFormData = (
  profile: GuestProfileData
): ExtendedFormData => {
  const mappedData: ExtendedFormData = {
    profileId: profile.profileId,
    firstName: profile.firstName || profile.guest.email?.split("@")[0] || "",
    lastName: profile.lastName || "",
    dob: getDateFormat(profile.dob, DateFormat.DATE_IN_YYYY_MM_DD),
    profilePicUrl: profile.profilePicUrl || "",
    preferences: profile.preferences,
    addressLine1: profile.addressLine1 || "",
    addressLine2: profile.addressLine2 || "",
    city: profile.city || "",
    state: profile.state || "",
    country: profile.country?.trim() || DEFAULT_MAILING_COUNTRY,
    postalCode: profile.postalCode || "",
    email: profile.guest.email || "",
    mobile: profile.guest.mobile || "",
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
  const router = useRouter();
  const dispatch = useAppDispatch();
  const dobInputRef = useRef<HTMLInputElement | null>(null);
  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const [isSecurityEditing, setIsSecurityEditing] = useState<boolean>(false);
  const [securityError, setSecurityError] = useState<string | null>(null);
  const [isSecuritySubmitting, setIsSecuritySubmitting] =
    useState<boolean>(false);
  const [passwordValidationMessage, setPasswordValidationMessage] = useState<
    string | null
  >(null);
  const [hasInteractedWithNewPassword, setHasInteractedWithNewPassword] =
    useState<boolean>(false);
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
  const [imageUploadError, setImageUploadError] = useState<string | null>(null);
  const [imageError, setImageError] = useState<boolean>(false);
  const [selectedPhoneCode, setSelectedPhoneCode] = useState<string>("+1");
  const [phoneInputValue, setPhoneInputValue] = useState<string>("");
  const [phoneCodeWidth, setPhoneCodeWidth] = useState<number>(72);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [successModalType, setSuccessModalType] =
    useState<SuccessModalType>("profile");
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [isDeletingAccount, setIsDeletingAccount] = useState<boolean>(false);
  const [activeDropdown, setActiveDropdown] = useState<"phone" | null>(null);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(
    null
  );
  const [cropSourceUrl, setCropSourceUrl] = useState<string | null>(null);
  const [cropPosition, setCropPosition] = useState({ x: 0, y: 0 });
  const [cropZoom, setCropZoom] = useState<number>(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [inputHint, setInputHint] = useState<string | null>(null);
  const [activeHintField, setActiveHintField] = useState<HintField | null>(
    null
  );
  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const form = useForm<UpdateProfileFormData>({
    resolver: zodResolver(UpdateProfileSchema),
    mode: "onSubmit",
    reValidateMode: "onSubmit",
    defaultValues: {
      firstName: "",
      lastName: "",
      dob: "",
      profilePicUrl: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      country: DEFAULT_MAILING_COUNTRY,
      postalCode: "",
    },
  });

  const {
    control,
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    clearErrors,
    formState: { errors, isSubmitting, isSubmitted },
  } = form;

  const trimmedCurrentPassword = securityPasswords.currentPassword.trim();
  const trimmedNewPassword = securityPasswords.newPassword.trim();
  const isNewPasswordValid = useMemo(
    () => securityNewPasswordSchema.safeParse(trimmedNewPassword).success,
    [trimmedNewPassword]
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
      reset({
        firstName: data.firstName,
        lastName: data.lastName,
        dob: getDateFormat(data.dob, DateFormat.DATE_IN_YYYY_MM_DD),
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
      return mapGuestProfileToFormData(response.data);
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
      } catch (error: unknown) {
        setError(getErrorMessage(error, "Failed to load guest profile"));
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
      if (!isNewPasswordValid) {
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
    isNewPasswordValid,
  ]);

  const onSubmit = useCallback(
    async (data: UpdateProfileFormData) => {
      try {
        setError(null);
        const normalizedDob = getDateFormat(
          data.dob || formData.dob,
          DateFormat.DATE_IN_YYYY_MM_DD
        );
        if (!normalizedDob) {
          setError("Please select a valid Date of Birth.");
          return;
        }
        // const normalizedPhone = phoneInputValue.trim();
        // if (
        //   !normalizedPhone ||
        //   normalizedPhone.length < 7 ||
        //   normalizedPhone.length > GUEST_PHONE_NATIONAL_MAX
        // ) {
        //   setError("Please enter a valid phone number (7-15 digits).");
        //   return;
        // }
        // const fullMobile = `${selectedPhoneCode}${normalizedPhone}`;
        const payload = new FormData();
        payload.append("firstName", data.firstName);
        payload.append("lastName", data.lastName);
        payload.append("dob", normalizedDob);
        payload.append("profilePic", formData.profilePicUrl || "");
        payload.append("addressLine1", data.addressLine1 || "");
        payload.append("addressLine2", data.addressLine2 || "");
        payload.append("city", data.city || "");
        payload.append("state", data.state || "");
        payload.append("country", data.country || "");
        payload.append("postalCode", data.postalCode || "");

        const response = await updateGuestProfile(payload);
        if (!response?.status) {
          setError(response?.message || "Failed to update profile");
          return;
        }

        setError(null);
        setImageUploadError(null);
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
            // mobile: fullMobile,
          };
          setFormData(fallbackUpdated);
          setOriginalData(fallbackUpdated);
          updateFormWithData(fallbackUpdated);
        }
        setActiveDropdown(null);
        setIsEditing(false);
        setSuccessModalType("profile");
        setShowSuccessModal(true);
      } catch (err: unknown) {
        setError(getErrorMessage(err, "Failed to save profile data"));
      }
    },
    [
      // phoneInputValue,
      // selectedPhoneCode,
      formData,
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

  const selectedState = watch("state");
  const selectedCountry = watch("country");
  const countryOptions = useMemo(
    () => addressDetails.find((field) => field.id === "country")?.options ?? [],
    []
  );
  const stateOptions = useMemo(
    () => getRegionsForCountryName(selectedCountry || "") ?? [],
    [selectedCountry]
  );
  const orderedCountryOptions = useMemo(
    () => prioritizeSelectedOption(countryOptions, selectedCountry),
    [countryOptions, selectedCountry]
  );
  const orderedStateOptions = useMemo(
    () => prioritizeSelectedOption(stateOptions, selectedState),
    [stateOptions, selectedState]
  );
  const countryDropDownItems = useMemo<DropDownOption[]>(
    () =>
      orderedCountryOptions.map((country) => ({
        id: country,
        label: country,
        value: country,
      })),
    [orderedCountryOptions]
  );
  const stateDropDownItems = useMemo<DropDownOption[]>(
    () =>
      orderedStateOptions.map((state) => ({
        id: state,
        label: state,
        value: state,
      })),
    [orderedStateOptions]
  );
  const hasStateRegions = stateOptions.length > 0;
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
    return isEditing
      ? getNameInitials(firstNameValue, watch("lastName")) || "G"
      : getNameInitials(formData.firstName, formData.lastName) || "G";
  }, [isEditing, firstNameValue, watch, formData.firstName, formData.lastName]);
  const requiredMark = isEditing ? (
    <span className={styles.requiredMark}>*</span>
  ) : null;
  const selectedPhoneCodeLabel = useMemo(() => {
    const selected = PHONE_CODE_OPTIONS.find(
      (country) => country.code === selectedPhoneCode
    );
    return selected
      ? `${selected.code} (${selected.short})`
      : selectedPhoneCode;
  }, [selectedPhoneCode]);

  const handlePhotoSelection = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      const selectedFile = event.target.files?.[0];
      if (!selectedFile) return;

      if (!selectedFile.type.startsWith("image/")) return;
      if (selectedFile.size > MAX_SIZE_MB) {
        setImageUploadError(`Image size must be ${MAX_SIZE_MB}MB or less.`);
        event.target.value = "";
        return;
      }
      setImageUploadError(null);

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
      });
      setImageError(false);
      if (cropSourceUrl.startsWith("blob:")) {
        URL.revokeObjectURL(cropSourceUrl);
      }
      setCropSourceUrl(null);
    } catch {
      setImageUploadError(
        "Could not crop the selected image. Please try another photo."
      );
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
    const validationResult = securityPasswordSchema.safeParse({
      currentPassword: trimmedCurrentPassword,
      newPassword: trimmedNewPassword,
    });
    if (!validationResult.success) {
      const issues = validationResult.error.issues;
      const currentPasswordIssue = issues.find(
        (issue) => issue.path[0] === "currentPassword"
      );
      if (currentPasswordIssue) {
        setSecurityError(currentPasswordIssue.message);
        return;
      }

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
        currentPassword: trimmedCurrentPassword,
        newPassword: trimmedNewPassword,
      });
      if (!response?.status) {
        setSecurityError(response?.message || "Failed to update password");
        return;
      }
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
  }, [trimmedCurrentPassword, trimmedNewPassword]);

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
      if (!response?.status) {
        setDeleteError(response?.message || "Failed to delete account");
        return;
      }
      dispatch(logoutAction());
      setShowDeleteModal(false);
      router.push("/");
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
      const clickedInsideCustom = target.closest(`.${styles.countryDropdown}`);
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
                  <Camera
                    size={14}
                    color="var(--brand-orange)"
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
          {imageUploadError && (
            <p className={styles.errorText}>{imageUploadError}</p>
          )}

          {/* PERSONAL INFORMATION Sub-section */}
          <div className={styles.sectionBanner}>
            <span className={styles.bannerText}>PERSONAL INFORMATION</span>
          </div>

          <div className={styles.formContainer}>
            <div className={styles.formGrid}>
              <div className={styles.formField}>
                <label className={styles.label}>
                  First Name {requiredMark}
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
                <label className={styles.label}>Last Name {requiredMark}</label>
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
                  Date of Birth {requiredMark}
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
                        <CalendarDays
                          size={16}
                          color="var(--brand-black)"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    {errors.dob && (
                      <p className={styles.errorText}>{errors.dob.message}</p>
                    )}
                  </>
                ) : (
                  <p className={styles.displayText}>
                    {getDateFormat(formData.dob, DateFormat.DATE_IN_WORDS)}
                  </p>
                )}
              </div>
            </div>

            {isEditing && errors.profilePicUrl && (
              <p className={styles.errorText}>{errors.profilePicUrl.message}</p>
            )}

            <div className={styles.formGridTwoInThree}>
              <div className={styles.formField}>
                <label className={styles.label}>Phone No. {requiredMark}</label>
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
                        <span>{selectedPhoneCodeLabel}</span>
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
                                className={cn(
                                  styles.countryOption,
                                  isSelected && styles.countryOptionSelected
                                )}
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
                      maxLength={GUEST_PHONE_NATIONAL_MAX}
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
                  Email Address {requiredMark}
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
                    <Controller
                      name="country"
                      control={control}
                      render={({ field }) => (
                        <DropDown
                          label="Country"
                          required
                          items={countryDropDownItems}
                          searchable
                          searchPlaceholder="Search Country"
                          value={field.value || ""}
                          onChange={(value) => {
                            if (typeof value !== "string") return;
                            const nextStateOptions =
                              getRegionsForCountryName(value) ?? [];
                            field.onChange(value);
                            clearErrors("state");
                            if (
                              nextStateOptions.length > 0 &&
                              selectedState &&
                              !nextStateOptions.includes(selectedState)
                            ) {
                              setValue("state", "", {
                                shouldDirty: true,
                              });
                            }
                          }}
                          placeholder="Select Country"
                          labelClassName={styles.label}
                          inputWrapperClassName={styles.accountDropdownWrapper}
                          inputClassName={styles.accountDropdownTrigger}
                          error={
                            isSubmitted
                              ? (errors.country?.message as string | undefined)
                              : undefined
                          }
                        />
                      )}
                    />
                  </div>
                  <div className={styles.formField}>
                    {hasStateRegions ? (
                      <Controller
                        name="state"
                        control={control}
                        render={({ field }) => (
                          <DropDown
                            label="State/Region"
                            required
                            searchable
                            searchPlaceholder="Search State/Region"
                            items={stateDropDownItems}
                            value={field.value || ""}
                            onChange={(value) => {
                              if (typeof value !== "string") return;
                              field.onChange(value);
                            }}
                            placeholder="Select State/Region"
                            labelClassName={styles.label}
                            inputWrapperClassName={
                              styles.accountDropdownWrapper
                            }
                            inputClassName={styles.accountDropdownTrigger}
                            error={
                              isSubmitted
                                ? (errors.state?.message as string | undefined)
                                : undefined
                            }
                          />
                        )}
                      />
                    ) : (
                      <>
                        <label className={styles.label}>
                          State/Region{" "}
                          <span className={styles.requiredMark}>*</span>
                        </label>
                        <input
                          type="text"
                          {...register("state", {
                            onChange: (event) => {
                              const rawValue = event.target.value;
                              const sanitizedValue =
                                sanitizeStateInput(rawValue);
                              if (rawValue !== sanitizedValue) {
                                showInputHint(
                                  "state",
                                  "Special characters are not allowed"
                                );
                              }
                              event.target.value = sanitizedValue;
                            },
                          })}
                          className={styles.input}
                          placeholder="Enter State/Region"
                          maxLength={CITY_MAX_LENGTH}
                        />
                        {isSubmitted && errors.state && (
                          <p className={styles.errorText}>
                            {errors.state.message}
                          </p>
                        )}
                        {!errors.state &&
                          activeHintField === "state" &&
                          inputHint && (
                            <p className={styles.hintText}>{inputHint}</p>
                          )}
                      </>
                    )}
                  </div>
                  <div className={styles.formField}>
                    <label className={styles.label}>
                      City <span className={styles.requiredMark}>*</span>
                    </label>
                    <input
                      type="text"
                      {...register("city")}
                      className={styles.input}
                      maxLength={CITY_MAX_LENGTH}
                    />
                    {errors.city && (
                      <p className={styles.errorText}>{errors.city.message}</p>
                    )}
                  </div>
                </div>
                <div className={styles.formGridOneInThree}>
                  <div className={styles.formField}>
                    <label className={styles.label}>
                      Postal Code <span className={styles.requiredMark}>*</span>
                    </label>
                    <input
                      type="text"
                      {...register("postalCode")}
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
              </div>
              <div className={styles.passwordInputWrapper}>
                <input
                  type={showSecurityPasswords.current ? "text" : "password"}
                  className={`${styles.input} ${styles.passwordInput}`}
                  value={securityPasswords.currentPassword}
                  maxLength={PASSWORD_MAX_LENGTH}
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
                  {showSecurityPasswords.current ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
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
                  maxLength={PASSWORD_MAX_LENGTH}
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
                  {showSecurityPasswords.next ? (
                    <EyeOff size={18} aria-hidden="true" />
                  ) : (
                    <Eye size={18} aria-hidden="true" />
                  )}
                </button>
              </div>
              {passwordValidationMessage && (
                <p
                  className={`${styles.errorText} ${styles.passwordValidationText}`}
                  style={{
                    color: isNewPasswordValid
                      ? COLORS.successGreen
                      : COLORS.errorRed,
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
                  !securityPasswordSchema.safeParse({
                    currentPassword: trimmedCurrentPassword,
                    newPassword: trimmedNewPassword,
                  }).success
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
              aria-label="Close success message"
            >
              <X size={20} aria-hidden="true" />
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
              <X size={20} aria-hidden="true" />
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
