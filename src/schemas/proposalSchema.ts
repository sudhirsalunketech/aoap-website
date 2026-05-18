// ── Shared constants ──
export const NAME_REGEX = /^[A-Za-z\s\-]+$/;
export const COMPANY_REGEX = /^[A-Za-z0-9\s\-&.,'']+$/;
export const JOB_TITLE_REGEX = /^[A-Za-z0-9\s\-&.,/()'']+$/;
export const EMAIL_REGEX =
  /^(?!\.)(?!.*\.\.)([a-zA-Z0-9_'+\-\.]+)@([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,63}$/;

export const validatePhoneValue = (
  value: string,
  min = LIMITS.PHONE_MIN,
  max = LIMITS.PHONE_MAX
) => {
  const v = (value ?? "").trim();
  if (!v) return "Phone number is required";
  if (!/^\d+$/.test(v)) return "Only numbers are allowed";
  if (v.length < min) return `Phone number must be at least ${min} digits`;
  if (v.length > max) return `Phone number must be at most ${max} digits`;
  return "";
};

export const LIMITS = {
  NAME_MAX: 30,
  EMAIL_MAX: 100,
  COMPANY_MAX: 100,
  JOB_TITLE_MAX: 100,
  DESCRIPTION_MIN: 20,
  DESCRIPTION_MAX: 280,
  PHONE_MIN: 10,
  PHONE_MAX: 15,
  ADULTS_MAX: 500,
  CHILDREN_MAX: 500,
} as const;

export interface ProposalFormValues {
  startDate: string;
  endDate: string;
  adults: number;
  children: number;
  eventType: string;
  activities: string[];
  description: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  companyName: string;
  jobTitle: string;
  privacyConsent: boolean;
}

export const validateProposalForm = (
  data: Partial<ProposalFormValues>,
  dynamicLimits?: { maxGuests?: number; maxChildren?: number }
) => {
  const adultsMax = dynamicLimits?.maxGuests ?? LIMITS.ADULTS_MAX;
  const childrenMax = dynamicLimits?.maxChildren ?? LIMITS.CHILDREN_MAX;
  const errors: Partial<Record<keyof ProposalFormValues, string>> = {};
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // ── Start Date ──
  if (!data.startDate) {
    errors.startDate = "Start date is required";
  } else {
    const selectedDate = new Date(data.startDate);
    if (selectedDate < today) {
      errors.startDate = "Start date cannot be in the past";
    }
  }
  // ── End Date ──
  if (!data.endDate) {
    errors.endDate = "End date is required";
  } else if (
    data.startDate &&
    new Date(data.endDate) < new Date(data.startDate)
  ) {
    errors.endDate = "End date cannot be before start date";
  }

  // ── Adults ──
  if (data.adults === undefined || data.adults === null) {
    errors.adults = "Number of adults is required";
  } else if (!Number.isInteger(Number(data.adults))) {
    errors.adults = "Must be a whole number";
  } else if (Number(data.adults) < 1) {
    errors.adults = "At least 1 adult is required";
  } else if (Number(data.adults) > adultsMax) {
    errors.adults = `Maximum ${adultsMax} guests allowed`;
  }

  // ── Children ──
  if (data.children !== undefined && data.children !== null) {
    if (!Number.isInteger(Number(data.children))) {
      errors.children = "Must be a whole number";
    } else if (Number(data.children) < 0) {
      errors.children = "Cannot be a negative number";
    } else if (Number(data.children) > childrenMax) {
      errors.children = `Maximum ${childrenMax} guests allowed`;
    }
  }

  // ── Event Type ──
  if (!data.eventType) {
    errors.eventType = "Please select an event type";
  }

  // ── Activities ──
  if (
    !data.activities ||
    !Array.isArray(data.activities) ||
    data.activities.length === 0
  ) {
    errors.activities = "Please select at least one activity";
  }

  // ── Description ──
  if (!data.description) {
    errors.description = "Event description is required";
  } else if (data.description.length < LIMITS.DESCRIPTION_MIN) {
    errors.description = `Please provide at least ${LIMITS.DESCRIPTION_MIN} characters`;
  } else if (data.description.length > LIMITS.DESCRIPTION_MAX) {
    errors.description = `Description must be ${LIMITS.DESCRIPTION_MAX} characters or less`;
  }

  // ── First Name ──
  if (!data.firstName) {
    errors.firstName = "First name is required";
  } else if (data.firstName.length > LIMITS.NAME_MAX) {
    errors.firstName = `First name must be ${LIMITS.NAME_MAX} characters or less`;
  } else if (!NAME_REGEX.test(data.firstName)) {
    errors.firstName =
      "No special characters allowed. Only letters, spaces, and hyphens.";
  }

  // ── Last Name ──
  if (!data.lastName) {
    errors.lastName = "Last name is required";
  } else if (data.lastName.length > LIMITS.NAME_MAX) {
    errors.lastName = `Last name must be ${LIMITS.NAME_MAX} characters or less`;
  } else if (!NAME_REGEX.test(data.lastName)) {
    errors.lastName =
      "No special characters allowed. Only letters, spaces, and hyphens.";
  }

  // ── Phone ──
  if (!data.phone) {
    errors.phone = "Phone number is required";
  } else if (!/^\d+$/.test(data.phone)) {
    errors.phone = "Only numbers are allowed";
  } else if (data.phone.length < LIMITS.PHONE_MIN) {
    errors.phone = `Phone number must be at least ${LIMITS.PHONE_MIN} digits`;
  } else if (data.phone.length > LIMITS.PHONE_MAX) {
    errors.phone = `Phone number must be at most ${LIMITS.PHONE_MAX} digits`;
  }

  // ── Email ──
  if (!data.email) {
    errors.email = "Email address is required";
  } else if (data.email.length > LIMITS.EMAIL_MAX) {
    errors.email = `Email must be ${LIMITS.EMAIL_MAX} characters or less`;
  } else if (!EMAIL_REGEX.test(data.email)) {
    errors.email = "Please enter a valid email address";
  }

  // ── Company Name ──
  if (!data.companyName) {
    errors.companyName = "Company name is required";
  } else if (data.companyName.length > LIMITS.COMPANY_MAX) {
    errors.companyName = `Company name must be ${LIMITS.COMPANY_MAX} characters or less`;
  } else if (!COMPANY_REGEX.test(data.companyName)) {
    errors.companyName =
      "Only letters, numbers, spaces, hyphens, and basic punctuation allowed";
  }

  // ── Job Title ──
  if (!data.jobTitle) {
    errors.jobTitle = "Job title is required";
  } else if (data.jobTitle.length > LIMITS.JOB_TITLE_MAX) {
    errors.jobTitle = `Job title must be ${LIMITS.JOB_TITLE_MAX} characters or less`;
  } else if (!JOB_TITLE_REGEX.test(data.jobTitle)) {
    errors.jobTitle =
      "Only letters, numbers, spaces, hyphens, and basic punctuation allowed";
  }

  // ── Privacy Consent ──
  if (!data.privacyConsent) {
    errors.privacyConsent =
      "You must agree to the Privacy Policy and Terms & Conditions";
  }

  return errors;
};
