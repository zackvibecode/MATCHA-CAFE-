import type { Metadata } from "next";
import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700", "800"],
});

const body = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "MORI MATCHA — Premium Japanese Matcha Cafe in Kuala Lumpur",
  description:
    "Slow down, sip matcha. Premium Japanese-inspired matcha drinks, desserts and coffee, handcrafted fresh every day in Kuala Lumpur.",
  keywords: [
    "matcha cafe",
    "matcha latte",
    "MORI MATCHA",
    "Japanese cafe Kuala Lumpur",
    "matcha dessert",
  ],
  openGraph: {
    title: "MORI MATCHA — Premium Matcha Cafe",
    description:
      "Premium Japanese-inspired matcha drinks, handcrafted fresh every day.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${montserrat.variable} ${body.variable}`}>
        {children}
      </body>
    </html>
  );
}
