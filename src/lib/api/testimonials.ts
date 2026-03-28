import api from "./axios";

// API Request Types
export type CreateBookingTestimonialDto = {
  bookingId: string;
  guestId: string;
  rating: number;
  reviewTitle: string;
  reviewText: string;
  imageUrls?: string[] | string;
  isActive?: boolean;
};

// API Response Types
export type BookingTestimonial = {
  testimonialId: string;
  bookingId: string;
  guestId: string;
  rating: number;
  reviewTitle: string;
  reviewText: string;
  imageUrls: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type GetTestimonialsResponse = {
  statusCode: number;
  message: string;
  data: BookingTestimonial[];
  total: number;
  page: number;
  limit: number;
};

export type TestimonialResponse = {
  statusCode: number;
  message: string;
  data: BookingTestimonial;
};

const testimonialPathId = (id: string) => encodeURIComponent(String(id).trim());

/**
 * Create a new testimonial
 * @param payload - The testimonial data
 * @returns Promise resolving to the created testimonial
 */
export const createTestimonial = async (
  payload: CreateBookingTestimonialDto | FormData
): Promise<TestimonialResponse> => {
  const response = await api.post<TestimonialResponse>(
    "/booking/testimonial",
    payload
  );
  return response as unknown as TestimonialResponse;
};

/**
 * Get testimonials list
 * @param params - Filter parameters
 * @returns Promise resolving to the list of testimonials
 */
export const getTestimonials = async (params: {
  bookingId?: string;
  guestId?: string;
  rating?: number;
  page?: number;
  limit?: number;
}): Promise<GetTestimonialsResponse> => {
  const response = await api.get<GetTestimonialsResponse>(
    "/booking/testimonial",
    {
      params,
    }
  );
  return response as unknown as GetTestimonialsResponse;
};

/**
 * Get a single testimonial by ID
 * @param id - The testimonial ID
 * @returns Promise resolving to the testimonial
 */
export const getTestimonialById = async (
  id: string
): Promise<TestimonialResponse> => {
  const response = await api.get<TestimonialResponse>(
    `/booking/testimonial/${testimonialPathId(id)}`
  );
  return response as unknown as TestimonialResponse;
};

/**
 * Delete a testimonial
 * @param id - The testimonial ID
 * @returns Promise resolving to the response
 */
export const deleteTestimonial = async (
  id: string
): Promise<TestimonialResponse> => {
  const response = await api.delete<TestimonialResponse>(
    `/booking/testimonial/${testimonialPathId(id)}`
  );
  return response as unknown as TestimonialResponse;
};
