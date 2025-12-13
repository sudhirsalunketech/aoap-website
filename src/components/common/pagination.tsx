"use client";

import Image from "next/image";
import clsx from "clsx";

interface PaginationProps {
  page: number;
  setPage: (page: number) => void;
  total: number;
  perPage: number;
}

export default function Pagination({
  page,
  setPage,
  total,
  perPage,
}: PaginationProps) {
  const totalPages = Math.ceil(total / perPage);
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  if (totalPages <= 1) return null;

  const isFirstDisabled = page === 1;
  const isLastDisabled = page === totalPages;

  const disabledClasses = "opacity-30 pointer-events-none cursor-not-allowed";
  const enabledClasses = "opacity-100";

  return (
    <div className="flex items-center justify-center gap-4 mt-10 text-sm">
      {/* FIRST */}
      <button
        onClick={() => setPage(1)}
        disabled={isFirstDisabled}
        className={clsx(isFirstDisabled ? disabledClasses : enabledClasses)}
      >
        <Image
          src="/icons/skip-back.svg"
          alt="First"
          width={7}
          height={7}
          className="w-[7px] h-[7px]"
        />
      </button>

      {/* PREVIOUS */}
      <button
        onClick={() => setPage(Math.max(1, page - 1))}
        disabled={isFirstDisabled}
        className={clsx(isFirstDisabled ? disabledClasses : enabledClasses)}
      >
        <Image
          src="/icons/page-backword.svg"
          alt="Previous"
          width={7}
          height={7}
          className="w-[7px] h-[7px]"
        />
      </button>

      {/* PAGE NUMBERS */}
      <div className="flex items-center gap-2">
        {pages.map((p) => {
          const isActive = page === p;

          return (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={clsx(
                "w-8 h-8 rounded-full flex items-center justify-center transition-all",
                isActive ? "bg-[#7A5C46] font-semibold" : "hover:bg-gray-100"
              )}
            >
              <span
                className={clsx(
                  "transition-colors",
                  isActive ? "text-white" : "text-gray-700"
                )}
              >
                {p}
              </span>
            </button>
          );
        })}
      </div>

      {/* NEXT */}
      <button
        onClick={() => setPage(Math.min(totalPages, page + 1))}
        disabled={isLastDisabled}
        className={clsx(isLastDisabled ? disabledClasses : enabledClasses)}
      >
        <Image
          src="/icons/page-forword.svg"
          alt="Next"
          width={7}
          height={7}
          className="w-[7px] h-[7px]"
        />
      </button>

      {/* LAST */}
      <button
        onClick={() => setPage(totalPages)}
        disabled={isLastDisabled}
        className={clsx(isLastDisabled ? disabledClasses : enabledClasses)}
      >
        <Image
          src="/icons/skip-next.svg"
          alt="Last"
          width={14}
          height={14}
          className=""
        />
      </button>
    </div>
  );
}
