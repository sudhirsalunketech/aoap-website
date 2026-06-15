// Components
import styles from "@/app/[locale]/booking-details/page.module.scss";
import { Skeleton } from "@/components/ui/skeleton";

// Utils
import { cn } from "@/lib/utils";

// Types
import { BookingDetailsPageVariant } from "@/types/bookingDetailsPage";

type BookingDetailsPageSkeletonProps = {
  variant?: BookingDetailsPageVariant;
  showSpecialRequests?: boolean;
  withWrapper?: boolean;
  className?: string;
};

type CardSkeletonProps = {
  children: React.ReactNode;
  className?: string;
};
export function CardSkeleton({ children, className }: CardSkeletonProps) {
  return (
    <div className={cn(styles.deafultCard, className)} aria-hidden="true">
      {children}
    </div>
  );
}

function HeaderSkeleton({ variant }: { variant: BookingDetailsPageVariant }) {
  return (
    <div className={styles.bookingHeaderWrapper}>
      {variant === BookingDetailsPageVariant.Confirmation ? (
        <Skeleton className="mx-auto mb-4 size-28 rounded-full bg-gray-200 sm:size-32" />
      ) : null}
      <Skeleton className="mx-auto h-8 w-56 max-w-full rounded-lg bg-gray-200" />
      <div className="mx-auto mt-4 flex w-full max-w-xl flex-col items-center gap-2">
        <Skeleton className="h-5 w-full rounded-md bg-gray-200" />
        <Skeleton className="h-5 w-64 max-w-full rounded-md bg-gray-200" />
      </div>
      <div className="mt-4 mb-6 flex justify-center">
        <Skeleton className="h-12 w-52 rounded-full bg-gray-200" />
      </div>
    </div>
  );
}

function SpecialRequestsSkeleton() {
  return (
    <CardSkeleton>
      <Skeleton className="mb-6 h-8 w-56 rounded-lg bg-gray-200" />
      <div className="flex flex-wrap justify-between gap-4 border-b border-border pb-6">
        <Skeleton className="h-5 w-28 rounded-md bg-gray-200" />
        <Skeleton className="h-5 w-32 rounded-md bg-gray-200" />
        <Skeleton className="h-5 w-36 rounded-md bg-gray-200" />
      </div>
      <Skeleton className="mt-6 h-5 w-64 rounded-md bg-gray-200" />
      <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:gap-8">
        <Skeleton className="h-28 flex-1 rounded-xl bg-gray-200" />
        <div className="flex w-full flex-col gap-4 lg:w-72">
          <Skeleton className="h-12 rounded-lg bg-gray-200" />
          <Skeleton className="h-12 rounded-lg bg-gray-200" />
        </div>
      </div>
      <div className="mt-8 flex justify-center">
        <Skeleton className="h-11 w-52 rounded-full bg-gray-200" />
      </div>
    </CardSkeleton>
  );
}

function StaySummarySkeleton() {
  return (
    <CardSkeleton>
      <Skeleton className="mb-6 h-8 w-44 rounded-lg bg-gray-200" />
      <div className="mb-6 rounded-2xl border border-border">
        <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
          <Skeleton className="h-5 w-56 rounded-md bg-gray-200" />
          <Skeleton className="h-5 w-24 rounded-md bg-gray-200" />
        </div>
        <div className="flex justify-center py-4">
          <Skeleton className="h-5 w-32 rounded-md bg-gray-200" />
        </div>
      </div>
      <div className="flex flex-col gap-6 lg:flex-row lg:justify-between">
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <Skeleton className="h-36 w-full rounded-2xl bg-gray-200 sm:w-48" />
            <div className="flex flex-1 flex-col gap-3">
              <Skeleton className="h-6 w-48 rounded-md bg-gray-200" />
              <Skeleton className="h-4 w-32 rounded-md bg-gray-200" />
              <Skeleton className="h-4 w-40 rounded-md bg-gray-200" />
              <Skeleton className="h-4 w-36 rounded-md bg-gray-200" />
            </div>
          </div>
        </div>
        <div className="flex w-full flex-col gap-4 lg:w-72">
          <Skeleton className="h-44 w-full rounded-xl bg-gray-200 md:h-52 md:w-52" />
          <div className="flex flex-col gap-3 rounded-xl bg-background p-4">
            <Skeleton className="h-4 w-full rounded-md bg-gray-200" />
            <Skeleton className="h-4 w-56 rounded-md bg-gray-200" />
            <Skeleton className="h-4 w-40 rounded-md bg-gray-200" />
          </div>
          <Skeleton className="h-5 w-40 rounded-md bg-gray-200" />
        </div>
      </div>
    </CardSkeleton>
  );
}

