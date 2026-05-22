export type specialRequestsType = {
  memorableStayRequest?: string | null;
  iataNumber?: string | null;
  estimatedArrivalTime?: string | null;
};

export type preferencesType = {
  earlyArrival?: boolean;
  specialOccasion?: boolean;
  dietarySpecifications?: boolean;
};
export interface SpecialRequestProps {
  specialRequests: specialRequestsType;
  preferences: preferencesType;
}
