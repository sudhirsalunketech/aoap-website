import { cn } from "@/lib/utils";

export const EXPERT_ADVICE_MESSAGES = {
  nameRequired: "Name is required.",
  nameInvalid: "Name must contain letters only",
  emailRequired: "Email address is required.",
  email: "Please enter a valid email address (e.g., name@example.com)",
  phone: "Enter valid phone number (e.g. 1234567890)",
  requiredField: "Please select an item in the list.",
  smsConsent: "You must consent to receive SMS notifications to proceed.",
  privacyConsent:
    "You must agree to the Privacy Policy and Terms & Conditions.",
  lettersOnly: "Only letters allowed",
  numbersOnly: "Only numbers allowed",
} as const;

export const EXPERT_ADVICE_STATUS_MESSAGES = {
  apiError: "❌ Something went wrong. Please try again.",
  default: "We will call you!",
} as const;

export const EXPERT_ADVICE_FIELD_ORDER = [
  "groupSize",
  "tripType",
  "experienceLevel",
  "priority",
  "name",
  "email",
  "phone",
  "smsConsent",
  "privacyConsent",
] as const;

export type ExpertAdviceFormField = (typeof EXPERT_ADVICE_FIELD_ORDER)[number];

export const EXPERT_ADVICE_FORM_DEFAULT_VALUES = {
  groupSize: "",
  tripType: "",
  experienceLevel: "",
  priority: "",
  name: "",
  email: "",
  phone: "",
  smsConsent: false,
  privacyConsent: false,
};

export const EXPERT_ADVICE_FORM_IDS = {
  desktop: "expert-advice-form",
  mobile: "expert-advice-form-mobile",
} as const;

export const EXPERT_ADVICE_FIELD_DATA_ATTR = "data-expert-advice-field";

export function scrollToExpertAdviceField(field: ExpertAdviceFormField) {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(min-width: 768px)").matches) return;

  requestAnimationFrame(() => {
    const form = document.getElementById(EXPERT_ADVICE_FORM_IDS.mobile);
    const fieldEl = form?.querySelector(
      `[${EXPERT_ADVICE_FIELD_DATA_ATTR}="${field}"]`
    );
    fieldEl?.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}

export const EXPERT_ADVICE_STATUS_AUTO_HIDE_MS = 4000;
export const EXPERT_ADVICE_CHAR_WARNING_DURATION_MS = 2000;

export const EXPERT_ADVICE_SELECT_MIN_WIDTHS = {
  groupSize: { desktop: "43px", mobile: "60px" },
  tripType: { desktop: "140px", mobile: "150px" },
  experienceLevel: { desktop: "130px", mobile: "140px" },
  priority: { desktop: "123px", mobile: "100px" },
} as const;

export const EXPERT_ADVICE_LINKS = {
  privacyPolicy: "/privacy-policy",
  termsConditions: "/terms-and-conditions",
  faqs: "/faqs",
} as const;

export const EXPERT_ADVICE_FIELD_LINK_CLASS =
  "inline-flex items-center gap-1 !text-[8px] leading-snug underline underline-offset-2 font-medium hover:text-(--accent-orange) transition-colors cursor-pointer";

export const EXPERT_ADVICE_STATUS_ERROR_CLASS =
  "rounded-lg px-4 py-1.5 font-medium not-italic bg-(--very-light-peach) text-(--brand-black) border border-(--surface-border-1)";

export const EXPERT_ADVICE_COMMON_INPUT_CLASS =
  "bg-transparent border-b outline-none rounded-none border-x-0 border-t-0 px-0 py-0 shadow-none ring-0 focus:ring-0 text-white";

export const EXPERT_ADVICE_FIELD_ERROR_BORDER_CLASS = "border-(--error-red)";

export const getExpertAdviceCountryOptionClass = (isSelected: boolean) =>
  cn(
    "px-3 cursor-pointer flex items-center justify-between gap-3",
    isSelected
      ? "bg-(--light-orange-200) text-(--black) font-medium"
      : "text-(--gray-333) hover:bg-(--light-orange-200)"
  );

export const getExpertAdviceSelectOptionClass = (
  isSelected: boolean,
  isFirst?: boolean,
  isLast?: boolean
) =>
  cn(
    "px-4 py-2 text-sm cursor-pointer",
    isSelected
      ? "bg-(--light-orange-200) text-(--black) font-medium"
      : "text-(--gray-333) hover:bg-(--light-orange-200)",
    isFirst && "rounded-t-2xl",
    isLast && "rounded-b-2xl"
  );
