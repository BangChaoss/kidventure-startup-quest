import { Marquee } from "@/components/ui/marquee";
import { ShieldCheck, Truck, Sparkles, HeartHandshake, Award, BadgeCheck } from "lucide-react";

const trustItems = [
  {
    icon: ShieldCheck,
    text: "Đổi mới 14 ngày nếu lỗi sản xuất",
  },
  {
    icon: Truck,
    text: "Giao hàng COD toàn quốc — Đồng kiểm khi nhận",
  },
  {
    icon: Sparkles,
    text: "132 lá bài cán mờ cao cấp chống lóa",
  },
  {
    icon: HeartHandshake,
    text: "Hoàn tiền 100% trong 7 ngày khi chưa mở seal",
  },
  {
    icon: Award,
    text: "Giáo cụ khởi nghiệp thực chiến cho học sinh từ 11+ tuổi",
  },
  {
    icon: BadgeCheck,
    text: "Thương hiệu & Thiết kế độc quyền Life On Board",
  },
];

export function TrustBar() {
  return (
    <div className="border-b border-border/70 bg-card py-2.5">
      <div className="mx-auto max-w-7xl">
        <Marquee pauseOnHover className="[--duration:30s] [--gap:2rem]">
          {trustItems.map(({ icon: Icon, text }, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 rounded-full border border-border/60 bg-background px-3.5 py-1 text-xs font-semibold text-foreground/90 shadow-2xs"
            >
              <Icon className="size-3.5 text-primary shrink-0" aria-hidden />
              <span>{text}</span>
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
}
