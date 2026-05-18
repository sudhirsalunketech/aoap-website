import { copyAndToast } from "@/lib/utils/copyAndToast";
import { ShareTarget } from "@/types/listingType";

export const SHARE_TARGETS: ShareTarget[] = [
  {
    label: "Whatsapp",
    icon: "/icons/whatsapp.svg",
    href: (url, title) =>
      `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
  },
  {
    label: "Instagram",
    icon: "/icons/instagram-icon.svg",
    onClick: (url) => copyAndToast(url, "Paste it into Instagram to share."),
  },
  {
    label: "Gmail",
    icon: "/icons/email-icon.svg",
    href: (url, title) =>
      `https://mail.google.com/mail/?view=cm&fs=1&su=${encodeURIComponent(
        title
      )}&body=${encodeURIComponent(url)}`,
  },
  {
    label: "Facebook",
    icon: "/images/svg/facebook.svg",
    href: (url) =>
      `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    label: "Messenger",
    icon: "/icons/messenger-icon.svg",
    href: (url) => `fb-messenger://share?link=${encodeURIComponent(url)}`,
  },
  {
    label: "Messages",
    icon: "/icons/message-icon.svg",
    href: (url, title) => `sms:?&body=${encodeURIComponent(`${title} ${url}`)}`,
  },
  {
    label: "Twitter",
    icon: "/icons/x-twitter-icon.svg",
    href: (url, title) =>
      `https://twitter.com/intent/tweet?url=${encodeURIComponent(
        url
      )}&text=${encodeURIComponent(title)}`,
  },
  {
    label: "Copy Link",
    icon: "/icons/copy-icons.svg",
    onClick: (url) => copyAndToast(url, "Cabin link copied to your clipboard."),
  },
  {
    label: "More Options",
    icon: "/icons/more-icon.svg",
    onClick: (url, title) => {
      if (typeof navigator !== "undefined" && navigator.share) {
        navigator.share({ title, url }).catch(() => {});
      } else {
        copyAndToast(url, "Cabin link copied to your clipboard.");
      }
    },
  },
];
