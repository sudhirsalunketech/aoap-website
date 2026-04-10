import ArrowDropDown from "@/components/icons/ArrowDropDown";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import CTAButton from "./CTAButton";
import NavLinkItem from "./FAQSection";
import styles from "./styles/NavMegaMenu.module.scss";

type MegaMenuItem = {
  label: string;
  href?: string;
};

type StaysCard = {
  title: string;
  image: string;
  href?: string;
};

type AmenityItem = {
  label: string;
  highlighted?: boolean;
  href?: string;
};

export type NavMegaMenuProps = {
  label: string;
  feature?: {
    heading: string;
    description?: string;
    ctaLabel?: string;
    ctaHref?: string;
    image?: string;
    video?: string;
    poster?: string;
  };
  cards?: StaysCard[];
  amenitiesList?: AmenityItem[];
  simpleList?: MegaMenuItem[];
  linksColumn?: MegaMenuItem[];
  contact?: {
    question: string;
    phone: string;
  };
  /** Route prefixes that should highlight this menu item when active */
  activeRoutePrefixes?: string[];
  className?: string;
  isLight?: boolean;
  isHomepage?: boolean;
  /** When set (e.g. "top-20"), overrides default dropdown top position. Use for sticky nav header (80px) so menu sits right below header. */
  dropdownTopClass?: string;
  onOpenChange?: (open: boolean, label: string) => void;
};

