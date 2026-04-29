import { X } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import CTAButtonV2 from "./CTAButtonV2";

type successModalProp = {
  handleClick: () => void;
  btnText: string;
  navigating: boolean;
  onOpenChange: (open: boolean) => void;
};
export const SuccessModal = ({
  handleClick,
  btnText,
  navigating,
  onOpenChange,
}: successModalProp) => {
  const router = useRouter();
  return (
    <>
      <div className="absolute inset-0 z-100 h-screen bg-black/30 w-full backdrop-blur-md flex justify-center items-center">
        <div className="relative bg-white shadow-xl rounded-xl p-8 w-lg z-100 flex flex-col justify-center items-center">
          <div className="absolute top-4 right-4 hover-text-white hover:bg-[var(--brand-orange)] p-1 rounded-full group">
            <X
              size="16"
              className="group-hover:!text-white"
              onClick={() => {
                router.push("/");
              }}
            />
          </div>
          <div className="flex flex-col justify-center items-center text-center ">
            <div className="">
              <Image
                src={"/images/check-success.gif"}
                alt={"success gif"}
                width={100}
                height={100}
              />
            </div>
            <div className="flex flex-col gap-2 mb-6">
              <h2 className="text-md md:text-2xl font-[syne] font-semibold">
                Password Updated Successfully
              </h2>
              <p className="text-center max-w-sm text-[var(--accent-dark)]">
                Your password has been updated. You can now log in with it.
              </p>
            </div>
            <CTAButtonV2
              variant="orange"
              text={btnText}
              iconSrc="/icons/arrow_forward.svg"
              iconClassName="!size-4"
              className="w-sm z-50"
              disabled={navigating}
              onClick={() => {
                handleClick();
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};
