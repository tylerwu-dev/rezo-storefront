"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { TextLink } from "@/components/ui/TextLink";
import { IconButton } from "@/components/ui/IconButton";
import { IconClose } from "@/components/ui/Icons";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { useUI } from "@/components/providers/UIProvider";

export function CartDrawer() {
  const {
    cartOpen,
    closeCart,
    cartLines,
    updateLineQuantity,
    removeLine,
    clearCart,
    loadFilledSpecimenCart,
  } = useUI();

  if (!cartOpen) return null;

  const isEmpty = cartLines.length === 0;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label="Close cart"
        className="absolute inset-0 bg-[var(--color-scrim)]"
        onClick={closeCart}
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Your cart"
        className="absolute inset-y-0 right-0 flex w-full max-w-[480px] flex-col bg-[var(--color-background-secondary)] shadow-2xl"
      >
        <div className="flex h-16 items-center justify-between border-b border-[var(--color-divider)] px-6 md:h-20 md:px-8">
          <h2 className="font-[family-name:var(--font-label)] text-[12px] uppercase tracking-[0.18em] text-[var(--color-text-primary)]">
            Your Cart {isEmpty ? "" : `(${cartLines.reduce((n, l) => n + l.quantity, 0)})`}
          </h2>
          <IconButton label="Close cart" onClick={closeCart}>
            <IconClose />
          </IconButton>
        </div>

        {isEmpty ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.22em] text-[var(--color-text-muted)]">
              Empty bag
            </p>
            <h3 className="mt-4 font-[family-name:var(--font-display)] text-[28px] text-[var(--color-text-primary)]">
              Your cart is waiting.
            </h3>
            <p className="mt-4 max-w-[300px] font-[family-name:var(--font-body)] text-[14px] leading-[1.6] text-[var(--color-text-secondary)]">
              Add the REZO Paddle when you’re ready, or browse the weekend collection.
            </p>
            <Button href="/products/rezo-paddle" className="mt-8" onClick={closeCart}>
              Shop the Paddle
            </Button>
            <TextLink className="mt-4" onClick={closeCart} href="/">
              Continue browsing
            </TextLink>
            <button
              type="button"
              className="mt-10 font-[family-name:var(--font-body)] text-[11px] text-[var(--color-text-disabled)] underline"
              onClick={loadFilledSpecimenCart}
            >
              Preview filled cart (specimen UI)
            </button>
          </div>
        ) : (
          <div className="flex flex-1 flex-col overflow-y-auto px-6 py-6 md:px-8">
            <ul className="space-y-8">
              {cartLines.map((line) => (
                <li key={line.id} className="flex gap-5">
                  <div className="relative h-[128px] w-24 shrink-0 overflow-hidden bg-[var(--color-surface)] md:h-[149px] md:w-[112px]">
                    <Image src={line.image.src} alt={line.image.alt} fill className="object-cover" sizes="112px" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-[family-name:var(--font-body)] text-[15px] font-medium text-[var(--color-text-primary)]">
                      {line.title}
                    </h3>
                    <p className="mt-1 font-[family-name:var(--font-body)] text-[13px] text-[var(--color-text-muted)]">
                      {line.meta}
                    </p>
                    <p className="mt-2 font-[family-name:var(--font-body)] text-[15px] font-medium">
                      {line.priceLabel}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-4">
                      <QuantitySelector
                        value={line.quantity}
                        onChange={(quantity) => updateLineQuantity(line.id, quantity)}
                      />
                      <button
                        type="button"
                        className="font-[family-name:var(--font-label)] text-[10px] uppercase tracking-[0.18em] text-[var(--color-text-secondary)]"
                        onClick={() => removeLine(line.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-auto border-t border-[var(--color-divider)] pt-6">
              <div className="flex items-center justify-between font-[family-name:var(--font-label)] text-[11px] uppercase tracking-[0.14em]">
                <span>Estimated shipping</span>
                <span className="normal-case tracking-normal text-[var(--color-text-muted)]">
                  [UNCONFIRMED]
                </span>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <span className="font-[family-name:var(--font-label)] text-[12px] uppercase tracking-[0.14em]">
                  Subtotal
                </span>
                <span className="font-[family-name:var(--font-body)] text-[16px] font-medium">
                  TBD
                </span>
              </div>
              <p className="mt-2 font-[family-name:var(--font-body)] text-[12px] text-[var(--color-text-muted)]">
                Taxes and shipping calculated at checkout. [UNCONFIRMED]
              </p>
              <Button fullWidth className="mt-5" disabled>
                Checkout unavailable
              </Button>
              <div className="mt-4 flex items-center justify-between">
                <TextLink href="/products/rezo-paddle" onClick={closeCart}>
                  Continue shopping
                </TextLink>
                <button
                  type="button"
                  className="font-[family-name:var(--font-body)] text-[12px] text-[var(--color-text-muted)] underline"
                  onClick={clearCart}
                >
                  Clear
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
