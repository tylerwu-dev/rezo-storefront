"use client";

import { IconMinus, IconPlus } from "@/components/ui/Icons";
import { cn } from "@/lib/cn";

type QuantitySelectorProps = {
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  className?: string;
};

export function QuantitySelector({
  value,
  onChange,
  min = 1,
  max = 10,
  className,
}: QuantitySelectorProps) {
  const decreaseDisabled = value <= min;
  const increaseDisabled = value >= max;

  return (
    <div
      className={cn(
        "inline-flex h-10 items-center border border-[color-mix(in_srgb,var(--color-text-primary)_20%,transparent)] bg-white",
        className,
      )}
    >
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={decreaseDisabled}
        onClick={() => onChange(Math.max(min, value - 1))}
        className="flex size-10 items-center justify-center disabled:opacity-25"
      >
        <IconMinus />
      </button>
      <span className="flex h-10 w-10 items-center justify-center border-x border-[color-mix(in_srgb,var(--color-text-primary)_20%,transparent)] font-[family-name:var(--font-body)] text-[14px] font-medium">
        {value}
      </span>
      <button
        type="button"
        aria-label="Increase quantity"
        disabled={increaseDisabled}
        onClick={() => onChange(Math.min(max, value + 1))}
        className="flex size-10 items-center justify-center disabled:opacity-25"
      >
        <IconPlus />
      </button>
    </div>
  );
}
