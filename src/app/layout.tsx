import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const soehne = localFont({
  src: [
    {
      path: "../../public/assets/Fonts/Test web fonts (WOFF2)/test-soehne-extraleicht.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../public/assets/Fonts/Test web fonts (WOFF2)/test-soehne-leicht.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/assets/Fonts/Test web fonts (WOFF2)/test-soehne-buch.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/assets/Fonts/Test web fonts (WOFF2)/test-soehne-kraftig.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/assets/Fonts/Test web fonts (WOFF2)/test-soehne-halbfett.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/assets/Fonts/Test web fonts (WOFF2)/test-soehne-dreiviertelfett.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/assets/Fonts/Test web fonts (WOFF2)/test-soehne-fett.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/assets/Fonts/Test web fonts (WOFF2)/test-soehne-extrafett.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-soehne",
});

export const metadata: Metadata = {
  title: "Vertical Carousel Showcase",
  description: "A premium interactive vertical carousel built with Next.js and Söhne typography.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={soehne.variable} suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}
