import { createNavItems } from "@/components/account/navItems";
import { NavItem } from "@/types/account";
import Link from "next/link";
import { LABEL_TO_ROUTE } from "@/constants/account";

export default function MobileAccountSidebar() {
  const navItems = createNavItems("", { svgClassName: "w-10 h-10" });

  return (
    <div className="grid grid-cols-12 gap-4 mt-6 lg:hidden">
      {navItems.map((navItem) => (
        <AccountMenuCard navItem={navItem} key={navItem.label} />
      ))}
    </div>
  );
}

function AccountMenuCard({ navItem }: { navItem: NavItem }) {
  return (
    <Link
      href={LABEL_TO_ROUTE[navItem.label] ?? "#"}
      className="block bg-[#fff5ea] col-span-4 border
        border-(--pale-gray)
        rounded-xl flex flex-col justify-center gap-2
        items-center h-[28vw] p-4"
    >
      <span className="[&_path]:fill-[#F5A039]">{navItem.icon}</span>

      <span className="font-semibold text-xs text-center">{navItem.label}</span>
    </Link>
  );
}
