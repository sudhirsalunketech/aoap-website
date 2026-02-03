import axiosAPI from "./axios";

export type GroupBookingPayload = {
  startDate: string;
  endDate: string;
  adultGuests: number;
  childrenGuests: number;
  eventType: string;
  interestedActivities: string[];
  eventDescription: string;
  firstName: string;
  lastName: string;
  phoneNo: string;
  email: string;
  companyName: string;
  title: string;
  privacyConsent: boolean;
  requestType: "GROUP_BOOKING";
};

/*** API Call – Group Booking ***/
export const submitGroupBookingEnquiry = async (
  payload: GroupBookingPayload
) => {
  // Assuming axiosAPI is your configured axios instance
  const response = await axiosAPI.post("/catalog/group-booking", payload);
  return response.data;
};
