// Built-in / External / Framework
import { CircleParking, Download, ReceiptText } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

// Utils
import { cn } from "@/lib/utils";

const ImportantInformation = () => {
  const [isNavigating, setIsNavigating] = useState<boolean>(false);
  const router = useRouter();
  return (
    <>
      <div className="bg-white rounded-xl p-4">
        <h3 className="text-2xl fornt-bold">Important Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {/* ---------------Card-1 ----------------------*/}

          <div className="border rounded-xl p-4 ">
            <div className="flex flex-col">
              {" "}
              <div className="flex gap-2 items-center">
                <div className="border border-(--brand-orange-200) bg-(--light-orange-200) rounded-full p-2 ">
                  <Download className="size-5 rotate-270 text-(--brand-orange-200)" />{" "}
                </div>
                <h4 className="text-base ">Check-in Instruction</h4>
              </div>
              <p className="text-base pl-10 text-(--brand-black)">
                Check-in starts at 3:00 PM. Early check-in may be available upon
                request
              </p>
            </div>
          </div>
          {/* ---------------Card-2 ----------------------*/}
          <div className="border rounded-xl p-4 ">
            <div className="flex flex-col">
              {" "}
              <div className="flex gap-2 items-center">
                <div className="border border-(--dark-blue) bg-(--blue-soft) rounded-full p-2 ">
                  <CircleParking className="size-5 text-(--dark-blue) text-(--brand-orange-200)" />{" "}
                </div>
                <h4 className="text-base ">Parking</h4>
              </div>
              <p className="text-base pl-10 text-(--brand-black)">
                Free parking is available on the site for all the guests
              </p>
            </div>
            {/* ---------------Card-3 ----------------------*/}
          </div>
          <div className="border rounded-xl p-4 ">
            <div className="flex flex-col">
              {" "}
              <div className="flex gap-2 items-center">
                <div className="border border-(--brand-orange-200) bg-(--light-orange-200) rounded-full p-2 ">
                  <ReceiptText className="size-5 text-(--brand-orange-200)" />{" "}
                </div>
                <h4 className="text-base ">Cancellation policy</h4>
              </div>
              <p className="text-base pl-10 text-(--brand-black)">
                For any refunds issued, we retain a 3.5% processing fee.
                <span
                  className={cn(
                    "text-(--brand-orange) text-sm font-medium cursor-pointer",
                    isNavigating && "pointer-events-none opacity-50 select-none"
                  )}
                  onClick={() => {
                    setIsNavigating(true);
                    router.push("/rules-and-policies");
                  }}
                >
                  {isNavigating ? " Opening.." : "View full policy"}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ImportantInformation;
