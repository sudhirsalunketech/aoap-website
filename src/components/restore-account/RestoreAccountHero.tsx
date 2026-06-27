import Image from "next/image";

export default function RestoreAccountHero() {
  return (
    <div className="relative flex w-full items-center justify-center bg-(--light-orange-100) px-6 pt-8 pb-4 sm:px-8 sm:pt-10">
      <div className="relative aspect-video w-full max-w-80">
        <Image
          src="/images/restore-account.webp"
          alt="Restore account"
          fill
          priority
          quality={100}
          sizes="(max-width: 768px) 100vw, 320px"
          className="w-full md:w-80 object-cover object-contain"
        />
      </div>
    </div>
  );
}
