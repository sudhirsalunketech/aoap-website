/**
 * Standard API error structure
 * Used for consistent error handling across the application
 */
export interface ApiError {
  response?: {
    status?: number;
    data?: {
      message?: string;
    };
  };
  message?: string;
}
