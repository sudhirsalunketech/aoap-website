export type ExpertAdviceHelpCard = {
  title: string;
  linkText: string;
  icon: string;
  href: string;
};

export const EXPERT_ADVICE_HELP_CARDS: ExpertAdviceHelpCard[] = [
  {
    title: "What’s included in my All-Inclusive Experience?",
    linkText: "Get Details",
    icon: "/icons/checklist.png",
    href: "/amenities",
  },
  {
    title: "Looking for partnerships with AOAP?",
    linkText: "Connect with us",
    icon: "/icons/get-in-touch.svg",
    href: "/contact-us",
  },
  {
    title: "Work with us - Careers at AOAP",
    linkText: "Join us",
    icon: "/icons/join-us.svg",
    href: "/career-page",
  },
];

export const EXPERT_ADVICE_IMAGES = {
  customerSupportGif: "/images/customer-support.gif",
  callToActionDesktop: "/images/call-to-action.png",
  callToActionMobile: "/images/call-to-action-2.png",
  mobileBackground: "/images/call-to-action-bg2.png",
} as const;

export const EXPERT_ADVICE_COPY = {
  sectionTitle: "Not sure where to start?",
  sectionSubtitle: "We have Expert Advice to get you started",
  sectionSubtitleMobile: {
    line1: "We have Expert Advice to get you",
    line2: "started",
  },
  form: {
    groupPrefix: "We are a group of",
    groupSuffixDesktop: "people. This trip is more of a",
    groupSuffixMobile: "people.",
    tripTypePrefix: "This trip is more of a",
    experiencePrefixDesktop: "When it comes to Side-by-Sides (SxS), we're",
    experiencePrefixMobileLine1: "When it comes to Side-by-Sides (SxS),",
    experiencePrefixMobileLine2: "we're",
    priorityPrefix: "What matters most to us is",
    namePrefix: "My name is",
    contactPrefix: "You can reach me at",
    contactOr: "or",
    emailPlaceholder: "E-mail address",
    phonePlaceholder: "Phone number",
  },
  smsConsent:
    "I Consent to Receive SMS Notifications, Alerts & Occasional Marketing Communication from company. Message frequency varies. Message & data rates may apply. Text HELP to (888) 660-4620 for assistance. You can reply STOP to unsubscribe at any time.",
  privacyConsentPrefix: "I have understood and agree to the",
  privacyPolicyLabel: "Privacy Policy",
  termsConditionsLabel: "Terms & Conditions",
  privacyConsentSeparator: "|",
  helpCenterTitle: "Help Center",
  viewAllFaqs: "View All FAQs",
  successModal: {
    title: "Thank You!",
    message:
      "Let’s make this trip unforgettable. Our team will reach out to you shortly.",
    close: "Close",
  },
} as const;

export const EXPERT_ADVICE_CTA = {
  desktop: {
    default: "Get in Touch",
    submitting: "Submitting...",
  },
  mobile: {
    default: "Book Your Call",
    submitting: "Submitting...",
  },
} as const;
