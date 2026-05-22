import mainNavStyles from "@/components/common/MainNavbarV2/MainNavbarV2.module.scss";
import Logo from "@/components/ui/Logo";

export default function BookingDetailsLogoHeader() {
  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-50 ${mainNavStyles.header}`}
      >
        <div
          className={`relative shadow-md text-[var(--dark-ink)] ${mainNavStyles.headerBg}`}
        >
          <div className="mx-auto flex h-20 w-full max-w-full items-center justify-center px-8">
            <Logo
              variant="dark"
              width={115}
              height={60}
              className={`flex shrink-0 items-center gap-9 ${mainNavStyles.logoContainerLight}`}
              priority
            />
            <span className="sr-only">AOAP Home</span>
          </div>
        </div>
      </header>
      <div className="h-20 shrink-0" aria-hidden />
    </>
  );
}
