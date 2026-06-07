import Image from "next/image";

type OfferDialogHeadingProps = {
  title: string;
};

export function OfferDialogHeading({ title }: OfferDialogHeadingProps) {
  return (
    <div className="max-w-8/10 flex flex-col items-center">
      <p className="font-playball text-5xl leading-16 text-(--accent-green)">
        {title}
      </p>
      <Image
        src="/images/home/thin-brush.svg"
        alt=""
        width={0}
        height={0}
        sizes="100%"
        className="w-7/10"
      />
    </div>
  );
}
