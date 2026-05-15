import showToast from "@/lib/toast";

export const copyAndToast = (url: string, message: string) => {
  void navigator.clipboard.writeText(url);
  showToast.success("Link copied", message);
};
