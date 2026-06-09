import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import styles from "@/styles/scss/cabindetails.module.scss";

const bone = "bg-gray-200";

const HighlightRowSkeleton = () => (
  <div className="flex flex-row gap-3 md:gap-5">
    <Skeleton className={cn("mt-0.5 h-5 w-5 shrink-0 rounded-full", bone)} />
    <div className="flex-1 space-y-2">
      <Skeleton className={cn("h-4 w-40", bone)} />
      <Skeleton className={cn("h-3 w-full max-w-md", bone)} />
      <Skeleton className={cn("hidden h-3 w-3/4 md:block", bone)} />
    </div>
  </div>
);

const ReviewCardSkeleton = () => (
  <div className="w-full space-y-3 rounded-lg border border-var(--border-gray) p-4">
    <div className="flex items-center gap-3">
      <Skeleton className={cn("h-10 w-10 shrink-0 rounded-full", bone)} />
      <div className="space-y-1.5">
        <Skeleton className={cn("h-4 w-28", bone)} />
        <Skeleton className={cn("h-3 w-20", bone)} />
      </div>
    </div>
    <Skeleton className={cn("h-4 w-full", bone)} />
    <Skeleton className={cn("h-4 w-full", bone)} />
    <Skeleton className={cn("h-4 w-2/3", bone)} />
  </div>
);

const GallerySkeletonDesktop = () => (
  <div
    className={cn(
      "hidden w-full flex-col gap-4 md:flex md:gap-6",
      styles["cabin-scroll"]
    )}
  >
    <div className="flex w-full items-center justify-between pr-2">
      <Skeleton className={cn("h-9 w-2/3 max-w-xl", bone)} />
      <Skeleton className={cn("h-5 w-16", bone)} />
    </div>

    <div className="grid h-110 w-full min-h-0 grid-cols-2 gap-2 overflow-hidden rounded-lg md:gap-3 2xl:h-150">
      <Skeleton className={cn("min-h-0 h-full w-full rounded-l-lg", bone)} />
      <div className="grid min-h-0 h-full grid-cols-2 grid-rows-2 gap-2 md:gap-3">
        <Skeleton className={cn("h-full w-full", bone)} />
        <Skeleton className={cn("h-full w-full rounded-tr-lg", bone)} />
        <Skeleton className={cn("h-full w-full", bone)} />
        <Skeleton className={cn("h-full w-full rounded-br-lg", bone)} />
      </div>
    </div>
  </div>
);

const GallerySkeletonMobile = () => (
  <div className={cn("block w-full md:hidden", styles["cabin-scroll"])}>
    <Skeleton className={cn("aspect-[4/3] w-full rounded-none", bone)} />

    <div className="relative -mt-5 rounded-t-3xl bg-white px-4 pb-4 pt-6">
      <Skeleton className={cn("mx-auto h-8 w-4/5 max-w-sm", bone)} />

      <div className="mt-4 flex flex-col items-center gap-2 px-2">
        <Skeleton className={cn("h-4 w-48", bone)} />
        <Skeleton className={cn("h-4 w-36", bone)} />
      </div>

      <div className="mt-4 flex items-center justify-between px-6">
        <Skeleton className={cn("h-8 w-16 rounded-md", bone)} />
        <Skeleton className={cn("h-10 w-16", bone)} />
        <Skeleton className={cn("h-8 w-20", bone)} />
      </div>

      <Skeleton className={cn("mx-auto mt-3 h-4 w-56", bone)} />
      <Skeleton className={cn("mx-auto mt-2 h-3 w-44", bone)} />
    </div>
  </div>
);

