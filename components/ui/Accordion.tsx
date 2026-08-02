"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

export type AccordionItem = {
  id: string;
  title: string;
  content: string;
  defaultOpen?: boolean;
};

type AccordionProps = {
  items: AccordionItem[];
  className?: string;
};

export function Accordion({ items, className }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(
    items.find((item) => item.defaultOpen)?.id ?? null,
  );

  return (
    <div className={cn("divide-y divide-[var(--color-divider)] border-y border-[var(--color-divider)]", className)}>
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
              onClick={() => setOpenId(open ? null : item.id)}
            >
              <span className="font-[family-name:var(--font-label)] text-[12px] uppercase tracking-[0.16em] text-[var(--color-text-primary)]">
                {item.title}
              </span>
              <span className="font-[family-name:var(--font-body)] text-[18px] text-[var(--color-text-muted)]" aria-hidden="true">
                {open ? "–" : "+"}
              </span>
            </button>
            {open ? (
              <p className="pb-5 font-[family-name:var(--font-body)] text-[14px] leading-[1.65] text-[var(--color-text-secondary)]">
                {item.content}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
