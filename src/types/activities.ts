export interface CardData {
  image: string;
  title: string;
  subtitle?: string;
  optionalLine?: string;
  description: string;
  /** Shown at the start of the description in bold (optional). */
  descriptionLeadBold?: string;
  cta?: string;
  details?: {
    time?: string;
    sessionTimes?: string;
    driversAge?: string;
    passengerAge?: string;
  };
  comingSoonImage?: string;
  hideSubtitleAndCTA?: boolean;
  hideCTA?: boolean;
  href?: string;
}
