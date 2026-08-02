"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { LogoTreatmentSelector } from "@/components/product/LogoTreatmentSelector";
import { useUI } from "@/components/providers/UIProvider";
import type { LogoTreatmentOption } from "@/types/commerce";

type AddToBagProps = {
  handle: string;
  logoTreatments: LogoTreatmentOption[];
  showLogoTreatmentSelector: boolean;
  availabilityLabel: string;
  shippingNote: string | null;
};

export function AddToBag({
  handle,
  logoTreatments,
  showLogoTreatmentSelector,
  availabilityLabel,
  shippingNote,
}: AddToBagProps) {
  const [quantity, setQuantity] = useState(1);
  const { addCatalogToCart } = useUI();

  return (
    <div className="space-y-5">
      <p className="font-[family-name:var(--font-body)] text-[13px] text-[var(--color-text-muted)]">
        {availabilityLabel}
      </p>

      <LogoTreatmentSelector options={logoTreatments} visible={showLogoTreatmentSelector} />

      <div>
        <p className="mb-2 font-[family-name:var(--font-body)] text-[9px] font-medium uppercase tracking-[0.18em]">
          Quantity
        </p>
        <QuantitySelector value={quantity} onChange={setQuantity} />
      </div>

      <Button fullWidth className="h-12" onClick={() => addCatalogToCart(handle, quantity)}>
        Add to Bag
      </Button>

      <p className="font-[family-name:var(--font-body)] text-[13px] leading-[1.5] text-[var(--color-text-muted)]">
        {shippingNote ?? "[UNCONFIRMED] Shipping details pending client confirmation."}
      </p>
    </div>
  );
}
