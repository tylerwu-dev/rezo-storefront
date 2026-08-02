import { CartDrawer } from "@/components/commerce/CartDrawer";
import { NewsletterForm } from "@/components/commerce/NewsletterForm";
import { SearchOverlay } from "@/components/commerce/SearchOverlay";
import { Footer } from "@/components/navigation/Footer";
import { Header } from "@/components/navigation/Header";
import { MobileNav } from "@/components/navigation/MobileNav";
import type { ReactNode } from "react";

type SiteShellProps = {
  children: ReactNode;
  headerSurface?: "solid" | "overlay";
  showNewsletter?: boolean;
  /** When true, header is rendered by the page (e.g. overlay hero) */
  hideHeader?: boolean;
};

export function SiteShell({
  children,
  headerSurface = "solid",
  showNewsletter = true,
  hideHeader = false,
}: SiteShellProps) {
  return (
    <>
      {!hideHeader ? <Header surface={headerSurface} /> : null}
      <main id="main">{children}</main>
      {showNewsletter ? <NewsletterForm /> : null}
      <Footer />
      <MobileNav />
      <CartDrawer />
      <SearchOverlay />
    </>
  );
}
