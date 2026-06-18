import type { Metadata, Viewport } from "next";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";

export const viewport: Viewport = {
  themeColor: "#070b16",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Able Bail Bonds · Day or Night in Orange, NJ · (973) 672-0404",
  description:
    "When someone you love is locked up, Able Bail Bonds in the City of Orange, New Jersey answers the phone day or night and walks you through exactly what to do next. Serving Essex County. Call (973) 672-0404.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=zodiak@300,400,500,700,800&f[]=switzer@400,500,600,700&display=swap"
        />
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
