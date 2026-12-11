import React from "react";
import Link from "next/link";
import { Facebook, Heart, Instagram, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { getShopMeta } from "@/lib/catalog";

export function Footer() {
  const shop = getShopMeta();

  return (
    <footer className="relative mt-8 border-t border-[#F27D63]/20 bg-[#FFF0E4] text-[#3A2B26]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-4">
          {/* Bunny Mascot Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#F59AB3]/40 bg-white p-1.5 shadow-sm">
                <img src={shop.logo} alt={shop.name} className="h-full w-full object-contain" />
              </div>
              <div>
                <p className="font-display text-2xl font-bold text-[#3A2B26]">
                  GGI <span className="text-[#F27D63]">baby</span>
                </p>
                <p className="text-xs font-bold text-[#38B593]">{shop.taglineMn}</p>
              </div>
            </div>
            <p className="mt-4 max-w-lg text-xs leading-relaxed text-[#7A6760]">
              {shop.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={shop.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#3A2B26] shadow-sm transition hover:bg-[#F27D63] hover:text-white"
              >
                <Instagram className="h-3.5 w-3.5 text-[#F27D63]" />
                <span>@munchkinmongolia</span>
              </a>
              <a
                href={shop.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#3A2B26] shadow-sm transition hover:bg-[#38B593] hover:text-white"
              >
                <Facebook className="h-3.5 w-3.5 text-[#38B593]" />
                <span>MunchkinMongolia</span>
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#F27D63]">Ангилал</h3>
            <ul className="mt-3.5 space-y-2 text-xs font-semibold text-[#7A6760]">
              <li>
                <Link href="/shop?collection=cups-bottles" className="hover:text-[#F27D63]">
                  Асгардаггүй аяга &amp; Угж
                </Link>
              </li>
              <li>
                <Link href="/shop?collection=feeding-bento" className="hover:text-[#F27D63]">
                  Бэнто сав &amp; Хооллолт
                </Link>
              </li>
              <li>
                <Link href="/shop?collection=teethers-pacifiers" className="hover:text-[#F27D63]">
                  Хаздаг тоглоом &amp; Соска
                </Link>
              </li>
              <li>
                <Link href="/shop?collection=bath-play" className="hover:text-[#F27D63]">
                  Усанд орох &amp; Тоглоом
                </Link>
              </li>
              <li>
                <Link href="/shop?collection=care-mom" className="hover:text-[#F27D63]">
                  Нярай &amp; Ээжийн асаргаа
                </Link>
              </li>
              <li>
                <Link href="/delivery" className="hover:text-[#F27D63]">
                  Хүргэлт &amp; Буцаалтын журам
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#38B593]">Нэрийн дэлгүүр</h3>
            <ul className="mt-3.5 space-y-2.5 text-xs font-semibold text-[#7A6760]">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F27D63]" />
                <span>{shop.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#38B593]" />
                <div>
                  <a href={`tel:${shop.phone}`} className="block font-extrabold text-[#3A2B26]">
                    {shop.phone} (Munchkin, Nuby, Brushbaby)
                  </a>
                  <a href={`tel:${shop.babybioPhone}`} className="block text-[11px]">
                    {shop.babybioPhone} (Babybio)
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#F59AB3]" />
                <a href={`mailto:${shop.email}`}>{shop.email}</a>
              </li>
              <li className="flex items-start gap-2 pt-1 text-[11px]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#38B593]" />
                <span>QPay · {shop.bankTransfer.bankName} ({shop.bankTransfer.accountNumber}) · eBarimt</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-[#F27D63]/15 pt-5 text-[11px] font-semibold text-[#7A6760] sm:flex-row">
          <p className="inline-flex items-center gap-1">
            <span>© {new Date().getFullYear()} {shop.companyName} · GGI baby.</span>
            <Heart className="h-3 w-3 text-[#F27D63]" fill="currentColor" />
          </p>
          <p>BPA-Free Албан ёсны хүүхдийн дэлгүүр · erxes 3.0 e-Commerce</p>
        </div>
      </div>
    </footer>
  );
}
