/**
 * [1.5] End-to-End Verification Script for GGI baby storefront.
 */

import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const PORT = 3215;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const ROOT = process.cwd();

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function waitForServer(timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE_URL}/`);
      if (res.ok) return;
    } catch {
      // booting
    }
    await sleep(500);
  }
  throw new Error(`Timed out waiting for Next.js server on ${BASE_URL}`);
}

function assert(cond, msg) {
  if (!cond) throw new Error(`ASSERTION FAILED: ${msg}`);
}

async function main() {
  const catalogPath = path.join(ROOT, "src", "data", "catalog.json");
  const catalog = JSON.parse(fs.readFileSync(catalogPath, "utf8"));
  assert(Array.isArray(catalog.products) && catalog.products.length >= 50, "Catalog has >= 50 products");

  const nextBin = path.join(ROOT, "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextBin, "start", "-p", String(PORT)], {
    cwd: ROOT,
    stdio: ["ignore", "pipe", "pipe"],
  });

  server.stderr.on("data", (chunk) => {
    process.stderr.write(`[next] ${chunk}`);
  });

  try {
    await waitForServer();

    const firstProd = catalog.products[0];
    const lastProd = catalog.products[catalog.products.length - 1];
    const pages = [
      "/",
      "/shop",
      "/delivery",
      "/wishlist",
      "/cart",
      "/checkout",
      "/orders",
      "/account",
      `/products/${firstProd.slug}`,
      `/products/${lastProd.slug}`,
    ];

    for (const p of pages) {
      const res = await fetch(`${BASE_URL}${p}`);
      assert(res.status === 200, `GET ${p} returned ${res.status}`);
      const html = await res.text();
      assert(html.includes("GGI") || html.includes("Munchkin"), `Page ${p} has GGI baby branding`);
    }
    console.log(`[OK] Verified ${pages.length} storefront routes (HTTP 200)`);

    for (const ep of ["/api/payments/qpay", "/api/ebarimt", "/api/orders"]) {
      const res = await fetch(`${BASE_URL}${ep}`);
      assert(res.status === 200, `GET ${ep} returned ${res.status}`);
    }
    console.log("[OK] Verified QPay, eBarimt, and Orders config APIs");

    const koalaCup = catalog.products.find((p) => p.id === 461692) || catalog.products[0];
    const babyTub = catalog.products.find((p) => p.id === 365973) || catalog.products[1];

    // Test 1: B2C UB delivery < 100,000 MNT -> 6,000 MNT fee
    const o1Res = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: koalaCup.id, quantity: 1 }],
        deliveryZone: "ub_baby_delivery",
        paymentMethod: "qpay",
        ebarimtType: "individual",
        customer: {
          fullName: "Тест Ээж",
          phone: "99112233",
          district: "Хан-Уул дүүрэг",
          addressLine: "Яармаг Арцат 5 байр",
        },
      }),
    });
    assert(o1Res.status === 201, `Order 1 returned ${o1Res.status}`);
    const { order: o1 } = await o1Res.json();
    assert(o1.orderNumber.startsWith("GB-"), "Order number prefix is GB-");
    assert(o1.deliveryFeeMnt === 6000, `Expected 6,000 MNT fee below 100k, got ${o1.deliveryFeeMnt}`);
    assert(Boolean(o1.qpayInvoice?.invoiceId), "QPay invoice generated");
    assert(Boolean(o1.ebarimt?.ddtd), "eBarimt DDTD generated");
    console.log(`[OK] Test Order 1 (B2C <100k UB): ${o1.orderNumber} · Total ${o1.totalMnt} · Fee ${o1.deliveryFeeMnt}`);

    // Test 2: B2C UB delivery >= 100,000 MNT (Nuby baby tub 189,050 MNT) -> FREE delivery (0 MNT)
    const o2Res = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: babyTub.id, quantity: 1 }],
        deliveryZone: "ub_baby_delivery",
        paymentMethod: "qpay",
        ebarimtType: "individual",
        customer: {
          fullName: "Номин",
          phone: "88001122",
          district: "Сүхбаатар дүүрэг",
          addressLine: "1-р хороо 12 байр",
        },
      }),
    });
    assert(o2Res.status === 201, `Order 2 returned ${o2Res.status}`);
    const { order: o2 } = await o2Res.json();
    assert(o2.subtotalMnt >= 100000, "Order 2 subtotal >= 100,000 MNT");
    assert(o2.deliveryFeeMnt === 0 && o2.freeDeliveryApplied, "Order 2 qualifies for FREE UB delivery");
    console.log(`[OK] Test Order 2 (B2C >=100k FREE UB): ${o2.orderNumber} · Total ${o2.totalMnt} · Fee 0`);

    // Test 3: B2B Food City Showroom pickup with 7-digit RD & Khan Bank transfer
    const o3Res = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: koalaCup.id, quantity: 2 }],
        deliveryZone: "pickup_food_city_yarmag",
        paymentMethod: "bank_transfer",
        ebarimtType: "organization",
        companyRegister: "7654321",
        companyName: "Бяцхан Нар Цэцэрлэг",
        customer: {
          fullName: "Тэрбиш",
          phone: "80086310",
          district: "Хан-Уул дүүрэг · Яармаг, Food City 3 давхар",
          addressLine: "Food City 3 давхар GGI Plus",
        },
      }),
    });
    assert(o3Res.status === 201, `Order 3 returned ${o3Res.status}`);
    const { order: o3 } = await o3Res.json();
    assert(o3.deliveryFeeMnt === 0, "Showroom pickup fee is 0");
    assert(o3.ebarimt.type === "organization" && o3.ebarimt.companyRegister === "7654321", "B2B RD preserved");
    assert(!o3.qpayInvoice, "Bank transfer skips QPay");
    console.log(`[OK] Test Order 3 (B2B Food City Pickup): ${o3.orderNumber} · RD ${o3.ebarimt.companyRegister}`);

    // Test 4: Invalid 5-digit RD -> 400
    const badRes = await fetch(`${BASE_URL}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: koalaCup.id, quantity: 1 }],
        deliveryZone: "ub_baby_delivery",
        paymentMethod: "qpay",
        ebarimtType: "organization",
        companyRegister: "12345",
        customer: {
          fullName: "Буруу РД",
          phone: "99001122",
          addressLine: "УБ",
        },
      }),
    });
    assert(badRes.status === 400, `Expected 400 for invalid RD, got ${badRes.status}`);
    console.log("[OK] Test 4 (Invalid 5-digit B2B RD rejected with HTTP 400)");

    console.log("\nALL GGI BABY E2E CHECKS PASSED.");
  } finally {
    server.kill();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
