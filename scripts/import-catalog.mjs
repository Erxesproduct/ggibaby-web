import fs from "node:fs";
import path from "node:path";
import sanitizeHtml from "sanitize-html";

const SHOP_ID = 14407;
const DOMAIN = "ggibaby.zochil.shop";

const CYRILLIC_MAP = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "yo", ж: "j", з: "z",
  и: "i", й: "i", к: "k", л: "l", м: "m", н: "n", о: "o", ө: "o", п: "p",
  р: "r", с: "s", т: "t", у: "u", ү: "u", ф: "f", х: "kh", ц: "ts", ч: "ch",
  ш: "sh", щ: "sh", ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

function slugify(name, id) {
  const translit = String(name || "")
    .normalize("NFKC")
    .toLowerCase()
    .split("")
    .map((ch) => CYRILLIC_MAP[ch] ?? ch)
    .join("");
  const base = translit
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "baby-item"}-${id}`;
}

function cleanHtmlToText(html) {
  if (!html) return "";
  const withBreaks = String(html)
    .replace(/<\/(p|div|li|br|h[1-6])>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n");
  const stripped = sanitizeHtml(withBreaks, { allowedTags: [], allowedAttributes: {} });
  return stripped
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function parseImages(raw) {
  if (!raw) return [];
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((item) => (typeof item === "string" ? item : item?.url))
    .filter((u) => typeof u === "string" && u.startsWith("http"));
}

function parseOptions(raw) {
  if (!raw) return [];
  let parsed = raw;
  if (typeof raw === "string") {
    try {
      parsed = JSON.parse(raw);
    } catch {
      return [];
    }
  }
  if (!Array.isArray(parsed)) return [];
  return parsed
    .map((opt) => ({
      name: String(opt?.name || opt?.title || "").trim(),
      values: Array.isArray(opt?.values)
        ? opt.values.map((v) => String(v?.name || v || "").trim()).filter(Boolean)
        : [],
    }))
    .filter((o) => o.name && o.values.length > 0);
}

function flattenCategories(nodes) {
  const out = [];
  for (const node of nodes || []) {
    if (node.status && node.status !== "enabled") continue;
    out.push({
      id: Number(node.id),
      name: String(node.name || "").trim(),
      parentId: node.parent_id ? Number(node.parent_id) : null,
      level: Number(node.level ?? 0),
      children: flattenCategories(node.children || []),
    });
  }
  return out;
}

function buildCategoryIndex(roots) {
  const map = new Map();
  function walk(n) {
    map.set(n.id, n);
    for (const c of n.children || []) walk(c);
  }
  for (const r of roots) walk(r);
  return map;
}

function inferBrand(categoryIds, name) {
  const ids = new Set(categoryIds);
  const lower = String(name || "").toLowerCase();
  if (ids.has(119495) || lower.includes("munchkin")) return "Munchkin";
  if (ids.has(119494) || lower.includes("nuby")) return "Nuby";
  if (ids.has(119493) || lower.includes("brushbaby") || lower.includes("сойз")) return "Brushbaby";
  if (ids.has(340361) || lower.includes("babybio")) return "Babybio";
  return "GGI baby";
}

function inferAgeStage(categoryIds, name) {
  const ids = new Set(categoryIds);
  const lower = String(name || "").toLowerCase();
  if (ids.has(119504) || lower.includes("0+") || lower.includes("0-6")) return "0+ сар";
  if (ids.has(119503) || lower.includes("3+") || lower.includes("+3") || lower.includes("4+") || lower.includes("+4")) return "3+ сар";
  if (ids.has(119502) || lower.includes("6+") || lower.includes("+6")) return "6+ сар";
  if (ids.has(119501) || lower.includes("9+") || lower.includes("+9")) return "9+ сар";
  if (ids.has(119500) || lower.includes("12+") || lower.includes("+12")) return "12+ сар";
  if (ids.has(119499) || lower.includes("18+") || lower.includes("+18")) return "18+ сар";
  if (ids.has(119498) || lower.includes("24+")) return "24+ сар";
  if (ids.has(119497) || lower.includes("36+") || lower.includes("4+ нас")) return "36+ сар";
  return "Бүх нас";
}

function classifyCollection(categoryIds, name) {
  const ids = new Set(categoryIds);
  const lower = String(name || "").toLowerCase();

  if (
    ids.has(341909) ||
    lower.includes("усны тоглоом") ||
    lower.includes("банн") ||
    lower.includes("угаалгын")
  ) {
    return "bath-play";
  }
  if (
    ids.has(341913) ||
    lower.includes("хаздаг") ||
    (lower.includes("соска") && !lower.includes("жимсний") && !lower.includes("сээтгэн"))
  ) {
    return "teethers-pacifiers";
  }
  if (
    ids.has(341916) ||
    ids.has(341917) ||
    ids.has(341908) ||
    lower.includes("хөхний") ||
    lower.includes("нус сорогч") ||
    lower.includes("хэлний") ||
    lower.includes("хатаагч") ||
    lower.includes("угаагч")
  ) {
    return "care-mom";
  }
  if (
    ids.has(341912) ||
    ids.has(341910) ||
    ids.has(341919) ||
    ids.has(341918) ||
    lower.includes("аяга") && !lower.includes("тагтай аяга") ||
    lower.includes("угж") ||
    lower.includes("гуурс") ||
    lower.includes("хөхөлт")
  ) {
    return "cups-bottles";
  }
  return "feeding-bento";
}

function inferCuteNote(collectionKey, brand, ageStage) {
  if (collectionKey === "cups-bottles") {
    return `${brand} BPA-free асгардаггүй аяга · ${ageStage} бяцхан гарт эвтэйхэн бариултай`;
  }
  if (collectionKey === "feeding-bento") {
    return `${brand} хүнсний зориулалтын зөөлөн материал · Нэмэлт хоолны баярт мөч бүрд`;
  }
  if (collectionKey === "teethers-pacifiers") {
    return `${brand} аюулгүй силикон · Шүдлэлтийн үеийн буйлыг зөөлөн тайвшруулна`;
  }
  if (collectionKey === "bath-play") {
    return `${brand} усанд орох цагийг инээд хөөрөөр дүүргэх өхөөрдөм тоглоом & банн`;
  }
  return `${brand} нярай болон ээжийн өдөр тутмын асаргааны найдвартай сонголт`;
}

async function run() {
  console.log(`[import] Fetching GGI baby (${DOMAIN}, shop #${SHOP_ID})...`);
  const shopRes = await fetch(
    `https://api.zochil.io/v3/storefront/shops/by-domain/${DOMAIN}`,
    { signal: AbortSignal.timeout(20000) }
  ).then((r) => r.json());

  const shop = shopRes?.data?.shop;
  if (!shop) throw new Error("Failed to load ggibaby.zochil.shop metadata");

  const categories = flattenCategories(shopRes?.data?.categories || []);
  const catIndex = buildCategoryIndex(categories);

  let page = 1;
  const rawProducts = [];
  while (page <= 20) {
    const r = await fetch(
      `https://api.zochil.io/v3/storefront/products/by-shop/${SHOP_ID}?page=${page}&limit=100`,
      { signal: AbortSignal.timeout(20000) }
    ).then((x) => x.json());
    const list = r?.data || [];
    if (!Array.isArray(list) || list.length === 0) break;
    rawProducts.push(...list);
    if (list.length < 20) break;
    page++;
  }

  console.log(`[import] Fetched ${rawProducts.length} live baby products across ${page} pages.`);

  const products = rawProducts.map((p) => {
    const id = Number(p.id);
    const price = Math.round(Number(p.price || 0));
    const rawSale = p.sale_price ?? p.sale_discount_price ?? p.sale_campaign_price ?? null;
    const salePrice =
      rawSale !== null && Number(rawSale) > 0 && Number(rawSale) < price
        ? Math.round(Number(rawSale))
        : null;
    const discountPercent =
      salePrice !== null ? Math.round(((price - salePrice) / price) * 100) : null;

    const images = parseImages(p.images);
    const categoryIds =
      Array.isArray(p.category_ids) && p.category_ids.length > 0
        ? p.category_ids.map(Number).filter((x) => x > 0)
        : p.category_id
          ? [Number(p.category_id)]
          : [119495];

    const cleanName = String(p.name || "")
      .replace(/\(New Valmer B\.V\.B\.A \(Nuby\)\)/gi, "")
      .replace(/\s+/g, " ")
      .trim();

    const brand = inferBrand(categoryIds, cleanName);
    const ageStage = inferAgeStage(categoryIds, cleanName);
    const collectionKey = classifyCollection(categoryIds, cleanName);
    const cuteNote = inferCuteNote(collectionKey, brand, ageStage);

    const specificCat = categoryIds.find((cid) => cid > 300000) ?? categoryIds[0] ?? 119495;
    const catInfo = catIndex.get(specificCat);
    const rawShort = cleanHtmlToText(p.short_description || "");
    const rawDesc = cleanHtmlToText(p.description || "");

    return {
      id,
      slug: slugify(cleanName, id),
      name: cleanName,
      sku: String(p.sku || `GGI-${id}`).trim(),
      brand,
      ageStage,
      categoryId: specificCat,
      categoryIds,
      categoryName: catInfo?.name || brand,
      collectionKey,
      cuteNote,
      price,
      salePrice,
      discountPercent,
      currency: "MNT",
      images,
      shortDescription: rawShort || cuteNote,
      description: rawDesc || rawShort || cuteNote,
      options: parseOptions(p.options),
      isFeatured:
        Boolean(p.featured) ||
        [461692, 646402, 646400, 462404, 462416, 646396, 537265, 365973, 301931].includes(id),
      isOnSale: salePrice !== null,
      createdAt: p.created_at || new Date().toISOString(),
      updatedAt: p.updated_at || new Date().toISOString(),
    };
  });

  const bankInfo = Array.isArray(shop.qpay2_bank) && shop.qpay2_bank[0] ? shop.qpay2_bank[0] : null;

  const catalog = {
    importedAt: new Date().toISOString(),
    sourceDomain: DOMAIN,
    sourceShopId: SHOP_ID,
    shop: {
      name: "GGI baby",
      companyName: "Грийн гэйт интернэйшнл ХХК",
      taglineMn: "Төрсөн цагаас нь эхлэн хайртай үрсдээ хэрэглэх бүхэн энд бий.",
      description:
        "Munchkin, Nuby, Brushbaby, Babybio албан ёсны дистрибьютор — BPA-free аяга, хооллох хэрэгсэл, силикон хаздаг тоглоом, усны тоглоом ба нярайн асаргааны өхөөрдөм дэлгүүр.",
      logo: "/images/ggibaby-logo.png",
      remoteLogo: shop.logo || null,
      phone: "80086310",
      babybioPhone: "80086710",
      email: String(shop.email || "nomin@monos.mn").trim(),
      address: 'Яармаг, Food City 3 давхарт, "GGI Plus" нэрийн дэлгүүр',
      facebookUrl: shop.facebook_url || "https://www.facebook.com/MunchkinMongolia",
      instagramUrl: shop.instagram_url || "https://www.instagram.com/munchkinmongolia/",
      termsOfService: cleanHtmlToText(shop.terms_of_service || ""),
      freeDeliveryThresholdMnt: 100000,
      hasQpayReference: Boolean(shop.has_qpay),
      bankTransfer: {
        bankName: "Хаан Банк",
        bankCode: String(bankInfo?.account_bank_code || "050000"),
        accountNumber: String(bankInfo?.account_number || "5219265136"),
        accountName: String(bankInfo?.account_name || "Грийн гэйт интернэйшнл ххк"),
      },
    },
    categories,
    products,
  };

  const outDir = path.join(process.cwd(), "src", "data");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "catalog.json");
  fs.writeFileSync(outPath, JSON.stringify(catalog, null, 2), "utf8");

  const missingImages = products.filter((p) => p.images.length === 0).length;
  const byCol = {};
  for (const p of products) {
    byCol[p.collectionKey] = (byCol[p.collectionKey] || 0) + 1;
  }
  console.log(
    `[import] Wrote ${products.length} baby products (${categories.length} root categories, missingImages=${missingImages}) -> ${outPath}`
  );
  console.log("[import] Collection breakdown:", byCol);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
