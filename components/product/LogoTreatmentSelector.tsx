import type { LogoTreatmentOption } from "@/types/commerce";

type LogoTreatmentSelectorProps = {
  options: LogoTreatmentOption[];
  /** Hidden until labels/HEX values are confirmed */
  visible?: boolean;
};

/**
 * API-ready logo treatment selector.
 * Remains hidden until client confirms option labels and HEX values.
 */
export function LogoTreatmentSelector({
  options,
  visible = false,
}: LogoTreatmentSelectorProps) {
  if (!visible || options.length === 0) {
    return null;
  }

  return (
    <fieldset className="space-y-3">
      <legend className="font-[family-name:var(--font-body)] text-[9px] font-medium uppercase tracking-[0.18em] text-[var(--color-text-primary)]">
        Logo treatment
      </legend>
      <div className="flex gap-3">
        {options.map((option) => (
          <label key={option.id} className="flex cursor-pointer flex-col items-center gap-1.5">
            <input type="radio" name="logo-treatment" value={option.id} className="sr-only" />
            <span
              className="size-[26px] rounded-full border border-[var(--color-divider)]"
              style={{ backgroundColor: option.swatchHex ?? "transparent" }}
              aria-hidden="true"
            />
            <span className="font-[family-name:var(--font-body)] text-[11px] text-[var(--color-text-muted)]">
              {option.label ?? "TBD"}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
