"use client";

import { useLocale } from "next-intl";
import { Card } from "@/components/ui/card";
import { formatNumber } from "../utils";

export interface OverviewStat {
  key: string;
  label: string;
  value: number;
}

export function OverviewStatGrid({ items }: { items: OverviewStat[] }) {
  const locale = useLocale();

  return (
    <dl className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-6">
      {items.map((item) => (
        <Card key={item.key} className="min-w-0">
          <dt className="text-sm font-medium leading-5 text-[var(--iufip-text-secondary)]">
            {item.label}
          </dt>
          <dd className="mt-2 text-[28px] font-semibold leading-[36px] tabular-nums text-[var(--iufip-text)]">
            {formatNumber(item.value, locale)}
          </dd>
        </Card>
      ))}
    </dl>
  );
}
