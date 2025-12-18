"use client";

import { BaseDialog } from "@/components/common/dialog/BaseDialog";
import Image from "next/image";

export default function FiltersDialog({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BaseDialog>
      <BaseDialog.Trigger>{children}</BaseDialog.Trigger>

      <BaseDialog.Content
        className="
        relative w-full max-w-[520px]
        max-h-[85vh]
        overflow-hidden
        rounded-2xl
        bg-white shadow-xl
        focus:outline-none
        pt-[28px]      /* TOP SVG SPACE */
        pb-[28px]      /* BOTTOM SVG SPACE */
      "
      >
        <BaseDialog.Header title="Filters" />

        <BaseDialog.Body>
          <div></div>
        </BaseDialog.Body>

        <BaseDialog.Footer>
          <div className="flex justify-between">
            <button className="text-sm text-gray-500">Clear all</button>
            <button className="rounded-full bg-black px-6 py-2 text-sm text-white">
              Apply
            </button>
          </div>
        </BaseDialog.Footer>
      </BaseDialog.Content>
    </BaseDialog>
  );
}
