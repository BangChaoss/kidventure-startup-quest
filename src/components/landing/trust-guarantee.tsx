import { guarantees, purchaseSteps } from "@/lib/landing-data";
import { ShieldCheck, RotateCcw, PackageCheck } from "lucide-react";

const guaranteeIcons = [ShieldCheck, RotateCcw, PackageCheck];

export function TrustGuarantee() {
  return (
    <section className="relative border-b border-border/70 bg-card/20 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
            An tâm mua sắm
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-primary sm:text-3xl">
            Chính sách bảo vệ quyền lợi người mua
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
            Chúng mình cam kết mang đến trải nghiệm hài lòng và an tâm tuyệt đối ngay từ lúc đặt
            hàng đến khi cầm bộ game trên tay.
          </p>
        </div>

        {/* 3 Guarantees */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {guarantees.map((item, idx) => {
            const Icon = guaranteeIcons[idx] ?? ShieldCheck;
            return (
              <div
                key={item.id}
                className="flex flex-col rounded-xl border border-border/80 bg-background p-4 shadow-2xs sm:p-5"
              >
                <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="size-4" aria-hidden />
                </div>
                <h3 className="mt-3.5 font-heading text-sm font-bold text-foreground sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* 3 Purchase Steps */}
        <div className="mt-10 rounded-xl border border-border/80 bg-background p-5 sm:p-6 shadow-2xs">
          <h3 className="text-center font-heading text-base font-bold text-primary sm:text-lg">
            Quy trình mua hàng 3 bước đơn giản
          </h3>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {purchaseSteps.map((step) => (
              <div key={step.step} className="relative flex flex-col items-center text-center">
                <div className="flex size-9 items-center justify-center rounded-xl bg-accent font-heading text-sm font-bold text-accent-foreground shadow-2xs">
                  {step.step}
                </div>
                <h4 className="mt-3 font-heading text-xs font-bold text-foreground sm:text-sm">
                  {step.title}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
