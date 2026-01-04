import { Link } from "@/i18n/navigation";

type NavLinkItemProps = {
  label: string;
  href?: string;
};

export default function NavLinkItem({ label, href = "#" }: NavLinkItemProps) {
  return (
    <li>
      <Link href={href} className="transition-colors hover:text-[#F5A039]">
        {label}
      </Link>
    </li>
  );
}

// Keep FAQSection as an alias for backward compatibility
export function FAQSection() {
  return <NavLinkItem label="FAQs" />;
}
