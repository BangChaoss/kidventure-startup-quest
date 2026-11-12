import { Link } from "@tanstack/react-router";
import { Users, CalendarCheck, Clock, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { boxMockupUrl } from "@/lib/assets";
import { trackInitiateCheckout } from "@/lib/analytics";

const specs = [
  { icon: Users, label: "3–6 người chơi" },
  { icon: CalendarCheck, label: "11+ tuổi" },
  { icon: Clock, label: "20–30 phút" },
  { icon: Layers, label: "132 lá bài" },
];

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-8 pb-6 sm:pt-16 sm:pb-8 md:pt-20 md:pb-10"
    >
      {/* Subtle hero background gradient (very light) */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, var(--brand-cream) 0%, var(--background) 60%, oklch(0.96 0.015 252 / 0.15) 100%)",
        }}
        aria-hidden
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 md:grid-cols-12 md:gap-12">
        {/* Left Column: 7 cols */}
        <div className="flex flex-col items-start text-left md:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-card px-3.5 py-1 shadow-2xs">
            <span className="size-2 rounded-full bg-brand-yellow" />
            <span className="font-heading text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
              Board game giáo dục khởi nghiệp
            </span>
          </div>

          <h1 className="mt-4 font-heading text-3xl font-extrabold leading-tight text-primary sm:text-4xl lg:text-[2.85rem]">
            Ván chơi đầu tiên, bài học khởi nghiệp đầu đời
          </h1>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Life On Board đưa các em học sinh vào vai nhà sáng lập: tự tuyển dụng nhân sự, phát
            triển sản phẩm và ứng biến trước biến động thị trường trong 20–30 phút đầy ắp tiếng cười
            cùng gia đình và bạn bè.
          </p>

          <dl className="mt-8 grid w-full grid-cols-2 gap-3 sm:grid-cols-4">
            {specs.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1.5 rounded-xl border border-border/80 bg-card p-3 text-center shadow-2xs transition-colors hover:border-primary/30"
              >
                <Icon className="size-4.5 text-accent-foreground/90" aria-hidden />
                <dt className="sr-only">{label}</dt>
                <dd className="text-sm font-semibold text-foreground">{label}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              asChild
              size="default"
              className="h-12 bg-accent px-8 text-sm sm:text-base font-bold text-accent-foreground shadow-sm hover:bg-accent/90"
            >
              <Link to="/checkout" onClick={() => trackInitiateCheckout("hero_cta")}>
                Đặt mua ngay — 300.000đ
              </Link>
            </Button>
            <Button
              asChild
              size="default"
              variant="outline"
              className="h-12 border-primary/20 px-6 text-sm sm:text-base font-semibold text-primary hover:bg-secondary/60"
            >
              <a href="/#luat-choi">Khám phá luật chơi</a>
            </Button>
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-emerald-500 shrink-0" />
            <span>Đã mở bán toàn quốc · Kiểm tra hàng trước khi nhận (COD) · Đổi mới 14 ngày</span>
          </div>
        </div>

        {/* Right Column: 5 cols (Proud, high-quality showcase) */}
        <div className="relative mx-auto flex w-full max-w-sm sm:max-w-md lg:max-w-lg justify-center md:col-span-5">
          {/* Soft glow aura behind the box */}
          <div
            className="absolute inset-4 rounded-3xl opacity-40 blur-2xl"
            style={{
              background:
                "radial-gradient(ellipse at center, var(--brand-yellow) 0%, var(--brand-navy-soft) 60%, transparent 80%)",
            }}
            aria-hidden
          />
          <div
            className="relative overflow-hidden rounded-2xl border-2 border-brand-navy-soft/30 p-1 shadow-xl"
            style={{
              background:
                "linear-gradient(160deg, var(--brand-cream) 0%, oklch(0.96 0.01 90) 40%, oklch(0.92 0.025 252 / 0.15) 100%)",
            }}
          >
            <img
              src={boxMockupUrl}
              alt="Hộp board game Life On Board nguyên bản"
              className="w-full rounded-xl object-contain"
              loading="eager"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
