import Image from "next/image";
import { DialogTitle } from "../ui/dialog";

type OfferDialogHeadingProps = {
  title: string;
};

export function OfferDialogHeading({ title }: OfferDialogHeadingProps) {
  return (
    <div className="max-w-8/10 flex flex-col items-center z-20">
      <DialogTitle>
        <p className="font-playball text-4xl leading-tight text-(--accent-green)">
          {title}
        </p>
      </DialogTitle>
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
