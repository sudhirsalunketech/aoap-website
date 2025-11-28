import { redirect } from "next/navigation";
import { routing } from "@/i18n/routing";

// Redirect /account to /{locale}/account
export default function AccountRedirect() {
  redirect(`/${routing.defaultLocale}/account`);
}
