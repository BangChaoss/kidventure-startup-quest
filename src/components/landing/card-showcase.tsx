import { useState } from "react";
import { InteractiveCard3D } from "@/components/rules/interactive-card-3d";
import { cardGroups } from "@/lib/landing-data";

export function CardShowcase() {
  const [activeGroup, setActiveGroup] = useState(0);
  const group = cardGroups[activeGroup] ?? cardGroups[0]!;

  function selectGroup(index: number) {
    setActiveGroup(index);
  }

  return (
    <section
      id="luat-choi"
      className="relative scroll-mt-14 border-b border-border/70 bg-card/30 py-12 sm:py-16"
    >
      <span id="cach-choi" className="sr-only scroll-mt-14" aria-hidden />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
            Cách chơi
          </p>
          <h2 className="mt-2.5 font-heading text-2xl font-bold text-primary sm:text-3xl">
            4 loại thẻ bài trong hộp game
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Mỗi người tự mở công ty riêng bằng 4 loại thẻ bài. Ai kiếm được nhiều tiền nhất cuối ván
            là người thắng!
          </p>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cardGroups.map((g, index) => (
            <button
              key={g.name}
              type="button"
              onClick={() => selectGroup(index)}
              aria-pressed={index === activeGroup}
              className={`flex flex-col overflow-hidden rounded-xl border bg-background text-left shadow-2xs transition-colors cursor-pointer ${
                index === activeGroup
                  ? "border-primary ring-1 ring-primary/40 shadow-xs"
                  : "border-border/80 hover:border-border"
              }`}
            >
              <img
                src={g.image}
                alt={`Thẻ bài ${g.name} trong Life On Board`}
                className="aspect-[3/2] w-full object-cover"
                loading="lazy"
              />
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading text-base font-bold text-primary">{g.name}</h3>
                  <span className={`text-xs font-semibold ${g.accent}`}>{g.count}</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {g.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* 3D Interactive Card Display Frame */}
        <div className="relative mt-10 rounded-2xl border border-border/80 bg-card p-6 sm:p-10 shadow-xs">
          <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center">
            <InteractiveCard3D
              frontImage={group.front}
              backImage={group.back}
              cardName={group.name}
              accentColor={group.accent}
              categoryKey={group.name}
            />

            <div className="mt-7 flex flex-col items-center">
              <div
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs sm:text-sm font-semibold tracking-wide ${group.badge}`}
              >
                {group.count}
              </div>
              <h3 className="mt-3 font-heading text-xl font-bold text-primary sm:text-2xl">
                Thẻ mẫu — {group.name}
              </h3>
              <p className="mt-2.5 text-center text-sm leading-relaxed text-muted-foreground sm:text-base">
                {group.description}
              </p>
              <p className="mt-3 text-xs text-muted-foreground/80 italic">
                * Kéo chuột hoặc chạm để xoay 360°, rê chuột để nghiêng góc phản quang
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
