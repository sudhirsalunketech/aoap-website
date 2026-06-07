import Image from "next/image";

export function OfferDialogScenicFooter() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 bottom-0 h-32 opacity-40"
    >
      <Image
        src="/images/grunge-bottom-white-background.png"
        alt=""
        fill
        sizes="100%"
        className="object-cover object-bottom"
      />
    </div>
  );
}
