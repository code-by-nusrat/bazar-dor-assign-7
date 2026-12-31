
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/shared/Navbar";
import Navlinks from "@/components/shared/Navlinks";
import Footer from "@/components/shared/Footer";


import ThemeProvider from "@/components/provideres/ThemeProvider";
import AppToasters from "@/components/provideres/AppToasters";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BazarDor | Daily Market Prices",
  description:
    "Check daily market prices of rice, pulses, oil, vegetables, fish, meat, eggs, and spices.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Navbar />
          <Navlinks />

          {children}

          <Footer />

          <AppToasters />
        </ThemeProvider>
      </body>
    </html>
  );
}
