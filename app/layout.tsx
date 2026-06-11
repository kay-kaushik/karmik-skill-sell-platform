import type { Metadata } from "next";
import { Fraunces } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  axes: ["opsz", "SOFT", "WONK"],
});

export const metadata: Metadata = {
  title: "Karmik AI — Skills, built by hand. Sold to you.",
  description:
    "A small shop of Claude skills built by Kartik under the Karmik AI brand. Career-grade AI capabilities you can buy once and run forever.",
  metadataBase: new URL("https://karmik.ai"),
  openGraph: {
    title: "Karmik AI — Claude skills for your career",
    description:
      "Career-grade Claude skills built by hand. Buy once, run forever.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
