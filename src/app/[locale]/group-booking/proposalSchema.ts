export interface ProposalFormValues {
  startDate: string;
  endDate: string;
  adults: number;
  children: number;
  eventType: string;
  activities: string;
  description: string;
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  companyName: string;
  jobTitle: string;
  privacyConsent: boolean;
}

export const validateProposalForm = (data: Partial<ProposalFormValues>) => {
  const errors: Partial<Record<keyof ProposalFormValues, string>> = {};
  const nameRegex = /^[A-Za-z\s\-]+$/;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (!data.startDate) {
    errors.startDate = "Start date is required";
  } else {
    const selectedDate = new Date(data.startDate);
    if (selectedDate < today) {
      errors.startDate = "Start date cannot be in the past";
    }
  }
  if (!data.endDate) errors.endDate = "End date is required";
  if (
    data.startDate &&
    data.endDate &&
    new Date(data.endDate) < new Date(data.startDate)
  ) {
    errors.endDate = "End date cannot be before start date";
  }

  if (data.adults !== undefined && data.adults < 1)
    errors.adults = "At least 1 adult required";
  if (data.children !== undefined && data.children < 0)
    errors.children = "Children cannot be negative";

  if (!data.eventType) errors.eventType = "Event type is required";
  if (!data.activities) errors.activities = "Activities are required";

  if (!data.description) {
    errors.description = "Description is required";
  } else if (data.description.length < 20) {
    errors.description = "Minimum 20 characters required";
  }

  if (!data.firstName) {
    errors.firstName = "First name is required";
  } else if (!nameRegex.test(data.firstName)) {
    errors.firstName = "Only alphabets (A-Z) allowed";
  }

  if (!data.lastName) {
    errors.lastName = "Last name is required";
  } else if (!nameRegex.test(data.lastName)) {
    errors.lastName = "Only alphabets (A-Z) allowed";
  }

  if (!data.phone) {
    errors.phone = "Phone is required";
  } else if (!/^[0-9+\- ]{10,15}$/.test(data.phone)) {
    errors.phone = "Invalid phone number";
  }

  if (!data.email) {
    errors.email = "Email is required";
  } else {
    const emailRegex =
      /^(?!\.)(?!.*\.\.)([a-zA-Z0-9_'+\-\.]+)@([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,63}$/;

    if (!emailRegex.test(data.email)) {
      errors.email = "Invalid email address";
    }
  }

  if (!data.companyName) errors.companyName = "Company name is required";
  if (!data.jobTitle) errors.jobTitle = "Job title is required";
  if (!data.privacyConsent) errors.privacyConsent = "You must accept terms";

  return errors;
};