export default function NavMegaMenu({
  label,
  feature,
  cards,
  amenitiesList,
  simpleList,
  linksColumn,
  contact,
  activeRoutePrefixes,
  className,
  isLight = false,
  isHomepage = true,
  dropdownTopClass,
  onOpenChange,
}: NavMegaMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const scrollPositionRef = useRef<number>(0);
  const pathname = usePathname();

  // Check if current route matches any of the active route prefixes
  const isActive =
    activeRoutePrefixes?.some((prefix) => pathname.includes(prefix)) ?? false;

  const handleOpenChange = (open: boolean) => {
    if (open === isOpen) return;
    setIsOpen(open);
    onOpenChange?.(open, label);
  };

  const handleToggle = () => {
    handleOpenChange(!isOpen);
  };

  // Prevent body scroll when dropdown is open
  useEffect(() => {
    if (isOpen) {
      // Save current scroll position
      scrollPositionRef.current = window.scrollY;

      // Prevent body scroll when dropdown is open
      document.body.style.overflow = "hidden";
      // Prevent scrolling on touch devices while preserving scroll position
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollPositionRef.current}px`;
      document.body.style.width = "100%";
    } else {
      // Restore body scroll when dropdown is closed
      const scrollY = scrollPositionRef.current;
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";

      // Restore scroll position
      window.scrollTo(0, scrollY);
    }

    return () => {
      // Cleanup: restore body styles on unmount
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.width = "";
    };
  }, [isOpen]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        if (isOpen) {
          setIsOpen(false);
          onOpenChange?.(false, label);
        }
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, label, onOpenChange]);

  const handleBackdropClick = () => {
    setIsOpen(false);
    onOpenChange?.(false, label);
  };

  const buttonIsLight = isLight || isOpen;

  return (
    <div
      ref={menuRef}
      className={cn("relative", className, styles.menuContainer)}
    >
      <button
        onClick={handleToggle}
        className={cn(
          "flex items-center transition-colors text-nav-label group",
          buttonIsLight
            ? isOpen || isActive
              ? "!text-[var(--brand-orange)]"
              : "!text-[#1F1F1F] hover:!text-[var(--brand-orange)]"
            : isOpen || isActive
              ? "!text-[var(--brand-orange)]"
              : "hover:!text-[var(--brand-orange)]",
          styles.menuButton
        )}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {label}
        <ArrowDropDown
          className={cn(
            "transition-transform duration-150 text-current",
            isOpen ? "rotate-180" : ""
          )}
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <>
          {/* Backdrop overlay - only covers content below dropdown, not header */}
          <div
            className={styles.backdrop}
            style={{
              top:
                dropdownTopClass === "top-20"
                  ? "448px"
                  : isHomepage
                    ? "500px"
                    : "460px",
            }}
            onClick={handleBackdropClick}
            aria-hidden="true"
          />
          {/* Dropdown content */}
          <div
            /* IMPORTANT: removed vertical padding here so the dropdown top/bottom aligns */
            className={`fixed left-0 right-0 ${dropdownTopClass ?? (isHomepage ? "top-29" : "top-29")} z-[1100] bg-[#FAF6EE] px-0 py-0 shadow-2xl rounded-bl-3xl rounded-br-3xl font-syne ${styles.dropdown}`}
            onClick={(e) => e.stopPropagation()}
            onMouseEnter={(e) => e.stopPropagation()}
          >
            {/* Grid container: removed inner padding and made children stretch */}
            <div
              className={`mx-auto w-full max-w-full rounded-bl-3xl rounded-br-3xl grid gap-0 p-0 min-h-[368px] items-stretch bg-[#FAF6EE] ${
                !feature &&
                cards &&
                (cards.length === 5 ||
                  (cards.length === 4 && simpleList) ||
                  (cards.length === 3 && simpleList))
                  ? "grid-cols-[1fr_310px]"
                  : "grid-cols-[0.7fr_1fr_310px]"
              }`}
            >
              {!feature &&
              cards &&
              (cards.length === 5 ||
                (cards.length === 4 && simpleList) ||
                (cards.length === 3 && simpleList)) ? (
                <>
                  {cards.length === 5 ? (
                    <div className="grid gap-8 h-full content-start auto-rows-fr grid-cols-5 px-7 py-7">
                      {cards.map((card) => (
                        <Link
                          key={card.title}
                          href={card.href || "#"}
                          className="group relative overflow-hidden rounded-2xl h-full min-h-[160px]"
                        >
                          <Image
                            src={card.image}
                            alt={card.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            sizes="300px"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                          {/* Title - positioned at bottom */}
                          <div className="absolute bottom-4 left-0 right-0 flex justify-center transition-all duration-300 group-hover:bottom-12">
                            <span className={styles.cardTitle}>
                              {card.title}
                            </span>
                          </div>
                          {/* Hover button - separate absolute positioning */}
                          <div className="absolute bottom-3 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 scale-0 group-hover:scale-100 transition-all duration-500">
                            <div className="w-8 h-8 rounded-full bg-[#F5A039] flex items-center justify-center">
                              <svg
                                className="w-4 h-4 text-white"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                                />
                              </svg>
                            </div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <div className="flex px-7 gap-3 h-full py-7">
                      <div
                        className={`grid gap-7 h-full content-start auto-rows-fr ${
                          label === "Stays"
                            ? "grid-cols-3"
                            : cards.length === 4
                              ? "grid-cols-2"
                              : cards.length === 3
                                ? "grid-cols-3"
                                : cards.length === 5
                                  ? "grid-cols-3"
                                  : "grid-cols-4"
                        } flex-1`}
                      >
                        {cards.map((card) => (
                          <Link
                            key={card.title}
                            href={card.href || "#"}
                            className="imageHover group relative overflow-hidden rounded-2xl h-full min-h-[160px]"
                          >
                            <Image
                              src={card.image}
                              alt={card.title}
                              fill
                              className=" object-cover object-top transition-transform duration-300 group-hover:scale-105"
                              sizes="300px"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                            <div className="absolute bottom-[-10px] left-0 right-0 flex flex-col items-center transition-all duration-300 group-hover:bottom-3">
                              <span
                                className={`text-center mb-1 ${styles.cardTitle}`}
                              >
                                {card.title}
                              </span>
                              <div className={styles.btnWrapper}>
                                {/* <div className="btnContainer"> */}
                                <span className="ctaIconButtonWrapper">
                                  <span className="material-symbols-outlined ctIcon">
                                    arrow_forward
                                  </span>
                                </span>
                                {/* </div> */}
                              </div>
                              {/* <div className="opacity-0 group-hover:opacity-100 scale-0 translate-y-12 group-hover:scale-100 group-hover:translate-y-0 transition-all duration-500 w-8 h-8 rounded-full bg-[#F5A039] flex items-center justify-center overflow-hidden">
                                <svg
                                  className={`w-4 h-4 text-white ${styles.cardArrowIcon}`}
                                  fill="none"
                                  stroke="currentColor"
                                  viewBox="0 0 24 24"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                                  />
                                </svg>
                              </div> */}
                            </div>
                          </Link>
                        ))}
                      </div>

                      {/* FAQ / simple list column: use full height and remove vertical inner gaps */}
                      {simpleList && (
                        <div className="flex flex-col rounded-3xl px-6 py-0 min-w-[250px] h-full">
                          <ul className="flex-1 overflow-auto">
                            {simpleList.map((item, index) => (
                              <li key={item.label || index}>
                                <Link
                                  href={item.href ?? "#"}
                                  className={styles.simpleListLink}
                                >
                                  <span className={styles.simpleListLabel}>
                                    {item.label}
                                  </span>
                                  <span
                                    className={`material-symbols-outlined ${styles.simpleListIcon}`}
                                  >
                                    chevron_forward
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Links + contact column: made h-full and removed extra vertical padding */}
                  <div className="flex flex-col rounded-br-3xl bg-[#F1EDE6] p-8 h-full">
                    {linksColumn && (
                      <ul className="space-y-3 text-sm font-medium text-gray-800 py-4">
                        {linksColumn.map((item) => (
                          <NavLinkItem
                            key={item.label}
                            label={item.label}
                            href={item.href}
                          />
                        ))}
                      </ul>
                    )}

                    {/* Divider line */}
                    {linksColumn && contact && (
                      <div className="w-full h-px bg-gray-300 mt-8"></div>
                    )}

                    {contact && (
                      <div className="text-sm text-gray-600 pt-10">
                        <span className="inline-flex items-center justify-center">
                          <Image
                            src="/icons/customer-support.gif"
                            alt="Customer Support"
                            width={80}
                            height={80}
                            className="h-16 w-16"
                            unoptimized
                          />
                        </span>
                        <div>
                          <p className={styles.contactQuestion}>
                            {contact.question}
                          </p>
                          <Link
                            href={`tel:${contact.phone}`}
                            className={`mt-1 flex items-center gap-2 ${styles.contactPhone}`}
                          >
                            <svg
                              className="h-4 w-4"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.88 19.88 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.88 19.88 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.37 1.77.72 2.6a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.83.35 1.7.6 2.6.72A2 2 0 0 1 22 16.92Z" />
                            </svg>
                            {contact.phone}
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <>
                  {feature ? (
                    <div className="flex flex-col justify-between bg-[#FAF6EE] rounded-3xl py-7 pl-6.5 pr-0 h-full">
                      <div className="relative h-full overflow-hidden rounded-bl-3xl ">
                        {feature.video ? (
                          <video
                            poster={feature.poster}
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="none"
                            className={`absolute inset-0 h-full w-full ${styles.video}`}
                          >
                            <source
                              src={feature.video.replace(/\.mp4$/, ".webm")}
                              type="video/webm"
                            />
                            <source src={feature.video} type="video/mp4" />
                          </video>
                        ) : feature.image ? (
                          <Image
                            src={feature.image}
                            alt={feature.heading}
                            fill
                            className="object-cover"
                            sizes="(min-width: 768px) 35vw, 90vw"
                          />
                        ) : null}
                        <div className="relative z-10 flex h-full flex-col justify-between px-8 py-5 text-white">
                          <div>
                            <p
                              className={`text-[2rem] px-4 pt-10 2xl:px-16 font-medium leading-tight whitespace-pre-line ${styles.featureHeading}`}
                            >
                              {feature.heading}
                            </p>
                            {feature.description && (
                              <p className="mt-2 text-sm opacity-80">
                                {feature.description}
                              </p>
                            )}
                          </div>
                          {feature.ctaHref && feature.ctaLabel && (
                            <div className="flex justify-end py-1">
                              <div className="h-9">
                                <CTAButton
                                  text={feature.ctaLabel}
                                  bgColor="#FFFFFF"
                                  textColor="#1F1F1F"
                                  isMobile={false}
                                  iconSrc="/images/svg/buggy.svg"
                                  iconBackgroundColor="#FFFFFF"
                                  iconWrapperClassName="border-1 border-[#F5A039]"
                                  className="h-full"
                                  onClick={() => {
                                    window.location.href = feature.ctaHref!;
                                  }}
                                />
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/20" />
                      </div>
                    </div>
                  ) : (
                    <div className="relative h-full"></div>
                  )}

                  {amenitiesList ? (
                    <div className="grid grid-cols-2 gap-x-8  h-full content-start py-7 px-4">
                      {amenitiesList.map((item, index) => (
                        <Link
                          key={index}
                          href={item.href || "#"}
                          className="flex items-center justify-between py-3 pr-8 px-3 text-sm font-medium transition-all duration-200 border-b border-[#E5E5E5] text-gray-900 hover:bg-[#F5A039] hover:text-white hover:border-transparent hover:rounded-lg group/amenity"
                        >
                          <span>{item.label}</span>
                          <svg
                            className="w-4 h-4 shrink-0 text-gray-400 transition-colors group-hover/amenity:text-white"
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
                        </Link>
                      ))}
                    </div>
                  ) : cards ? (
                    <div className="flex gap-3 max-h-full py-7 pl-8 pr-8">
                      <div
                        className={`grid gap-5.5 content-start auto-rows-fr ${
                          label === "Stays"
                            ? "grid-cols-3"
                            : cards.length === 5
                              ? "grid-cols-5"
                              : cards.length === 4
                                ? "grid-cols-2"
                                : cards.length === 2 && !simpleList
                                  ? "grid-cols-2"
                                  : simpleList
                                    ? "grid-cols-2"
                                    : "grid-cols-3"
                        } flex-1`}
                      >
                        {cards.map((card) => {
                          const commonClasses =
                            "group relative overflow-hidden rounded-2xl h-full min-h-[125px]";

                          const content = (
                            <>
                              <Image
                                src={card.image}
                                alt={card.title}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                                sizes="300px"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                              {/* Title - positioned at bottom */}
                              <div className="absolute bottom-4 left-0 right-0 flex justify-center transition-all duration-300 group-hover:bottom-12">
                                <span className={styles.cardTitle}>
                                  {card.title}
                                </span>
                              </div>
                              {/* Hover button - separate absolute positioning */}
                              <div className="absolute bottom-3 left-0 right-0 flex justify-center opacity-0 group-hover:opacity-100 scale-0 group-hover:scale-100 transition-all duration-500">
                                <div className="w-8 h-8 rounded-full bg-[#F5A039] flex items-center justify-center">
                                  <svg
                                    className="w-4 h-4 text-white"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                                    />
                                  </svg>
                                </div>
                              </div>
                            </>
                          );

                          return card.href ? (
                            <Link
                              key={card.title}
                              href={card.href}
                              className={`${commonClasses} cursor-pointer`}
                            >
                              {content}
                            </Link>
                          ) : (
                            <div
                              key={card.title}
                              className={`${commonClasses} cursor-default`}
                            >
                              {content}
                            </div>
                          );
                        })}
                      </div>

                      {simpleList && (
                        <div className="flex flex-col bg-white rounded-3xl px-6 py-0 min-w-[240px] h-full">
                          <ul className="space-y-0 flex-1 overflow-auto">
                            {simpleList.map((item, index) => (
                              <li key={item.label || index}>
                                <Link
                                  href={item.href ?? "#"}
                                  className="flex items-center justify-between py-3 text-sm font-medium text-gray-900 hover:text-[#F5A039] transition-colors border-b border-gray-200 last:border-b-0"
                                >
                                  <span>{item.label}</span>
                                  <svg
                                    className="w-4 h-4 shrink-0 text-gray-400"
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
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  ) : null}

                  <div className="flex flex-col justify-between bg-[#F1EDE6] px-10 py-10 h-full rounded-br-3xl">
                    {linksColumn && (
                      <ul className="space-y-3 text-sm font-medium text-gray-800 py-4">
                        {linksColumn.map((item) => (
                          <NavLinkItem
                            key={item.label}
                            label={item.label}
                            href={item.href}
                          />
                        ))}
                      </ul>
                    )}

                    {/* Divider line */}
                    {linksColumn && contact && (
                      <div className="w-full h-px bg-gray-300 mt-8 mb-12"></div>
                    )}

                    {contact && (
                      <div className="mt-auto space-y-3 text-sm text-gray-600 py-4">
                        <span className="inline-flex items-center justify-center">
                          <Image
                            src="/icons/customer-support.gif"
                            alt="Customer Support"
                            width={80}
                            height={80}
                            className="h-24 w-24"
                            unoptimized
                          />
                        </span>
                        <div>
                          <p className={styles.contactQuestion}>
                            {contact.question}
                          </p>
                          <Link
                            href={`tel:${contact.phone}`}
                            className={`mt-1 flex items-center gap-2 ${styles.contactPhone}`}
                          >
                            <svg
                              className="h-4 w-4"
                              fill="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.88 19.88 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.88 19.88 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.37 1.77.72 2.6a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.83.35 1.7.6 2.6.72A2 2 0 0 1 22 16.92Z" />
                            </svg>
                            {contact.phone}
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
