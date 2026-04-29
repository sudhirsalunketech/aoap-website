import { createNavItems } from "@/components/account/navItems";
import { NavItem } from "@/types/account";
import Link from "next/link";
import { LABEL_TO_ROUTE } from "@/constants/account";
import { useState } from "react";
import LogoutView from "@/components/account/LogoutView";

export default function MobileAccountSidebar() {
  const navItems = createNavItems("", { svgClassName: "w-10 h-10" });
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  return (
    <>
      <div className="grid grid-cols-12 gap-4 mt-6 lg:hidden">
        {navItems.map((navItem) => (
          <AccountMenuCard
            navItem={navItem}
            key={navItem.label}
            onLogoutClick={() => setShowLogoutModal(true)}
          />
        ))}
      </div>
      {showLogoutModal && (
        <LogoutView
          autoOpen
          hideTrigger
          onCloseModal={() => setShowLogoutModal(false)}
        />
      )}
    </>
  );
}

function AccountMenuCard({
  navItem,
  onLogoutClick,
}: {
  navItem: NavItem;
  onLogoutClick: () => void;
}) {
  if (navItem.label === "Logout") {
    return (
      <button
        type="button"
        onClick={onLogoutClick}
        className="block bg-[var(--gradient-cream-light)] col-span-4 border
        border-(--pale-gray)
        rounded-xl flex flex-col justify-center gap-2
        items-center h-[28vw] p-4"
      >
        <span className="[&_path]:fill-[var(--brand-orange)]">
          {navItem.icon}
        </span>
        <span className="font-semibold text-xs text-center">
          {navItem.label}
        </span>
      </button>
    );
  }

  return (
    <Link
      href={LABEL_TO_ROUTE[navItem.label] ?? "#"}
      className="block bg-[var(--gradient-cream-light)] col-span-4 border
        border-(--pale-gray)
        rounded-xl flex flex-col justify-center gap-2
        items-center h-[28vw] p-4"
    >
      <span className="[&_path]:fill-[var(--brand-orange)]">
        {navItem.icon}
      </span>

      <span className="font-semibold text-xs text-center">{navItem.label}</span>
    </Link>
  );
}
