import { cn } from "@/lib/cn";
import type { InputHTMLAttributes } from "react";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export function Input({ label, className, id, ...props }: InputProps) {
  return (
    <label className="flex w-full flex-col gap-2">
      {label ? (
        <span className="font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
          {label}
        </span>
      ) : null}
      <input
        id={id}
        className={cn(
          "w-full border border-[var(--color-divider)] bg-[var(--color-background-secondary)] px-[18px] py-3 font-[family-name:var(--font-body)] text-[14px] text-[var(--color-text-primary)] placeholder:text-[var(--color-text-disabled)]",
          className,
        )}
        {...props}
      />
    </label>
  );
}
