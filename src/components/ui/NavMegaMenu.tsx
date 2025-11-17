import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

type MegaMenuItem = {
  label: string;
  href?: string;
};

type StaysCard = {
  title: string;
  image: string;
};

export type NavMegaMenuProps = {
  label: string;
  feature?: {
    heading: string;
    description: string;
    ctaLabel: string;
    ctaHref?: string;
    image: string;
  };
  cards?: StaysCard[];
  linksColumn?: MegaMenuItem[];
  contact?: {
    question: string;
    phone: string;
  };
  className?: string;
  isLight?: boolean;
  onOpenChange?: (open: boolean, label: string) => void;
};

export default function NavMegaMenu({
  label,
  feature,
  cards,
  linksColumn,
  contact,
  className,
  isLight = false,
  onOpenChange,
}: NavMegaMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const handleOpenChange = (open: boolean) => {
    if (open === isOpen) return;
    setIsOpen(open);
    onOpenChange?.(open, label);
  };

  const handleToggle = () => {
    handleOpenChange(!isOpen);
  };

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

  const buttonIsLight = isLight || isOpen;

  return (
    <div
      ref={menuRef}
      className={cn("relative", className)}
      style={{ position: 'relative', overflow: 'visible' }}
    >
      <button
        onClick={handleToggle}
        className={cn(
          "flex items-center gap-1 transition-colors",
          buttonIsLight ? "text-[#1F1F1F]" : "text-white",
        )}
        style={{
          fontFamily: "Poppins",
          fontSize: "11px",
          fontWeight: 400,
          lineHeight: "18px",
        }}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        {label}
        <Image
          src="/icons/vuesax/linear/arrow-down.svg"
          alt="Dropdown"
          width={16}
          height={16}
          className={cn(
            "w-4 h-4 transition-transform duration-150",
            isOpen ? "rotate-180" : "",
          )}
          unoptimized
          aria-hidden="true"
        />
      </button>

      {isOpen && (
        <div 
          className="fixed left-0 right-0 top-16 z-40 bg-[#F5EBDD] p-6 shadow-2xl"
          style={{
            width: '100%',
          }}
          onMouseEnter={(e) => e.stopPropagation()}
        >
          <div className="mx-auto max-w-[1200px] grid grid-cols-[1.4fr_1.4fr_1fr] gap-6">
            {feature && (
              <div className="relative min-h-[260px] overflow-hidden rounded-3xl">
                <Image
                  src={feature.image}
                  alt={feature.heading}
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 35vw, 90vw"
                />
                <div className="relative z-10 flex h-full flex-col justify-between bg-black/40 p-5 text-white">
                  <div>
                    <p className="text-lg font-semibold leading-tight">
                      {feature.heading}
                    </p>
                    <p className="mt-2 text-sm opacity-80">
                      {feature.description}
                    </p>
                  </div>
                  <a
                    href={feature.ctaHref ?? "#"}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-gray-900"
                  >
                    {feature.ctaLabel}
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#F5A039]">
                      <svg
                        className="h-3 w-3 text-white"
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
                    </span>
                  </a>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>
            )}

            {cards && (
              <div className="grid grid-cols-2 gap-3">
                {cards.map((card) => (
                  <a
                    key={card.title}
                    href="#"
                    className="group relative overflow-hidden rounded-3xl"
                    style={{ minHeight: "120px" }}
                  >
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="300px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                    <span className="absolute bottom-3 left-3 text-sm font-medium text-white">
                      {card.title}
                    </span>
                  </a>
                ))}
              </div>
            )}

            <div className="flex flex-col justify-between rounded-3xl bg-white p-6">
              {linksColumn && (
                <ul className="space-y-3 text-sm font-medium text-gray-800">
                  {linksColumn.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href ?? "#"}
                        className="transition-colors hover:text-[#F5A039]"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}

              {contact && (
                <div className="mt-6 space-y-3 text-sm text-gray-600">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5E1C9]">
                    <svg
                      className="h-5 w-5 text-[#F5A039]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.88 19.88 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.88 19.88 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.37 1.77.72 2.6a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.83.35 1.7.6 2.6.72A2 2 0 0 1 22 16.92Z" />
                    </svg>
                  </span>
                  <div>
                    <p className="font-medium text-gray-900">
                      {contact.question}
                    </p>
                    <a
                      href={`tel:${contact.phone}`}
                      className="mt-1 flex items-center gap-2 font-semibold text-gray-900"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.88 19.88 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.88 19.88 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.37 1.77.72 2.6a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.83.35 1.7.6 2.6.72A2 2 0 0 1 22 16.92Z" />
                      </svg>
                      {contact.phone}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
