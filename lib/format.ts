import type { Money } from "@/types/commerce";

export function formatMoney(money: Money): string {
  if (money.status !== "confirmed") {
    return "Price TBD";
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: money.currencyCode,
    maximumFractionDigits: 0,
  }).format(money.amount);
}

export function unconfirmedLabel(value: string | null | undefined, fallback = "To be confirmed") {
  return value?.trim() ? value : fallback;
}
