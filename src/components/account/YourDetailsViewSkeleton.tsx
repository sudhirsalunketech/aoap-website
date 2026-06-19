import type { ReactNode } from "react";

import { Skeleton } from "@/components/ui/skeleton";

import { cn } from "@/lib/utils";

type ProfileCardProps = {
  children: ReactNode;
  className?: string;
};

function ProfileCard({ children, className }: ProfileCardProps) {
  return (
    <div
      className={cn("rounded-2xl border border-border bg-white p-6", className)}
      aria-hidden="true"
    >
      {children}
    </div>
  );
}

function SectionBannerSkeleton() {
  return <Skeleton className="h-8 w-full rounded-lg" />;
}

function FieldSkeleton() {
  return (
    <div className="flex flex-col gap-2">
      <Skeleton className="h-4 w-24 rounded-md" />
      <Skeleton className="h-10 w-full rounded-lg" />
    </div>
  );
}

function CardHeaderSkeleton() {
  return (
    <div className="mb-6 flex items-center justify-between">
      <Skeleton className="h-5 w-40 rounded-md" />
      <Skeleton className="h-8 w-16 rounded-full" />
    </div>
  );
}

export default function YourDetailsViewSkeleton() {
  return (
    <div
      className="flex flex-col gap-6"
      aria-busy="true"
      aria-label="Loading profile"
    >
      <ProfileCard>
        <CardHeaderSkeleton />

        <div className="mb-6 flex flex-col items-center gap-3">
          <Skeleton className="size-32 rounded-full" />
        </div>

        <div className="flex flex-col gap-6">
          <SectionBannerSkeleton />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldSkeleton />
            <FieldSkeleton />
            <FieldSkeleton />
            <FieldSkeleton />
          </div>

          <SectionBannerSkeleton />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <FieldSkeleton />
            <FieldSkeleton />
            <FieldSkeleton />
            <FieldSkeleton />
            <FieldSkeleton />
            <FieldSkeleton />
          </div>
        </div>
      </ProfileCard>

      <ProfileCard>
        <CardHeaderSkeleton />
        <div className="flex flex-col gap-4">
          <SectionBannerSkeleton />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-28 rounded-md" />
            <Skeleton className="h-5 w-40 rounded-md" />
          </div>
        </div>
      </ProfileCard>

      <ProfileCard>
        <Skeleton className="mb-6 h-5 w-36 rounded-md" />
        <div className="flex flex-col gap-4">
          <SectionBannerSkeleton />
          <Skeleton className="h-9 w-32 rounded-full" />
        </div>
      </ProfileCard>
    </div>
  );
}
