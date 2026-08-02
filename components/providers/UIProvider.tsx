"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartLine } from "@/types/commerce";
import { getCatalogProduct } from "@/data/catalog";
import { specimenProducts } from "@/data/mock-specimens";

type UIContextValue = {
  cartOpen: boolean;
  searchOpen: boolean;
  mobileNavOpen: boolean;
  cartLines: CartLine[];
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openMobileNav: () => void;
  closeMobileNav: () => void;
  addCatalogToCart: (handle: string, quantity?: number) => void;
  updateLineQuantity: (id: string, quantity: number) => void;
  removeLine: (id: string) => void;
  loadFilledSpecimenCart: () => void;
  clearCart: () => void;
};

const UIContext = createContext<UIContextValue | null>(null);

function makeCatalogLine(handle: string, quantity: number): CartLine | null {
  const product = getCatalogProduct(handle);
  if (!product) return null;
  return {
    id: `line_${product.id}`,
    productHandle: product.handle,
    title: product.title,
    meta: product.productType,
    priceLabel: "Price TBD",
    quantity,
    image: product.images[0],
    source: "catalog",
  };
}

export function UIProvider({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [cartLines, setCartLines] = useState<CartLine[]>([]);

  const closeAllOverlays = useCallback(() => {
    setCartOpen(false);
    setSearchOpen(false);
    setMobileNavOpen(false);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeAllOverlays();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [closeAllOverlays]);

  useEffect(() => {
    document.body.style.overflow = cartOpen || searchOpen || mobileNavOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [cartOpen, searchOpen, mobileNavOpen]);

  const value = useMemo<UIContextValue>(
    () => ({
      cartOpen,
      searchOpen,
      mobileNavOpen,
      cartLines,
      openCart: () => {
        setSearchOpen(false);
        setMobileNavOpen(false);
        setCartOpen(true);
      },
      closeCart: () => setCartOpen(false),
      openSearch: () => {
        setCartOpen(false);
        setMobileNavOpen(false);
        setSearchOpen(true);
      },
      closeSearch: () => setSearchOpen(false),
      openMobileNav: () => {
        setCartOpen(false);
        setSearchOpen(false);
        setMobileNavOpen(true);
      },
      closeMobileNav: () => setMobileNavOpen(false),
      addCatalogToCart: (handle, quantity = 1) => {
        const line = makeCatalogLine(handle, quantity);
        if (!line) return;
        setCartLines((current) => {
          const existing = current.find((item) => item.productHandle === handle && item.source === "catalog");
          if (existing) {
            return current.map((item) =>
              item.id === existing.id
                ? { ...item, quantity: item.quantity + quantity }
                : item,
            );
          }
          return [...current, line];
        });
        setCartOpen(true);
      },
      updateLineQuantity: (id, quantity) => {
        setCartLines((current) =>
          current
            .map((line) => (line.id === id ? { ...line, quantity } : line))
            .filter((line) => line.quantity > 0),
        );
      },
      removeLine: (id) => {
        setCartLines((current) => current.filter((line) => line.id !== id));
      },
      loadFilledSpecimenCart: () => {
        const specimens = specimenProducts.slice(0, 2).map((product, index) => ({
          id: `specimen_line_${index}`,
          productHandle: product.handle,
          title: product.title,
          meta: `${product.category} · Specimen`,
          priceLabel: product.priceLabel,
          quantity: 1,
          image: product.image,
          source: "specimen" as const,
        }));
        setCartLines(specimens);
      },
      clearCart: () => setCartLines([]),
    }),
    [cartOpen, searchOpen, mobileNavOpen, cartLines],
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error("useUI must be used within UIProvider");
  }
  return context;
}
