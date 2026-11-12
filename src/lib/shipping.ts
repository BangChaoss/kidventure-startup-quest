export interface ShippingZone {
  id: string;
  label: string;
  description?: string;
  districts?: readonly string[];
  fee: number;
}

export const HANOI_INNER_DISTRICTS = [
  "Ba Đình",
  "Hoàn Kiếm",
  "Hai Bà Trưng",
  "Đống Đa",
  "Tây Hồ",
  "Cầu Giấy",
  "Thanh Xuân",
  "Hoàng Mai",
  "Long Biên",
  "Bắc Từ Liêm",
  "Nam Từ Liêm",
  "Hà Đông",
] as const;

export const DEFAULT_SHIPPING_ZONE: ShippingZone = {
  id: "hanoi-inner",
  label: "Nội thành Hà Nội",
  description:
    "12 quận: Ba Đình, Cầu Giấy, Đống Đa, Hà Đông, Hai Bà Trưng, Hoàn Kiếm, Hoàng Mai, Long Biên, Nam Từ Liêm, Bắc Từ Liêm, Tây Hồ, Thanh Xuân",
  districts: HANOI_INNER_DISTRICTS,
  fee: 15_000,
};

export const SHIPPING_ZONES: readonly ShippingZone[] = [
  DEFAULT_SHIPPING_ZONE,
  {
    id: "hanoi-outer-hcm",
    label: "Ngoại thành Hà Nội & TP.HCM nội thành",
    description: "Các huyện ngoại thành Hà Nội và tất cả quận nội thành TP. Hồ Chí Minh",
    fee: 25_000,
  },
  {
    id: "other-provinces",
    label: "Tỉnh thành khác",
    description: "Tất cả các tỉnh thành còn lại trên toàn quốc",
    fee: 35_000,
  },
] as const;

export const SHIPPING_PROMO = {
  active: true,
  endDate: new Date("2026-12-31T23:59:59+07:00"),
  label: "Miễn phí vận chuyển toàn quốc — chương trình khai trương! Áp dụng đến hết 31/12/2026",
  endLabel: "Áp dụng đến hết 31/12/2026",
  discountPercent: 100,
  isActive: () => new Date() <= new Date("2026-12-31T23:59:59+07:00"),
};

export function getShippingFee(zoneId: string): {
  originalFee: number;
  finalFee: number;
  isFreePromo: boolean;
} {
  const zone = SHIPPING_ZONES.find((z) => z.id === zoneId) ?? DEFAULT_SHIPPING_ZONE;
  const isPromo = SHIPPING_PROMO.isActive();
  return {
    originalFee: zone.fee,
    finalFee: isPromo ? 0 : zone.fee,
    isFreePromo: isPromo,
  };
}

export function formatVnd(amount: number): string {
  return `${amount.toLocaleString("vi-VN")}đ`;
}
