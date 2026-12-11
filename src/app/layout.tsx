import type { Metadata } from "next";
import { Comfortaa, Nunito } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/lib/store-context";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { QuickViewModal } from "@/components/QuickViewModal";
import { ToastBanner } from "@/components/ToastBanner";
import { MobileBottomNav } from "@/components/MobileBottomNav";

// Both Comfortaa and Nunito include cyrillic-ext (U+0460-052F) for full Mongolian Ө ө Ү ү glyph support
const comfortaa = Comfortaa({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "GGI baby · Munchkin Mongolia — Хайртай үрсийн өхөөрдөм дэлгүүр",
    template: "%s · GGI baby",
  },
  description:
    "Төрсөн цагаас нь эхлэн хайртай үрсдээ хэрэглэх бүхэн энд бий — Munchkin, Nuby, Brushbaby, Babybio албан ёсны онлайн дэлгүүр.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn" className={`${comfortaa.variable} ${nunito.variable}`}>
      <body className="flex min-h-screen flex-col bg-[#FFFBF5] pb-16 text-[#3A2B26] md:pb-0">
        <StoreProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CartDrawer />
          <QuickViewModal />
          <ToastBanner />
          <MobileBottomNav />
        </StoreProvider>
      </body>
    </html>
  );
}
