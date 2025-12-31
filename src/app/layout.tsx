"use client";
import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "../providers/providers";
import { Navbar } from "../components/layout/navbar";
import { Footer } from "../components/layout/footer";
import TopNewsBar from "../components/home/top-news-bar";
import Breadcrumb from "../components/layout/breadcrumb";
import { useBreadcrumbs } from "../components/hooks/use-breadcurmbs";
import { Suspense } from "react";
import ChatbotFab from "../components/shared/chatbot";

const inter = Inter({ subsets: ["latin"] });
const poppins = Poppins({
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

function LayoutContent({ children }: { children: React.ReactNode }) {
  useBreadcrumbs();

  return (
    <>
      <TopNewsBar text="Minimum order: AED 70 | Free delivery on orders above AED 140 🚚" />
      <Navbar />
      <Breadcrumb />
      <main className="min-h-[calc(100vh-4rem)]">{children}</main>
      <ChatbotFab />
      <Footer />
    </>
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={poppins.className}>
        <Providers>
          <Suspense fallback={null}>
            <LayoutContent>{children}</LayoutContent>
          </Suspense>
        </Providers>
      </body>
    </html>
  );
}
