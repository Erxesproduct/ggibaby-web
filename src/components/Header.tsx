"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import { useStore } from "@/lib/store-context";
import { getShopMeta } from "@/lib/catalog";

const NAV_LINKS = [
  { href: "/shop", label: "Бүх бараа" },
  { href: "/shop?collection=cups-bottles", label: "Аяга & Угж" },
  { href: "/shop?collection=feeding-bento", label: "Хооллолт" },
  { href: "/shop?collection=teethers-pacifiers", label: "Хаздаг & Соска" },
  { href: "/delivery", label: "Хүргэлт" },
  { href: "/orders", label: "Захиалга" },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const shop = getShopMeta();
  const { cartCount, wishlist, setCartDrawerOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    setMobileOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-[#F27D63]/15 bg-[#FFFBF5]/95 backdrop-blur-xl">
      {/* Sunny Pastel Top Strip */}
      <div className="bg-gradient-to-r from-[#FFE7DB] via-[#FFF4CC] to-[#E3F7EF] px-4 py-1.5 text-center text-[11px] font-bold text-[#3A2B26]">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[#F27D63]" />
          <span>100,000₮-с дээш УБ-д ҮНЭГҮЙ хүргэлт · Бүх бараа -5% онлайн хямдралтай · {shop.phone}</span>
          <Sparkles className="h-3.5 w-3.5 text-[#38B593]" />
        </span>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Peekaboo Bunny Brand */}
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#F59AB3]/40 bg-[#FFF0E4] p-1 shadow-sm transition group-hover:rotate-6">
            <img
              src={shop.logo}
              alt={shop.name}
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <span className="font-display text-xl font-bold text-[#3A2B26]">
              GGI <span className="text-[#F27D63]">baby</span>
            </span>
            <span className="block text-[10px] font-bold tracking-wide text-[#38B593]">
              Munchkin · Nuby Mongolia
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1.5 lg:flex">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-[#FFF0E4] text-[#F27D63]"
                    : "text-[#7A6760] hover:bg-[#FFF0E4]/70 hover:text-[#3A2B26]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSearchOpen((s) => !s)}
            aria-label="Хайх"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F27D63]/20 bg-white text-[#3A2B26] transition hover:border-[#F27D63] hover:text-[#F27D63]"
          >
            <Search className="h-4 w-4" />
          </button>

          <Link
            href="/wishlist"
            aria-label="Хүслийн жагсаалт"
            className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#F27D63]/20 bg-white text-[#3A2B26] transition hover:border-[#F59AB3] hover:text-[#F27D63]"
          >
            <Heart className="h-4 w-4" />
            {wishlist.length > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F59AB3] px-1 text-[10px] font-bold text-white">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCartDrawerOpen(true)}
            aria-label="Сагс"
            className="inline-flex h-9 items-center gap-2 rounded-full bg-[#F27D63] px-4 text-xs font-extrabold text-white shadow-[0_8px_20px_-6px_rgba(242,125,99,0.7)] transition hover:bg-[#D96248]"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Сагс</span>
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white/25 px-1.5 text-[11px] font-extrabold">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((m) => !m)}
            aria-label="Цэс"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F27D63]/20 bg-white text-[#3A2B26] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Search Drawer */}
      {searchOpen && (
        <div className="border-t border-[#F27D63]/15 bg-[#FFF0E4]/70 px-4 py-3">
          <form onSubmit={handleSearchSubmit} className="mx-auto flex max-w-2xl gap-2">
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Коала аяга, бэнто сав, авокадо хаздаг, соска, банн..."
              className="flex-1 rounded-full border border-[#F27D63]/30 bg-white px-4 py-2 text-xs text-[#3A2B26] placeholder:text-[#7A6760] focus:border-[#F27D63] focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-[#F27D63] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#D96248]"
            >
              Хайх
            </button>
          </form>
        </div>
      )}

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-[#F27D63]/15 bg-[#FFFBF5] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-2xl px-3.5 py-2.5 text-sm font-bold text-[#3A2B26] hover:bg-[#FFF0E4]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
