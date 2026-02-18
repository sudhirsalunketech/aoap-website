// ── Shared constants for Career Form ──
export const NAME_REGEX = /^[A-Za-z\s\-]+$/;
export const LOCATION_REGEX = /^[A-Za-z\s\-,.']+$/;
export const EMAIL_REGEX =
  /^(?!\.)(?!.*\.\.)([a-zA-Z0-9_'+\-\.]+)@([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,63}$/;

export const CAREER_LIMITS = {
  NAME_MAX: 30,
  EMAIL_MAX: 100,
  PHONE_MIN: 10,
  PHONE_MAX: 10,
  LOCATION_MAX: 100,
  SKILLS_MIN: 20,
  SKILLS_MAX: 500,
  EXPERIENCE_MAX: 50,
  RESUME_MAX_SIZE: 5 * 1024 * 1024, // 5 MB
} as const;

export const AREA_OF_EXPERTISE_OPTIONS = [
  { value: "", label: "Choose an area" },
  { value: "housekeeping", label: "Housekeeping" },
  { value: "guides_activities", label: "Guides & Activities" },
  { value: "food_beverage", label: "Food & Beverage" },
  { value: "admin", label: "Admin" },
  { value: "finance", label: "Finance" },
  { value: "hr", label: "HR" },
  { value: "general_management", label: "General Management" },
  // { value: "other", label: "Other" },
];

export const getExpertiseLabel = (value: string): string =>
  AREA_OF_EXPERTISE_OPTIONS.find((opt) => opt.value === value)?.label ?? "";

export const ALLOWED_RESUME_TYPES = ["application/pdf"];

export const ALLOWED_RESUME_EXTENSIONS = ["pdf"];

export interface CareerFormValues {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  currentLocation: string;
  areaOfExpertise: string;
  totalWorkExperience: string;
  skills: string;
  resume: File | null;
  privacyConsent: boolean;
}

export const validateCareerForm = (data: Partial<CareerFormValues>) => {
  const errors: Partial<Record<keyof CareerFormValues, string>> = {};

  // ── First Name ──
  if (!data.firstName) {
    errors.firstName = "First name is required";
  } else if (data.firstName.length > CAREER_LIMITS.NAME_MAX) {
    errors.firstName = `First name must be ${CAREER_LIMITS.NAME_MAX} characters or less`;
  } else if (!NAME_REGEX.test(data.firstName)) {
    errors.firstName =
      "No special characters allowed. Only letters, spaces, and hyphens.";
  }

  // ── Last Name ──
  if (!data.lastName) {
    errors.lastName = "Last name is required";
  } else if (data.lastName.length > CAREER_LIMITS.NAME_MAX) {
    errors.lastName = `Last name must be ${CAREER_LIMITS.NAME_MAX} characters or less`;
  } else if (!NAME_REGEX.test(data.lastName)) {
    errors.lastName =
      "No special characters allowed. Only letters, spaces, and hyphens.";
  }

  // ── Phone ──
  if (!data.phone) {
    errors.phone = "Phone number is required";
  } else if (!/^\d+$/.test(data.phone)) {
    errors.phone = "Only numbers are allowed";
  } else if (data.phone.length < CAREER_LIMITS.PHONE_MIN) {
    errors.phone = `Phone number must be at least ${CAREER_LIMITS.PHONE_MIN} digits`;
  } else if (data.phone.length > CAREER_LIMITS.PHONE_MAX) {
    errors.phone = `Phone number must be at most ${CAREER_LIMITS.PHONE_MAX} digits`;
  }

  // ── Email ──
  if (!data.email) {
    errors.email = "Email address is required";
  } else if (data.email.length > CAREER_LIMITS.EMAIL_MAX) {
    errors.email = `Email must be ${CAREER_LIMITS.EMAIL_MAX} characters or less`;
  } else if (!EMAIL_REGEX.test(data.email)) {
    errors.email = "Please enter a valid email address";
  }

  // ── Current Location ──
  if (!data.currentLocation) {
    errors.currentLocation = "Current location is required";
  } else if (data.currentLocation.length > CAREER_LIMITS.LOCATION_MAX) {
    errors.currentLocation = `Location must be ${CAREER_LIMITS.LOCATION_MAX} characters or less`;
  } else if (!LOCATION_REGEX.test(data.currentLocation)) {
    errors.currentLocation =
      "Only letters, spaces, hyphens, commas, and periods allowed";
  }

  // ── Area of Expertise ──
  if (!data.areaOfExpertise) {
    errors.areaOfExpertise = "Please select an area of expertise";
  }

  // ── Total Work Experience ──
  if (
    data.totalWorkExperience === undefined ||
    data.totalWorkExperience === null ||
    data.totalWorkExperience === ""
  ) {
    errors.totalWorkExperience = "Work experience is required";
  } else {
    const num = Number(data.totalWorkExperience);
    if (isNaN(num) || !Number.isInteger(num) || num < 0) {
      errors.totalWorkExperience = "Please enter 0 or a positive whole number";
    } else if (num > CAREER_LIMITS.EXPERIENCE_MAX) {
      errors.totalWorkExperience = `Maximum ${CAREER_LIMITS.EXPERIENCE_MAX} years allowed`;
    }
  }

  // ── Skills ──
  if (!data.skills) {
    errors.skills = "Please describe your skills";
  } else if (data.skills.length < CAREER_LIMITS.SKILLS_MIN) {
    errors.skills = `Please provide at least ${CAREER_LIMITS.SKILLS_MIN} characters`;
  } else if (data.skills.length > CAREER_LIMITS.SKILLS_MAX) {
    errors.skills = `Description must be ${CAREER_LIMITS.SKILLS_MAX} characters or less`;
  }

  // ── Resume ──
  if (!data.resume) {
    errors.resume = "Please upload your resume";
  } else if (data.resume instanceof File) {
    if (data.resume.size > CAREER_LIMITS.RESUME_MAX_SIZE) {
      errors.resume = "File size must be 5 MB or less";
    }
    const ext = data.resume.name.split(".").pop()?.toLowerCase();
    if (!ext || !ALLOWED_RESUME_EXTENSIONS.includes(ext)) {
      errors.resume = "Only PDF files are allowed";
    }
  }

  // ── Privacy Consent ──
  if (!data.privacyConsent) {
    errors.privacyConsent =
      "You must agree to the Privacy Policy and Terms & Conditions";
  }

  return errors;
};
