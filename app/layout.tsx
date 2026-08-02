import type { Metadata } from "next";
import { DM_Sans, Gloock, Jost, Lora } from "next/font/google";
import { UIProvider } from "@/components/providers/UIProvider";
import "./globals.css";

const gloock = Gloock({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-gloock",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "REZO — Resort craft for every rally",
    template: "%s · REZO",
  },
  description:
    "REZO is a premium resort-lifestyle pickleball brand. Explore the REZO Paddle and the weekend ritual.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${gloock.variable} ${dmSans.variable} ${jost.variable} ${lora.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[family-name:var(--font-body)]">
        <UIProvider>{children}</UIProvider>
      </body>
    </html>
  );
}
