import type { Metadata } from "next";
import { Montserrat, Rozha_One, EB_Garamond } from "next/font/google";
import { QueryProvider } from "@/components/providers/QueryProvider";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const rozhaOne = Rozha_One({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-rozha",
  display: "swap",
});

const ebGaramond = EB_Garamond({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-garamond",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Union Bakery | Handcrafted Signature Cakes",
    template: "%s | Union Bakery",
  },
  description:
    "Handcrafted delights for every occasion, made fresh daily by Union Bakery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${rozhaOne.variable} ${ebGaramond.variable}`}
    >
      <body className="min-h-dvh flex flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#3f4b1f] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:text-white"
        >
          Skip to main content
        </a>
        <QueryProvider>
          {children}
          <Toaster />
        </QueryProvider>
      </body>
    </html>
  );
}
