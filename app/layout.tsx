import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Laguna Lockout | 24/7 Emergency Locksmith Services in Laguna Beach",
  description:
    "Fast, reliable locksmith services in Laguna Beach, CA. Car lockouts, home lockouts, emergency services. Available 24/7. New Year Special: 20% off all services!",
  keywords:
    "locksmith, Laguna Beach, car lockout, home lockout, emergency locksmith, 24/7 locksmith, key replacement, lock repair",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
