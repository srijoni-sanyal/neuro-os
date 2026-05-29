import type { Metadata } from "next";
import { Fraunces, DM_Sans, Inter } from "next/font/google";
import "./globals.css";
import CrisisBar from "@/components/CrisisBar";
import Nav from "@/components/Nav";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-fraunces",
  display: "swap",
});
const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dmsans",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NeuroOS — A little more breathing room",
  description:
    "NeuroOS is emotional infrastructure: a calm, supportive space to reconnect with yourself. A non-clinical wellness prototype.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dmSans.variable} ${inter.variable}`}>
      <body className="font-sans antialiased min-h-screen">
        <Nav />
        {children}
        <CrisisBar />
      </body>
    </html>
  );
}
