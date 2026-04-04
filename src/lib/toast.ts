import { CustomToast, ToastVariant } from "@/components/common/CustomToast";
import { createElement } from "react";
import { toast } from "sonner";

/**
 * Toast configuration options
 */
interface ToastOptions {
  /** Duration in milliseconds before auto-dismiss. Default: 4000 */
  duration?: number;
  /** Position of the toast */
  position?:
    | "top-left"
    | "top-center"
    | "top-right"
    | "bottom-left"
    | "bottom-center"
    | "bottom-right";
}

/**
 * Default toast configuration
 */
const DEFAULT_OPTIONS: ToastOptions = {
  duration: 4000,
};

/**
 * Creates a custom toast with the specified variant
 */
const createToast = (
  variant: ToastVariant,
  title: string,
  message: string,
  options?: ToastOptions
) => {
  const mergedOptions = { ...DEFAULT_OPTIONS, ...options };

  return toast.custom(
    (toastInstance) => {
      const resolvedToastId =
        typeof toastInstance === "object" &&
        toastInstance !== null &&
        "id" in toastInstance
          ? (toastInstance as { id: string | number }).id
          : (toastInstance as string | number);

      return createElement(CustomToast, {
        title,
        message,
        variant,
        onClose: () => {
          toast.dismiss(resolvedToastId);
          // Fallback for cases where custom toast instance id mapping is unstable.
          toast.dismiss();
        },
        durationMs: mergedOptions.duration,
      });
    },
    {
      duration: mergedOptions.duration,
      position: mergedOptions.position,
    }
  );
};

/**
 * showToast - Utility for displaying styled toast notifications
 *
 * @example
 * // Success toast
 * showToast.success('Success!', 'Your phone number is updated.');
 *
 * @example
 * // Error toast
 * showToast.error('Error!', 'Item cannot be added to cart');
 *
 * @example
 * // Warning toast
 * showToast.warning('Warning!', 'Please review your information.');
 *
 * @example
 * // With custom options
 * showToast.success('Success!', 'Message', { duration: 5000 });
 */
export const showToast = {
  /**
   * Display a success toast
   * @param title - Title text (e.g., "Success!")
   * @param message - Description message
   * @param options - Optional configuration
   */
  success: (title: string, message: string, options?: ToastOptions) =>
    createToast("success", title, message, options),

  /**
   * Display an error toast
   * @param title - Title text (e.g., "Error!")
   * @param message - Description message
   * @param options - Optional configuration
   */
  error: (title: string, message: string, options?: ToastOptions) =>
    createToast("error", title, message, options),

  /**
   * Display a warning toast
   * @param title - Title text (e.g., "Warning!")
   * @param message - Description message
   * @param options - Optional configuration
   */
  warning: (title: string, message: string, options?: ToastOptions) =>
    createToast("warning", title, message, options),

  /**
   * Dismiss a specific toast by ID
   * @param toastId - The ID of the toast to dismiss
   */
  dismiss: (toastId?: string | number) => toast.dismiss(toastId),

  /**
   * Dismiss all toasts
   */
  dismissAll: () => toast.dismiss(),
};

export default showToast;
