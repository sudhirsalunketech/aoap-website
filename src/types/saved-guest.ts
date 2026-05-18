export enum GuestType {
  ADULT = "ADULT",
  CHILD = "CHILD",
}

// API Response Types
export type GuestOwner = {
  guestId: string;
  email: string;
  mobile: string;
};

export type GuestContact = {
  guestContactId: string;
  guestOwner: GuestOwner;
  guestOwnerId: string;
  linkedGuest: unknown | null;
  linkedGuestId: string | null;
  firstName: string;
  lastName: string;
  displayName: string;
  email: string;
  mobile: string;
  dob: string;
  type: GuestType;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type GuestContactResponse = {
  statusCode: number;
  message: string;
  data?: GuestContact;
};

export type GetGuestContactsResponse = {
  statusCode: number;
  message: string;
  data: GuestContact[];
  total: number;
  page: number;
  limit: number;
};

export type GuestRow = {
  id: string;
  srNo: number;
  fullName: string;
  type: string;
  phoneNumber: string;
  emailId: string;
};
