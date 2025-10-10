import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import LocaleSwitcher from "@/components/ui/LocaleSwitcher";

export default async function Page() {
  const t = await getTranslations("HomePage");
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-2xl font-bold">{t("title")}</h1>
        {/* <Suspense fallback={<div>Loading language switcher…</div>}>
          <LocaleSwitcher />
        </Suspense> */}
      </main>
    </div>
  );
}
