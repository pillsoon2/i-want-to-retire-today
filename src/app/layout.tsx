import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "FIRE Calculator: Can I Retire Early? | I Want To Retire Today",
  description:
    "Estimate your FIRE date with a simple early retirement calculator. Enter 5 numbers to see when you can retire and how much faster extra savings could get you there.",
  openGraph: {
    title: "FIRE Calculator: Can I Retire Early? | I Want To Retire Today",
    description:
      "Estimate your FIRE date with a simple early retirement calculator. Enter 5 numbers to see when you can retire and how much faster extra savings could get you there.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
