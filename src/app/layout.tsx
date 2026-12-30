import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";
import Navlinks from "@/components/shared/Navlinks";
import Footer from "@/components/shared/Footer";
import { ToastContainer } from "react-toastify";
import { Toaster } from "react-hot-toast";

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
  description: "Check daily market prices of rice, pulses, oil, vegetables, fish, meat, eggs, and spices.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
       <Navbar></Navbar>
       <Navlinks></Navlinks> 
        {children}
        <Footer></Footer>
        <ToastContainer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
