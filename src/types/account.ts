export type NavItem = {
  label: string;
  icon: React.ReactNode | null;
  active?: boolean;
  subItems?: string[];
  isSubItem?: boolean;
};

export type UserData = {
  firstName: string;
  lastName: string;
  email: string;
  mobile: string;
  gender: string;
  dob: string;
  profilePic: string;
  rewardLevel: string;
  rewardPoints: number;
  address?: string;
  password?: string;
};

export type Guest = {
  srNo: number;
  fullName: string;
  age: number;
  phoneNumber: string;
  emailId: string;
  dob?: string; // Store actual date of birth for editing
};

export type UpdateRequest = {
  srNo: number;
  bookingId: string;
  requestedDate: string;
  subject: string;
  message: string;
  status: string;
  statusColor: string;
};

export type BookingData = {
  bookingId: string;
  title: string;
  duration: string;
  checkIn: string;
  checkOut: string;
  depositAmount: number;
  balanceAmount: number;
  includedItems: string[];
};
