import type { DeliveryZoneCode, OrderStatusCode } from "@/lib/types";

export const FREE_DELIVERY_THRESHOLD_MNT = 100000;

export interface DeliveryZoneConfig {
  code: DeliveryZoneCode;
  nameMn: string;
  baseFeeMnt: number;
  estimatedTimeMn: string;
  coverageMn: string;
  districts: string[];
}

export const DELIVERY_ZONES: DeliveryZoneConfig[] = [
  {
    code: "ub_baby_delivery",
    nameMn: "Улаанбаатар хот (Хүүхдийн бараа хүргэлт)",
    baseFeeMnt: 6000,
    estimatedTimeMn: "Баталгаажсанаас хойш 24–48 цагийн дотор найдвартай хүргэнэ",
    coverageMn:
      "100,000₮-с дээш захиалгад ҮНЭГҮЙ хүргэнэ. 100,000₮-с доош дүнд хүргэлтийн төлбөр 6,000₮.",
    districts: [
      "Хан-Уул дүүрэг",
      "Сүхбаатар дүүрэг",
      "Чингэлтэй дүүрэг",
      "Баянзүрх дүүрэг",
      "Баянгол дүүрэг",
      "Сонгинохайрхан дүүрэг",
    ],
  },
  {
    code: "aimag_intercity",
    nameMn: "Орон нутаг (Унаанд тавьж өгөх)",
    baseFeeMnt: 12000,
    estimatedTimeMn: "24–48 цагийн дотор орон нутгийн унаанд аюулгүй савлаж өгнө",
    coverageMn:
      "21 аймаг руу хүүхдийн барааг ариун цэврийн шаардлага хангасан хайрцагт баглаж илгээнэ.",
    districts: [
      "Дархан-Уул аймаг",
      "Орхон (Эрдэнэт)",
      "Өмнөговь аймаг",
      "Дорнод аймаг",
      "Хөвсгөл аймаг",
      "Бусад аймаг",
    ],
  },
  {
    code: "pickup_food_city_yarmag",
    nameMn: 'Яармаг · Food City 3 давхар "GGI Plus" (Өөрөө авах)',
    baseFeeMnt: 0,
    estimatedTimeMn: "Өдөр бүр 10:00–20:00 цагийн хооронд нэрийн дэлгүүрээс авах",
    coverageMn:
      'Яармаг, Food City 3 давхарт байрлах "GGI Plus" нэрийн дэлгүүрээс хүргэлтийн төлбөргүй (0₮) авах.',
    districts: ["Хан-Уул дүүрэг · Яармаг, Food City 3 давхар"],
  },
];

export function getDeliveryZone(code: DeliveryZoneCode): DeliveryZoneConfig {
  return DELIVERY_ZONES.find((z) => z.code === code) ?? DELIVERY_ZONES[0];
}

export function calculateDeliveryFee(
  zoneCode: DeliveryZoneCode,
  subtotalMnt: number
): {
  feeMnt: number;
  freeDeliveryApplied: boolean;
} {
  const zone = getDeliveryZone(zoneCode);
  if (zone.baseFeeMnt === 0) {
    return { feeMnt: 0, freeDeliveryApplied: true };
  }
  if (zoneCode === "ub_baby_delivery" && subtotalMnt >= FREE_DELIVERY_THRESHOLD_MNT) {
    return { feeMnt: 0, freeDeliveryApplied: true };
  }
  return { feeMnt: zone.baseFeeMnt, freeDeliveryApplied: false };
}

export interface OrderStatusMeta {
  code: OrderStatusCode;
  stepIndex: number;
  labelMn: string;
  descriptionMn: string;
}

export const ORDER_STATUS_FLOW: OrderStatusMeta[] = [
  {
    code: "pending_payment",
    stepIndex: 1,
    labelMn: "Төлбөр хүлээгдэж буй",
    descriptionMn: "QPay эсвэл Хаан Банк шилжүүлэг баталгаажсанаар захиалга идэвхжинэ.",
  },
  {
    code: "payment_verified",
    stepIndex: 2,
    labelMn: "Төлбөр баталгаажсан",
    descriptionMn: "Төлбөр амжилттай орлоо. Захиалгыг бэлтгэж эхэллээ.",
  },
  {
    code: "sanitized_packed",
    stepIndex: 3,
    labelMn: "Ариун цэврийн савлагаа",
    descriptionMn: "Хүүхдийн бүтээгдэхүүний бүрэн бүтэн байдлыг шалгаж нямбай савлаж байна.",
  },
  {
    code: "ready_dispatch",
    stepIndex: 4,
    labelMn: "Хүргэлтэд бэлэн",
    descriptionMn: "eBarimt баримттай хамт хүргэлтийн багт шилжлээ.",
  },
  {
    code: "in_delivery",
    stepIndex: 5,
    labelMn: "Хүргэлт гарсан",
    descriptionMn: "Хүргэлтийн ажилтан таны хаяг руу замдаа гарлаа (лавлах: 8008-6310).",
  },
  {
    code: "delivered",
    stepIndex: 6,
    labelMn: "Хүргэгдсэн",
    descriptionMn: "Бяцхан үрд тань эрүүл энх, аз жаргал хүсье!",
  },
  {
    code: "cancelled",
    stepIndex: 0,
    labelMn: "Цуцлагдсан",
    descriptionMn: "Захиалга цуцлагдсан.",
  },
];

export function getOrderStatusMeta(code: OrderStatusCode): OrderStatusMeta {
  return ORDER_STATUS_FLOW.find((s) => s.code === code) ?? ORDER_STATUS_FLOW[0];
}

export function generateOrderNumber(): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  return `GB-${ymd}-${Math.floor(1000 + Math.random() * 9000)}`;
}
