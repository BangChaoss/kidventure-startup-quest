import { testimonials } from "@/lib/landing-data";
import { Marquee } from "@/components/ui/marquee";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Star, CheckCircle } from "lucide-react";

export function Testimonials() {
  return (
    <section id="danh-gia" className="relative scroll-mt-14 bg-background py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
            Người chơi nói gì?
          </p>
          <h2 className="mt-2.5 font-heading text-2xl font-bold text-primary sm:text-3xl">
            Chia sẻ từ người đã mua
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Lắng nghe những chia sẻ chân thực từ phụ huynh và các bạn học sinh sau khi trải nghiệm
            Life On Board.
          </p>
        </div>
      </div>

      <div className="mt-10 overflow-hidden">
        <Marquee pauseOnHover className="[--duration:35s] [--gap:1.25rem]">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="relative flex w-[310px] sm:w-[360px] shrink-0 flex-col justify-between rounded-xl border border-border/80 bg-card p-5 shadow-2xs transition-colors hover:border-primary/40 sm:p-6"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-500">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="ml-2 text-xs font-semibold text-muted-foreground">5.0</span>
                </div>

                <blockquote className="mt-3.5 text-sm sm:text-base leading-relaxed text-foreground/90">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border/60 pt-4">
                <div className="flex items-center gap-2.5">
                  <Avatar className="size-9 border border-border">
                    {item.avatar && <AvatarImage src={item.avatar} alt={item.name} />}
                    <AvatarFallback className="bg-primary/10 font-bold text-primary text-xs">
                      {item.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h4 className="font-heading text-sm font-bold text-foreground">{item.name}</h4>
                    <p className="text-xs text-muted-foreground">{item.role}</p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300">
                  <CheckCircle className="size-3" />
                  Đã trải nghiệm
                </span>
              </div>
            </div>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
