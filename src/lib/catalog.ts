import rawCatalog from "@/data/catalog.json";
import type { CatalogData, CategoryNode, CollectionKey, Product, ShopMeta } from "@/lib/types";

const catalog = rawCatalog as unknown as CatalogData;

export interface CollectionMeta {
  key: CollectionKey;
  titleMn: string;
  subtitleMn: string;
  pastelBg: string;
  accentText: string;
}

export const COLLECTIONS: CollectionMeta[] = [
  {
    key: "cups-bottles",
    titleMn: "Асгардаггүй аяга & Угж",
    subtitleMn: "Munchkin 360° коала аяга, соруултай аяга, спорт аяга",
    pastelBg: "bg-[#EAF6FF]",
    accentText: "text-[#2B7DB8]",
  },
  {
    key: "feeding-bento",
    titleMn: "Бэнто сав & Хооллолт",
    subtitleMn: "Хоолны бэнто сав, халуун мэдэрдэг халбага, жимсний соска",
    pastelBg: "bg-[#FFF5DC]",
    accentText: "text-[#C57D12]",
  },
  {
    key: "teethers-pacifiers",
    titleMn: "Хаздаг тоглоом & Соска",
    subtitleMn: "Авокадо, гадил, модон түлхүүрэн хаздаг тоглоом ба гэрэлтдэг соска",
    pastelBg: "bg-[#E9F8F2]",
    accentText: "text-[#248F6E]",
  },
  {
    key: "bath-play",
    titleMn: "Усанд орох & Тоглоом",
    subtitleMn: "Хүүхдийн банн, дотроо тоглоомтой хөвдөг усны тоглоомууд",
    pastelBg: "bg-[#FFF0F5]",
    accentText: "text-[#D95B82]",
  },
  {
    key: "care-mom",
    titleMn: "Нярай & Ээжийн асаргаа",
    subtitleMn: "Хөхний саалтуур, угж хатаагч, нус сорогч, хэл цэвэрлэгч",
    pastelBg: "bg-[#FFF1E6]",
    accentText: "text-[#E0684B]",
  },
];

export const AGE_STAGES = [
  "0+ сар",
  "3+ сар",
  "6+ сар",
  "9+ сар",
  "12+ сар",
  "18+ сар",
  "36+ сар",
];

export function getCatalog(): CatalogData {
  return catalog;
}

export function getShopMeta(): ShopMeta {
  return catalog.shop;
}

export function getCategories(): CategoryNode[] {
  return catalog.categories;
}

export function getAllProducts(): Product[] {
  return catalog.products;
}

export function getProductById(id: number): Product | undefined {
  return catalog.products.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): Product | undefined {
  return catalog.products.find((p) => p.slug === slug);
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice !== null && product.salePrice < product.price
    ? product.salePrice
    : product.price;
}

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function getFeaturedProducts(limit = 8): Product[] {
  const featured = catalog.products.filter((p) => p.isFeatured);
  const rest = catalog.products.filter((p) => !p.isFeatured);
  return [...featured, ...rest].slice(0, limit);
}

export function getProductsByCollection(key: CollectionKey): Product[] {
  return catalog.products.filter((p) => p.collectionKey === key);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return catalog.products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.collectionKey === product.collectionKey || p.ageStage === product.ageStage)
    )
    .slice(0, limit);
}

export function getBrandList(): Array<{ name: string; count: number }> {
  const counts = new Map<string, number>();
  for (const p of catalog.products) {
    counts.set(p.brand, (counts.get(p.brand) || 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}
