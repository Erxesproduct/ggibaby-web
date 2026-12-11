# Manual Steps — GGI baby (`ggibaby.zochil.shop`) in erxes 3.0 Admin

The following setup tasks take place inside the **erxes 3.0 Admin** or Mongolian banking/tax portals and are intentionally kept out of code:

## 1. [1.1] erxes 3.0 Instance & Product Catalog Sync
- **Admin path:** `Settings → Products & Services → Import`
- **Action:**
  1. Provision/link the GGI baby (`Грийн гэйт интернэйшнл ХХК`) erxes 3.0 instance (`ERXES_API_URL`, `ERXES_APP_TOKEN`, `ERXES_POS_TOKEN`) in Vercel Project Environment Variables.
  2. Import the 54 live products & age/brand taxonomy (`Munchkin`, `Nuby`, `Brushbaby`, `Babybio`, `0+` through `36+` months) from `src/data/catalog.json` with current 5% online discount prices.

## 2. [1.2] Payment Setup (QPay & Khan Bank)
- **Admin path:** `Settings → Payments → QPay`
- **Action:**
  1. Configure live QPay v2 merchant credentials (`QPAY_USERNAME`, `QPAY_PASSWORD`, `QPAY_INVOICE_CODE`) in erxes 3.0 Admin and Vercel Environment Variables.
  2. Set the QPay webhook callback URL to `https://ggibaby-web.vercel.app/api/payments/qpay/callback`.
  3. Confirm Khan Bank settlement account (`050000 · 5219265136 · Грийн гэйт интернэйшнл ххк`) for bank transfer reconciliation.

## 3. [1.3] eBarimt Setup (PosAPI 3.0)
- **Admin path:** `Settings → Integrations → eBarimt (PosAPI)`
- **Action:**
  1. Connect `Грийн гэйт интернэйшнл ХХК`'s registered PosAPI 3.0 endpoint (`EBARIMT_POSAPI_URL`), Merchant TIN (`EBARIMT_MERCHANT_TIN`), branch code (`EBARIMT_BRANCH_NO`), and POS terminal code (`EBARIMT_POS_NO`).
  2. Enable both B2C (individual lottery receipts) and B2B (7-digit company register VAT receipts) in erxes POS / e-Commerce settings.
  3. Run a live PosAPI `put` / `sendData` check in erxes admin to verify sync with `ebarimt.mn`.

## 4. [1.4] Delivery Zones, Fees, and Order Statuses
- **Admin path:** `Settings → e-Commerce → Delivery Zones & Order Statuses`
- **Action:**
  1. Configure 3 delivery zones matching the storefront:
     - **Улаанбаатар хот (Хүүхдийн бараа хүргэлт):** `6,000₮` (orders `>= 100,000₮` FREE `0₮`).
     - **Орон нутаг (Унаанд тавьж өгөх):** `12,000₮` (intercity dispatch to 21 aimags).
     - **Яармаг · Food City 3 давхар "GGI Plus" (Өөрөө авах):** `0₮`.
  2. Configure the 7 order statuses (`pending_payment`, `payment_verified`, `sanitized_packed`, `ready_dispatch`, `in_delivery`, `delivered`, `cancelled`) and assign fulfillment operators.

## 5. [1.5] Live Production Order Dry-Run
- **Admin path:** `e-Commerce → Orders`
- **Action:** After setting live QPay and PosAPI keys, place a real test order from `https://ggibaby-web.vercel.app/checkout`, complete QPay payment, confirm webhook flips status to `payment_verified`, and inspect the issued eBarimt receipt.
