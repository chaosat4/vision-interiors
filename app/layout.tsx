import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const bodyFont = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://visioninteriors.org.in",
  ),
  title: {
    default: "Vision Interiors | Architecture and Interior Design Company in Noida",
    template: "%s",
  },
  description:
    "Vision Interiors is a Noida architecture and interior design company with 17+ years of experience in residential, hotel and banquet, and commercial projects.",
  openGraph: {
    siteName: "Vision Interiors",
    type: "website",
    locale: "en_IN",
  },
  icons: {
    icon: [{ url: "/visison-favicon.png", type: "image/png" }],
    shortcut: "/visison-favicon.png",
    apple: "/visison-favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${displayFont.variable} ${bodyFont.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
