import { CONTACT_INFO } from "@/lib/constants/contact";
import { LIMITS } from "@/schemas/proposalSchema";
import { AOAP_MAP_LINK } from "./common";
import { DropDownOption } from "./requestProposafFormdata";

import { ContactAction, ContactInteractiveCard } from "@/types/contact";

export const CONTACT_INTERACTIVE_HERO = {
  bgImage: "/images/contactus-page-images/contact-bg.webp",
  vectorText: "Let's Connect",
  heading: "We'd Love to Hear From You",
  description:
    "Whether you're planning a visit, booking an event, or just need a quick answer, we're here for you. Reach out any time! Schedule a call to explore availability and to see if this adventure would be appropriate for you and your team!",
} as const;

export const CONTACT_INTERACTIVE_CARDS: ContactInteractiveCard[] = [
  {
    icon: "/images/contactus-page-images/crewcall-icon.png",
    label: "Call Our Crew",
    lines: [
      CONTACT_INFO.phone.display,
      "Monday to Saturday (8:00 am to 7:00 pm)",
    ],
    action: ContactAction.Call,
    actionValue: `tel:${CONTACT_INFO.phone.tel}`,
  },
  {
    icon: "/images/contactus-page-images/location-icon.png",
    label: "Location",
    action: ContactAction.Redirection,
    actionValue: `${AOAP_MAP_LINK}`,
    lines: [CONTACT_INFO.address.full],
  },
  {
    icon: "/images/contactus-page-images/mail-icon.png",
    label: "Email Us",
    lines: [CONTACT_INFO.infoEmail],
    action: ContactAction.Email,
    actionValue: `mailto:${CONTACT_INFO.infoEmail}`,
  },
];

export const CONTACT_INTERACTIVE_SECTION_HEADING = {
  line1: "Questions? We've Got Trail-",
  line2BreakMobile: "Tested Answers.",
} as const;

export const CONTACT_FORM_COPY = {
  formTitle: "Drop Us a Line",
  mapHeading: "Find Us on the Map – Your Adventure Awaits!",
  directionsButton: "Get Directions",
  successTitle: "Message Sent Successfully!",
  successBody:
    "Thank you for reaching out to us. Our team will get back to you shortly.",
  close: "Close",
  submit: "Submit",
  submitting: "Submitting...",
  genericError: "Something went wrong. Please try again later.",
} as const;

export const CONTACT_FORM_MAP = {
  embedUrl:
    "https://www.google.com/maps?ll=36.4393338,-94.8074205&z=15&output=embed",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=36.4393338,-94.8074205",
  iframeTitle: "America's Outdoor Adventure Park location map",
} as const;

export const CONTACT_SMS_CONSENT_TEXT =
  "I Consent to Receive SMS Notifications, Alerts & Occasional Marketing Communication from company. Message frequency varies. Message & data rates may apply. Text HELP to (888) 660-4620 for assistance. You can reply STOP to unsubscribe at any time.";

/** Layout / elevation for the contact form card and success modal. */
export const CONTACT_FORM_LAYOUT_CLASSES = {
  formWrapper: "relative",
  formHalo:
    "pointer-events-none absolute inset-0 rounded-xl shadow-[var(--shadow-contact-card-halo)]",
  form: "w-full max-w-150 rounded-xl bg-white px-5 py-5 shadow-[var(--shadow-contact-card)]",
  successModal:
    "relative w-full max-w-md animate-fadeIn rounded-2xl bg-white p-8 text-center text-[var(--brand-black)] shadow-[var(--shadow-contact-modal)]",
} as const;

/** Shared Tailwind classes for contact form fields (TextInput / TextArea / PhoneInput wrappers). */
export const CONTACT_FORM_FIELD_CLASSES = {
  formGroup: "flex flex-col gap-0",
  label: "mt-1 text-sm font-medium",
  inputWrapper:
    "h-10.5 border border-[var(--border-light-blue)] rounded-md bg-white focus-within:border-black",
  input:
    "h-9.5 w-full rounded-md px-2 !text-sm focus:outline-none placeholder:text-placeholder-gray",
  textAreaWrapper:
    "border border-[var(--border-light-blue)] rounded-md bg-white p-2 focus-within:border-black no-scroll",
  textArea:
    "min-h-20 w-full resize-none !text-sm focus:outline-none bg-transparent placeholder:text-placeholder-gray no-scroll",
} as const;

export const CONTACT_MESSAGE_MAX_LENGTH = LIMITS.DESCRIPTION_MAX;

export const HEAR_ABOUT_US: DropDownOption[] = [
  { id: "Friend", label: "Friend", value: "friend" },
  { id: "Social Media", label: "Social Media", value: "social_media" },
  { id: "Radio", label: "Radio", value: "radio" },
  {
    id: "Billboard/Banner",
    label: "Billboard/Banner",
    value: "billboard_banner",
  },
  { id: "Web Search", label: "Web Search", value: "web_search" },
  { id: "Campspot", label: "Campspot", value: "campspot" },
  { id: "Other", label: "Other", value: "other" },
];
export const REASON_FOR_VISIT: DropDownOption[] = [
  { id: "Vacation", label: "Vacation", value: "vacation" },
  { id: "Trail Riding", label: "Trail Riding", value: "trail_riding" },
  { id: "Racing", label: "Racing", value: "racing" },
];
