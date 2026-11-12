import { Link } from "@tanstack/react-router";
import { Truck, ShieldCheck, RefreshCw, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { boxMockupUrl } from "@/lib/assets";
import { trackInitiateCheckout } from "@/lib/analytics";
import { SHIPPING_PROMO } from "@/lib/shipping";

const PRICE = 300_000;

export function PricingCTA() {
  const isPromo = SHIPPING_PROMO.isActive();

  return (
    <section id="dat-mua" className="relative scroll-mt-14 bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center mb-8">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
            Sở hữu ngay
          </p>
          <h2 className="mt-2.5 font-heading text-2xl font-bold text-primary sm:text-3xl">
            Bắt đầu hành trình khởi nghiệp
          </h2>
        </div>

        <div
          className="overflow-hidden rounded-2xl border-2 border-primary/20 p-6 sm:p-8 lg:p-10 shadow-md"
          style={{
            background:
              "linear-gradient(135deg, var(--brand-cream) 0%, var(--card) 55%, oklch(0.96 0.015 252 / 0.12) 100%)",
          }}
        >
          <div className="flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:text-left lg:gap-10">
            {/* Product image — larger */}
            <div className="relative size-40 sm:size-48 shrink-0 overflow-hidden rounded-2xl border border-border/80 bg-background/80 p-3 shadow-sm">
              <img
                src={boxMockupUrl}
                alt="Bộ board game Life On Board"
                className="size-full object-contain"
                loading="lazy"
              />
            </div>

            {/* Product info */}
            <div className="flex-1 space-y-3">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-muted/60 px-3 py-1 text-xs font-semibold text-muted-foreground">
                <CheckCircle2 className="size-3.5 text-emerald-600" />
                <span>Sản phẩm chính hãng · Có sẵn giao ngay</span>
              </div>

              <h3 className="font-heading text-xl font-bold text-primary sm:text-2xl">
                Sở hữu ngay Life On Board
              </h3>

              <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
                Trọn bộ 132 lá bài cao cấp + sách hướng dẫn luật chơi tiếng Việt chi tiết.
              </p>

              {isPromo && (
                <div className="rounded-lg border border-primary/20 bg-primary/5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-primary">
                  {SHIPPING_PROMO.label}
                </div>
              )}
            </div>

            {/* Price + CTA */}
            <div className="flex shrink-0 flex-col items-center gap-3 sm:items-end">
              <div className="text-center sm:text-right">
                <span className="text-xs text-muted-foreground line-through block">350.000đ</span>
                <span className="font-heading text-3xl font-extrabold text-primary sm:text-4xl">
                  {PRICE.toLocaleString("vi-VN")}đ
                </span>
              </div>

              <Button
                asChild
                size="default"
                className="h-12 bg-accent px-8 text-base font-bold text-accent-foreground shadow-sm hover:bg-accent/90"
              >
                <Link to="/checkout" onClick={() => trackInitiateCheckout("mini_cta")}>
                  Đặt mua ngay →
                </Link>
              </Button>
            </div>
          </div>

          {/* Guarantees footer */}
          <div className="mt-8 border-t border-border/60 pt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left text-xs sm:text-sm text-muted-foreground font-medium">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <Truck className="size-4 text-primary shrink-0" />
              <span>Giao hàng toàn quốc (1–3 ngày)</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <ShieldCheck className="size-4 text-emerald-600 shrink-0" />
              <span>Kiểm tra hàng trước khi thanh toán (COD)</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <RefreshCw className="size-4 text-primary shrink-0" />
              <span>Đổi mới 1-đổi-1 trong 14 ngày</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
