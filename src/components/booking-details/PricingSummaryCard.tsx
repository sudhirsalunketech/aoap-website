// Built-in / External / Framework
import { CircleCheck, CreditCard, Tag } from "lucide-react";

// Components
import CTAButtonV2 from "@/components/common/CTAButtonV2";

// Utils / Types
import { cn, getCurrencyFormat, getDateFormat } from "@/lib/utils";
import { BookingConfirmationDetails } from "@/types/booking-details";
import { DateFormat } from "@/types/utils";

interface PricingSummaryCardProps {
  booking?: BookingConfirmationDetails;
  paymentUrl?: string;
  paymentMessage?: string;
  paymentType?: string;
}
export default function PricingSummaryCard({
  booking,
  paymentUrl,
  paymentMessage,
  paymentType,
}: PricingSummaryCardProps) {
  // If data hasn't loaded yet, guard against errors
  if (!booking) return <div>Loading booking details...</div>;

  // 1. Destructure left panel (Pricing Details)
  const { units = [], pricing = {}, payments = [] } = booking;
  const totalAmount = pricing.totalAmount ?? 0;
  const subtotal = pricing.subtotal ?? 0;
  const discountAmount = pricing.discountAmount ?? 0;
  // 2. Calculate values for right panel (Pricing Summary)
  const amountPaid = payments
    .filter((p) => p.status === "COMPLETED")
    .reduce((sum, p) => sum + (p.amount ?? 0), 0);

  const remainingBalance = totalAmount - amountPaid;
  const isPartiallyPaid =
    paymentType === "partial" || (remainingBalance > 0 && amountPaid > 0);

  const lastPaymentDate = getDateFormat(
    payments[0]?.paidAt,
    DateFormat.DATE_IN_WORDS_WITH_TIME
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 justify-between gap-12 p-6">
      {/* LEFT COLUMN: PRICING DETAILS */}
      <div className="pricing-details bg-white p-6 rounded-xl">
        <h2 className="text-2xl">Pricing Details</h2>

        {/* Dynamic line items from units array */}
        {units.map((item, index) => (
          <div
            key={item.bookingUnitId || index}
            className="flex justify-between my-3"
          >
            <div className="text-sm  text-[var(--brand-black)] ">
              {item.product?.name || "Accommodation"}
            </div>
            <div className="text-base text-[var(--brand-black)] ">
              {getCurrencyFormat(item.rateSnapshot?.totalWithTax ?? 0)}
            </div>
          </div>
        ))}

        <hr />
        <div className="flex justify-between my-2 mt-3 ">
          <span className="text-sm text-[var(--brand-black)] ">Subtotal</span>
          <span className="text-base text-[var(--brand-black)] my-2">
            {getCurrencyFormat(subtotal)}
          </span>
        </div>

        <div className="flex justify-between text-[var(--brand-black)] mb-3 ">
          <span className="flex justify-center items-center gap-1 text-sm text-[var(--brand-black)] ">
            {" "}
            <Tag className="size-4 rotate-90 text-white fill-(--status-submitted-text)" />
            Promo Code Discount
          </span>
          <span className="text-base text-[var(--brand-black)] ">
            -{getCurrencyFormat(discountAmount)}
          </span>
        </div>
        <hr />
        <div className="flex justify-between font-bold text-md my-4">
          <div className="text-lg">Total</div>
          <div className="text-xl ">{getCurrencyFormat(totalAmount)}</div>
        </div>
      </div>

      {/* RIGHT COLUMN: PRICING SUMMARY */}
      {/* {isPartiallyPaid && ( */}
      <div className="pricing-summary bg-white p-6 rounded-xl">
        <h2 className="text-2xl">Pricing Summary</h2>
        {isPartiallyPaid ? (
          <div className="flex gap-6 bg-(--light-orange-100-hex) rounded-lg p-4 my-4">
            <CircleCheck className="size-16 text-(--brand-orange-200)" />
            <div className="flex flex-col gap-2">
              <h3 className="text-xl">Partially Paid</h3>
              <p className="text-sm">
                {paymentMessage ||
                  "Thank you! Your partial payment has been received, please pay the remaining amount before you visit."}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex gap-6 bg-(--success-soft) rounded-lg p-4 my-4">
            <CircleCheck className="size-16 text-(--success-dark)" />
            <div className="flex flex-col gap-2">
              <h3 className="text-xl text-(--success-dark)">
                Payment Completed
              </h3>
              <p className="text-sm">
                Thank you! Your full payment has been received successfully. We
                look forward to welcoming you.
              </p>
            </div>
          </div>
        )}
        <div className="mt-4 border rounded-xl p-4">
          <div className="flex justify-between pb-2 border-b-1">
            <span className="text-xl text-(--brand-black)">Total</span>
            <span className="text-2xl text-black">
              {getCurrencyFormat(totalAmount)}
            </span>
          </div>
          <div className="flex justify-between my-3 pb-2 border-b-1">
            <span className="text-sm text-(--brand-black)">Amount Paid</span>
            <span className="text-base text-(--success-dark) ">
              {getCurrencyFormat(amountPaid)}
            </span>
          </div>
          {remainingBalance > 0 && (
            <div className="flex justify-between mt-2 text-(--brand-black)">
              <span className="text-sm">Remaining Balance</span>
              <span className={cn("text-base  text-(--alert-dark)")}>
                {getCurrencyFormat(remainingBalance)}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-col lg:flex-row gap-6 justify-around mt-8">
          <div className="flex gap-4 w-full border p-4 rounded-xl">
            <div className="border p-2 rounded-xl max-h-10 2xl:max-h-12">
              {" "}
              <CreditCard className="size-6 2xl:size-8" />
            </div>
            <div className="flex flex-col gap-0 leading-relaxed">
              <div className="text-sm 2xl:text-base text-black">
                Payment Method
              </div>
              <div className="text-xs 2xl:text-sm text-(--brand-black) font-medium">
                {payments[0]?.paymentMethod}
              </div>
            </div>
          </div>
          {/* Paid on card */}
          <div className="flex gap-4 border p-4 w-full rounded-xl">
            <div className="border p-2 rounded-xl max-h-10 2xl:max-h-12">
              <CreditCard className="size-6 2xl:size-8" />
            </div>
            <div className="flex flex-col gap-0 leading-relaxed">
              <div className="text-sm 2xl:text-base text-black">Paid On</div>
              <div className="text-(--brand-black)">{lastPaymentDate}</div>
            </div>
          </div>
        </div>
        <div className="w-7/10 mx-auto mt-4">
          <CTAButtonV2
            text="Pay Balance Amount"
            className={cn(
              "w-full",
              (remainingBalance <= 0 || !paymentUrl) && "!hidden"
            )}
            onClick={() => {
              if (!paymentUrl) return;
              window.location.href = paymentUrl;
            }}
          />
        </div>
      </div>
      {/* )} */}
    </div>
  );
}