function PricingSummarySkeleton() {
  return (
    <div
      className="grid grid-cols-1 gap-8 p-2 lg:grid-cols-2 lg:gap-12 lg:p-6"
      aria-hidden="true"
    >
      <div className="rounded-xl bg-background p-6">
        <Skeleton className="mb-6 h-7 w-44 rounded-lg bg-gray-200" />
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="flex justify-between gap-4">
              <Skeleton className="h-4 w-32 rounded-md bg-gray-200" />
              <Skeleton className="h-4 w-16 rounded-md bg-gray-200" />
            </div>
          ))}
        </div>
        <div className="my-4 h-px w-full bg-border" />
        <div className="space-y-3">
          <div className="flex justify-between gap-4">
            <Skeleton className="h-4 w-24 rounded-md bg-gray-200" />
            <Skeleton className="h-4 w-16 rounded-md bg-gray-200" />
          </div>
          <div className="flex justify-between gap-4">
            <Skeleton className="h-4 w-36 rounded-md bg-gray-200" />
            <Skeleton className="h-4 w-16 rounded-md bg-gray-200" />
          </div>
        </div>
        <div className="my-4 h-px w-full bg-border" />
        <div className="flex justify-between gap-4">
          <Skeleton className="h-6 w-16 rounded-md bg-gray-200" />
          <Skeleton className="h-6 w-24 rounded-md bg-gray-200" />
        </div>
      </div>
      <div className="rounded-xl bg-background p-6">
        <Skeleton className="mb-6 h-7 w-44 rounded-lg bg-gray-200" />
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="flex justify-between gap-4">
              <Skeleton className="h-4 w-32 rounded-md bg-gray-200" />
              <Skeleton className="h-4 w-20 rounded-md bg-gray-200" />
            </div>
          ))}
        </div>
        <Skeleton className="my-6 h-11 w-full rounded-full bg-gray-200" />
      </div>
    </div>
  );
}

function ActionsSkeleton() {
  return (
    <CardSkeleton>
      <Skeleton className="mb-6 h-8 w-40 rounded-lg bg-gray-200" />
      <div className="flex flex-wrap gap-3 lg:gap-4">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton
            key={index}
            className="h-12 min-w-36 flex-1 rounded-full bg-gray-200 sm:flex-none sm:w-44"
          />
        ))}
      </div>
    </CardSkeleton>
  );
}

function ImportantInformationSkeleton() {
  return (
    <div className="rounded-xl bg-background p-4" aria-hidden="true">
      <Skeleton className="mb-4 h-7 w-56 rounded-lg bg-gray-200" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="rounded-xl border border-border p-4">
            <div className="flex items-center gap-2">
              <Skeleton className="size-9 rounded-full bg-gray-200" />
              <Skeleton className="h-4 w-32 rounded-md bg-gray-200" />
            </div>
            <Skeleton className="mt-3 h-4 w-full rounded-md bg-gray-200" />
            <Skeleton className="mt-2 h-4 w-56 rounded-md bg-gray-200" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function BookingDetailsPageSkeleton({
  variant = BookingDetailsPageVariant.Details,
  showSpecialRequests = variant === BookingDetailsPageVariant.Confirmation,
  withWrapper = true,
  className,
}: BookingDetailsPageSkeletonProps) {
  const content = (
    <>
      <HeaderSkeleton variant={variant} />
      <div className={styles.bookingMainContent}>
        <div className={styles.bookingDetails}>
          {showSpecialRequests ? <SpecialRequestsSkeleton /> : null}
          <StaySummarySkeleton />
          <PricingSummarySkeleton />
          <ActionsSkeleton />
          <ImportantInformationSkeleton />
        </div>
      </div>
      {variant === BookingDetailsPageVariant.Confirmation ? (
        <div className={cn(styles.btnWrapper, "mt-8")}>
          <Skeleton className="mx-auto h-11 w-56 rounded-full bg-gray-200" />
        </div>
      ) : null}
    </>
  );

  if (!withWrapper) {
    return (
      <div
        className={className}
        aria-busy="true"
        aria-label="Loading booking details"
      >
        {content}
      </div>
    );
  }

  return (
    <div
      className={cn(styles.bookingParentWrapper, className)}
      aria-busy="true"
      aria-label="Loading booking details"
    >
      {content}
    </div>
  );
}
