"use client";

import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { useRouter } from "next/navigation";
import styles from "./styles/AccountBreadcrumb.module.scss";

type AccountBreadcrumbProps = {
  currentPage?: string;
  items?: Array<{ label: string; href?: string }>;
};

export default function AccountBreadcrumb({
  currentPage = "My Account",
  items,
}: AccountBreadcrumbProps) {
  const router = useRouter();

  // If items array is provided, use it; otherwise use default structure for account page
  const breadcrumbItems = items || [
    { label: "Home", href: "/" },
    { label: currentPage },
  ];

  return (
    <div>
      <div>
        <div
          className={`${styles.link} flex items-center gap-2 text-sm lg:px-[135px]`}
        >
          <button
            onClick={() => router.back()}
            className="flex gap-2 items-center text-gray-400 hover:text-gray-600 transition-colors text-sm"
          >
            <Image
              src="/icons/back-arrow.svg"
              alt="back arrow"
              width={9}
              height={9}
            />
            <span>Back</span>
          </button>
          <span className={styles.separator}>|</span>
          {breadcrumbItems.map((item, index) => {
            const isLast = index === breadcrumbItems.length - 1;

            return (
              <span key={index} className="flex items-center">
                {isLast ? (
                  <span className="text-black font-semibold text-sm">
                    {item.label}
                  </span>
                ) : item.href ? (
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-gray-600 transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-gray-400 text-sm">{item.label}</span>
                )}

                {index < breadcrumbItems.length - 1 && (
                  <svg
                    className="w-3 h-3 mx-1 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                )}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
