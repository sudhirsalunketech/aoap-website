// Built-in / External / Framework
import Image from "next/image";

// Utils / Constants / Types
import { REQUEST_TAGS_CONFIG } from "@/constants/booking";
import type { ParsedSpecialRequests } from "@/types/booking-details";

type SpecialRequestsSummaryProps = {
  specialRequests: ParsedSpecialRequests | null;
};

export default function SpecialRequestsSummary({
  specialRequests,
}: SpecialRequestsSummaryProps) {
  if (!specialRequests) {
    return null;
  }

  return (
    <div className="bg-[var(--light-orange-100)] border border-[var(--brand-orange-200)] rounded-xl min-h-50">
      <div className="flex items-center justify-center gap-2 text-sm p-2 pt-4 ">
        <Image
          src="/images/cabin-images/inclusive-star.svg"
          alt="star"
          width={100}
          height={100}
          className="size-4"
        />
        <span className="whitespace-nowrap text-sm md:text-lg">
          Special Requests
        </span>
        <Image
          src="/images/cabin-images/inclusive-star.svg"
          alt="star"
          width={14}
          height={14}
          className="size-4"
        />
      </div>
      <div className="flex flex-col gap-4 p-6">
        <div className="flex gap-2 w-full flex-wrap">
          {REQUEST_TAGS_CONFIG.map((tag) => {
            if (!specialRequests[tag.key as keyof ParsedSpecialRequests]) {
              return null;
            }
            return (
              <span
                key={tag.key}
                className="bg-[var(--brand-orange)] min-h-0 justify-center items-center rounded-full py-1 px-2 md:px-3 md:py-2 text-(--2xs) md:text-sm text-white "
              >
                {tag.label}
              </span>
            );
          })}
        </div>
        <div className="grid grid-cols-4">
          <div>
            <p className="text-md md:text-lg text-gray-500">IATA #</p>
            <p className="text-md md:text-lg text-black">
              {specialRequests.iataNumber || "—"}
            </p>
          </div>
          <div>
            <p className="text-md md:text-lg text-gray-500">
              Estimated Time of Arrival
            </p>
            <p className="text-md md:text-lg text-black">
              {specialRequests.estimatedArrivalTime || "—"}
            </p>
          </div>
          <div className="col-span-2">
            <p className="text-md md:text-lg text-gray-500">
              What would make your stay memorable?
            </p>
            <p className="text-md md:text-lg text-black">
              {specialRequests.memorableStayRequest || "—"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
