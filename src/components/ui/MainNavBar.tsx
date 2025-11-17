import Image from "next/image";
import { useMemo, useState } from "react";
import CTAButton from "./CTAButton";
import Logo from "./Logo";
import NavMegaMenu from "./NavMegaMenu";

type BookingCTAConfig = {
  text: string;
  bgColor: string;
};

type MainNavBarProps = {
  isMobile: boolean;
  bookingCTAConfig: BookingCTAConfig;
  onOpenMobileMenu: () => void;
  isScrolledPastGearhead?: boolean;
  bookingWidget?: React.ReactNode;
};

export default function MainNavBar({
  isMobile,
  bookingCTAConfig,
  onOpenMobileMenu,
  isScrolledPastGearhead = false,
  bookingWidget,
}: MainNavBarProps) {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const navItems = useMemo(
    () => [
      {
        label: "Stays",
        feature: {
          heading: "Discover Ways to Stay at AOAP",
          description:
            "Cabins, RV sites, and more—perfect stays tailored to your adventure.",
          ctaLabel: "View all Stay Options",
          image:
            "https://images.unsplash.com/photo-1604017011826-d9d248131b4d?q=80&w=1200&auto=format&fit=crop",
        },
        cards: [
          {
            title: "Duplex Cabins",
            image:
              "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Dry Cabins",
            image:
              "https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Modern Cabins",
            image:
              "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Bunkhouse Cabin",
            image:
              "https://images.unsplash.com/photo-1512914890250-353c57f79de6?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "RV Site",
            image:
              "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Camping",
            image:
              "https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=600&auto=format&fit=crop",
          },
        ],
        linksColumn: [
          { label: "FAQs" },
          { label: "Maps and Directions" },
          { label: "Report a Concern" },
          { label: "Reservation Policies" },
        ],
        contact: {
          question: "Need to contact us but don’t know who to call?",
          phone: "+1 (888) 660-4620",
        },
      },
      {
        label: "Amenities",
        cards: [
          {
            title: "Water Park",
            image:
              "https://images.unsplash.com/photo-1554797589-7241bb691973?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Dining",
            image:
              "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Wellness",
            image:
              "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Kid-Friendly",
            image:
              "https://images.unsplash.com/photo-1503455637927-730bce8583c0?q=80&w=600&auto=format&fit=crop",
          },
        ],
        linksColumn: [
          { label: "All Amenities" },
          { label: "Dining Experiences" },
          { label: "Spa Menu" },
          { label: "Guest Services" },
        ],
      },
      {
        label: "Adventure",
        cards: [
          {
            title: "ATV Trails",
            image:
              "https://images.unsplash.com/photo-1605120869560-16057e4d521f?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Zipline",
            image:
              "https://images.unsplash.com/photo-1528819622765-d6bcf132f793?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Guided Tours",
            image:
              "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Night Rides",
            image:
              "https://images.unsplash.com/photo-1520694478166-daaaaec95b69?q=80&w=600&auto=format&fit=crop",
          },
        ],
        linksColumn: [
          { label: "Adventure Overview" },
          { label: "Group Activities" },
          { label: "Safety Briefing" },
          { label: "Waiver & Policies" },
        ],
      },
      {
        label: "Group Bookings",
        cards: [
          {
            title: "Corporate Retreats",
            image:
              "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Family Reunions",
            image:
              "https://images.unsplash.com/photo-1519682337058-a94d519337bc?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Team Building",
            image:
              "https://images.unsplash.com/photo-1423479185714-b92a5c0aeccd?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Private Events",
            image:
              "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=600&auto=format&fit=crop",
          },
        ],
        linksColumn: [
          { label: "Group Packages" },
          { label: "Event Planning" },
          { label: "Catering Options" },
          { label: "Book a Tour" },
        ],
      },
      {
        label: "More",
        cards: [
          {
            title: "Events Calendar",
            image:
              "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Member Benefits",
            image:
              "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Blog & Guides",
            image:
              "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?q=80&w=600&auto=format&fit=crop",
          },
          {
            title: "Gift Cards",
            image:
              "https://images.unsplash.com/photo-1473186505569-9c61870c11f9?q=80&w=600&auto=format&fit=crop",
          },
        ],
        linksColumn: [
          { label: "About AOAP" },
          { label: "Careers" },
          { label: "Press & Media" },
          { label: "Contact Us" },
        ],
      },
    ],
    []
  );

  const isLightNav =
    !isMobile && (Boolean(activeMenu) || isScrolledPastGearhead);

  if (isMobile) {
    return (
      <header className="absolute inset-x-0 top-0 z-50 text-white">
        <div className="bg-black/35 backdrop-blur-sm">
          <div
            className="mx-auto flex h-16 max-w-[1300px] items-center"
            style={{ paddingLeft: "0px", paddingRight: "8px" }}
          >
            <div
              className="flex items-center gap-3"
              style={{ marginLeft: "-8px" }}
            >
              <button
                onClick={onOpenMobileMenu}
                className="text-white"
                aria-label="Open menu"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>

              <a href="#" className="flex items-center gap-3">
                <Logo variant="light" width={100} height={50} />
                <span className="sr-only">AOAP Home</span>
              </a>
            </div>

            <div className="flex items-center gap-3 ml-auto">
              <a
                href="tel:+18886604620"
                className="text-white"
                aria-label="Call AOAP"
              >
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.88 19.88 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.88 19.88 0 0 1 2.08 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.9.37 1.77.72 2.6a2 2 0 0 1-.45 2.11l-1.27 1.27a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.83.35 1.7.6 2.6.72A2 2 0 0 1 22 16.92Z" />
                </svg>
              </a>
              <button
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F5A039]"
                aria-label="User account"
              >
                <Image
                  src="/images/svg/person.svg"
                  alt="Login icon"
                  width={20}
                  height={20}
                  className="h-5 w-5"
                  unoptimized
                />
              </button>
            </div>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className={`z-50 relative`} style={{ overflowX: "visible" }}>
      <div
        className={`transition-colors duration-200 ${
          isLightNav
            ? "bg-white shadow-md text-[#1F1F1F]"
            : "bg-transparent text-white"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-15 pl-0 pr-7 sm:pl-0 sm:pr-6 lg:pl-0 lg:pr-8 lg:ml-[10px]">
          {/* moved right by ml-8; removed negative margins */}
          <a href="#" className="flex items-center gap-9 ml-8 shrink-0">
            <Logo
              variant={isLightNav ? "dark" : "light"}
              width={100}
              height={50}
            />
            <span className="sr-only">AOAP Home</span>
          </a>

          {/* bookingWidget now sits right of logo (also nudged by ml-4) */}
          {bookingWidget && (
            <div
              className="hidden md:flex items-center ml-12"
              style={{ transform: "translateX(75px)" }}
            >
              {bookingWidget}
            </div>
          )}

          {/* Navigation - hidden when booking widget is shown */}
          {!bookingWidget && (
            <nav className="hidden items-center gap-[40px] md:flex flex-1">
              {navItems.map((item) => (
                <NavMegaMenu
                  key={item.label}
                  label={item.label}
                  feature={item.feature}
                  cards={item.cards}
                  linksColumn={item.linksColumn}
                  contact={item.contact}
                  isLight={isLightNav}
                  onOpenChange={(open, label) =>
                    setActiveMenu(open ? label : null)
                  }
                />
              ))}
            </nav>
          )}

          {/* Right side: Booking Widget (when scrolled past) or Login/CTA/EN */}
          <div
            className={`flex items-center gap-4 shrink-0 ${bookingWidget ? "ml-auto mr-8" : ""}`}
          >
            {/* NOTE: render login/CTA only when bookingWidget is NOT present */}
            {!bookingWidget ? (
              <>
                <button
                  className={`flex items-center gap-2 ${
                    isLightNav ? "text-[#1F1F1F]" : "text-white"
                  }`}
                  style={{
                    fontFamily: "Poppins",
                    fontSize: "11px",
                    lineHeight: "18px",
                  }}
                >
                  <Image
                    src="/images/svg/person.svg"
                    alt="Login icon"
                    width={20}
                    height={20}
                    className="h-5 w-5"
                    unoptimized
                  />
                  <span style={{ fontWeight: 400 }}>LOGIN</span>
                </button>

                <CTAButton
                  text={bookingCTAConfig.text}
                  bgColor={bookingCTAConfig.bgColor}
                  isMobile={false}
                />

                <button
                  className={`flex items-center gap-1 ${
                    isLightNav ? "text-[#1F1F1F]" : "text-white"
                  }`}
                  style={{
                    fontFamily: "Poppins",
                    fontSize: "11px",
                    fontWeight: 400,
                    lineHeight: "18px",
                  }}
                >
                  <span>EN</span>
                  <svg
                    className="h-3 w-3"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M7 10l5 5 5-5z" />
                  </svg>
                </button>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </header>
  );
}
