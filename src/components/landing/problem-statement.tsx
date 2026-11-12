import { problemPoints } from "@/lib/landing-data";
import { BookOpen, AlertCircle, Smartphone, CheckCircle2 } from "lucide-react";

const icons = [BookOpen, AlertCircle, Smartphone];

export function ProblemStatement() {
  return (
    <section className="relative border-b border-border/70 bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
            Thách thức thực tế
          </p>
          <h2 className="mt-2.5 font-heading text-2xl font-bold text-primary sm:text-3xl">
            3 điều mà sách vở chưa dạy con được
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Con cần được tự tay làm, tự mắc lỗi, rồi tự rút kinh nghiệm — chứ không phải chỉ nghe kể
            qua những trang sách khô khan.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {problemPoints.map((point, idx) => {
            const Icon = icons[idx] ?? BookOpen;
            return (
              <div
                key={point.id}
                className="relative flex flex-col justify-between rounded-xl border border-border/80 bg-card p-5 shadow-2xs transition-colors hover:border-primary/40 sm:p-6"
              >
                <div>
                  <div className="flex size-10 items-center justify-center rounded-xl bg-destructive/10 text-destructive">
                    <Icon className="size-5" aria-hidden />
                  </div>
                  <h3 className="mt-4 font-heading text-base font-bold text-foreground sm:text-lg">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {point.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-border/60 pt-3.5">
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary">
                    <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
                    {point.highlight}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-xl border border-primary/20 bg-card/60 p-5 sm:p-6 shadow-2xs">
          <div className="flex flex-col items-center justify-between gap-5 md:flex-row md:items-center">
            <div className="space-y-1.5 text-center md:text-left">
              <h4 className="font-heading text-base font-bold text-primary sm:text-lg">
                Giải pháp: Học qua trải nghiệm mô phỏng cùng Life On Board
              </h4>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Mỗi ván chơi là một cuộc thử nghiệm kinh doanh hoàn chỉnh: con tự được lựa chọn, tự
                trả giá cho sai lầm và vỡ òa khi chiến lược của mình mang lại doanh thu cao nhất.
              </p>
            </div>
            <a
              href="/#luat-choi"
              className="inline-flex shrink-0 items-center justify-center rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-xs transition-colors hover:bg-primary/90"
            >
              Xem cách chơi hoạt động →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
