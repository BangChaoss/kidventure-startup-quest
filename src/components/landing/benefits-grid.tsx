import { benefitsData } from "@/lib/landing-data";
import { Lightbulb, TrendingUp, Zap, MessageCircle } from "lucide-react";

const benefitIcons = [Lightbulb, TrendingUp, Zap, MessageCircle];

export function BenefitsGrid() {
  return (
    <section id="loi-ich" className="relative scroll-mt-14 bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
            Con học được gì?
          </p>
          <h2 className="mt-2.5 font-heading text-2xl font-bold text-primary sm:text-3xl">
            4 kỹ năng con tự rèn khi chơi
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Không chỉ là trò chơi — mà là những bài học con tự rút ra khi chơi cùng bạn bè và gia
            đình.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {benefitsData.map((benefit, idx) => {
            const Icon = benefitIcons[idx] ?? Lightbulb;
            return (
              <div
                key={benefit.id}
                className="flex flex-col rounded-xl border border-border/80 bg-card p-5 shadow-2xs transition-colors hover:border-primary/40 sm:p-6"
              >
                <div className="flex size-10 items-center justify-center rounded-xl bg-muted/60 text-muted-foreground">
                  <Icon className="size-5" aria-hidden />
                </div>
                <h3 className="mt-4 font-heading text-base font-bold text-primary sm:text-lg">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