const CabinDetailsSkeleton = () => (
  <>
    <div className="hidden md:block">
      <Skeleton className={cn("h-10 w-24", bone)} />
    </div>

    <GallerySkeletonDesktop />
    <GallerySkeletonMobile />

    <div className="lg:grid lg:grid-cols-3 lg:gap-8 2xl:grid-cols-7">
      <div className="flex w-full min-w-0 flex-col gap-6 md:gap-8 lg:col-span-2 2xl:col-span-4">
        {/* Cabin Meta - Desktop */}
        <div className="hidden space-y-3 px-2 md:block md:pl-4">
          <Skeleton className={cn("h-6 w-2/3 max-w-lg", bone)} />
          <Skeleton className={cn("h-4 w-52", bone)} />
          <Skeleton className={cn("h-4 w-40", bone)} />
        </div>

        {/* Guest Favourite Card - Desktop */}
        <Skeleton
          className={cn("hidden h-20 w-full rounded-md md:block", bone)}
        />

        {/* Navigation Tabs */}
        <div className="mx-0 flex gap-3 overflow-hidden rounded-md border border-(--border-grey) bg-white px-3 py-3 shadow-md md:px-4">
          {Array.from({ length: 7 }).map((_, index) => (
            <Skeleton
              key={index}
              className={cn("h-5 w-16 shrink-0 md:w-20", bone)}
            />
          ))}
        </div>

        {/* Highlights */}
        <div className="mt-6 rounded-md bg-white p-4 shadow-sm md:mt-8 md:p-4">
          <Skeleton className={cn("mb-4 h-7 w-32 md:mb-8", bone)} />
          <div className="grid grid-cols-1 gap-4 md:ml-2 md:space-y-8 md:gap-0">
            {Array.from({ length: 4 }).map((_, index) => (
              <HighlightRowSkeleton key={index} />
            ))}
          </div>
        </div>

        {/* All Inclusive */}
        <div className="flex flex-col gap-4 rounded-md bg-white p-4 shadow-sm md:p-4">
          <Skeleton className={cn("h-7 w-36", bone)} />
          <div className="flex items-center justify-center pb-4 md:pb-6">
            <Skeleton className={cn("h-8 w-56 rounded-full md:w-72", bone)} />
          </div>
          <div className="mt-2 grid grid-cols-1 gap-3 md:mt-4 md:grid-cols-2 md:gap-x-16 md:gap-y-8">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="flex items-start gap-3 md:gap-5">
                <Skeleton className={cn("mt-0.5 h-5 w-5 shrink-0", bone)} />
                <Skeleton className={cn("h-4 w-36", bone)} />
              </div>
            ))}
          </div>
        </div>

        {/* About This Cabin */}
        <div className="space-y-4 rounded-md bg-white p-4 shadow-sm md:space-y-6 md:p-6">
          <Skeleton className={cn("h-7 w-44", bone)} />
          <div className="mt-4 space-y-2">
            <Skeleton className={cn("h-4 w-full", bone)} />
            <Skeleton className={cn("h-4 w-full", bone)} />
            <Skeleton className={cn("h-4 w-full", bone)} />
            <Skeleton className={cn("h-4 w-3/4", bone)} />
          </div>
          <Skeleton className={cn("h-9 w-28 rounded-full", bone)} />

          <div className="pt-2">
            <Skeleton className={cn("mb-3 h-6 w-40 md:mb-4", bone)} />
            <div className="flex gap-3 overflow-hidden">
              <Skeleton
                className={cn(
                  "h-24 w-32 shrink-0 rounded-lg md:h-28 md:w-40",
                  bone
                )}
              />
              <Skeleton
                className={cn(
                  "h-24 w-32 shrink-0 rounded-lg md:h-28 md:w-40",
                  bone
                )}
              />
              <Skeleton
                className={cn(
                  "hidden h-28 w-40 shrink-0 rounded-lg md:block",
                  bone
                )}
              />
            </div>
          </div>
        </div>

        {/* Amenities in this Cabin */}
        <div className="space-y-4 rounded-md bg-white p-4 shadow-sm md:space-y-6 md:p-6">
          <Skeleton className={cn("h-7 w-56", bone)} />
          <div className="space-y-2">
            <Skeleton className={cn("h-4 w-full", bone)} />
            <Skeleton className={cn("h-4 w-full", bone)} />
            <Skeleton className={cn("h-4 w-5/6", bone)} />
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="flex items-center gap-2">
                <Skeleton className={cn("h-4 w-4 shrink-0", bone)} />
                <Skeleton className={cn("h-4 w-32", bone)} />
              </div>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="mt-4 rounded-md bg-white p-4 shadow-sm md:mt-6 md:p-6">
          <Skeleton className={cn("h-7 w-24", bone)} />
          <div className="mb-3 mt-4 flex flex-col items-center gap-2 md:mt-0">
            <Skeleton className={cn("h-8 w-16", bone)} />
            <Skeleton className={cn("h-5 w-36", bone)} />
            <Skeleton className={cn("my-3 h-px w-full md:my-4", bone)} />
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {Array.from({ length: 4 }).map((_, index) => (
              <ReviewCardSkeleton key={index} />
            ))}
          </div>
        </div>

        {/* Map */}
        <div className={cn("space-y-4", styles["cabin-scroll"], "!mb-8")}>
          <Skeleton className={cn("h-7 w-52 md:w-64", bone)} />
          <Skeleton
            className={cn(
              "aspect-[4/3] w-full rounded-lg md:aspect-[21/9]",
              bone
            )}
          />
        </div>
      </div>

      <div className="hidden lg:col-span-1 lg:block 2xl:col-span-3">
        <Skeleton
          className={cn("sticky top-28 h-100 w-full rounded-lg", bone)}
        />
      </div>
    </div>
  </>
);

export default CabinDetailsSkeleton;
