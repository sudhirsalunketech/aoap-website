/**
 * Contact Information Constants
 * Centralized contact details used across the application
 */

export const CONTACT_INFO = {
  email: "reservations@aoapark.com",
  infoEmail: "info@aoapark.com",
  phone: {
    display: "+1 (888) 660-4620",
    tel: "+18886604620", // Format for tel: links (no spaces, no parentheses)
  },
  address: {
    line1: "42162 OK-127, Jay, OK",
    line2: "74346",
    full: "42162 OK-127, Jay, OK 74346",
  },
} as const;

// External URLs
export const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${CONTACT_INFO.infoEmail}`;

// Helper functions for common use cases
export const getEmailHref = () => `mailto:${CONTACT_INFO.email}`;
export const getPhoneHref = () => `tel:${CONTACT_INFO.phone.tel}`;
