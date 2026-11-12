import { useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { gameplayImages, unboxingOverviewUrl, unboxingCardsUrl } from "@/lib/assets";
import { Camera, PackageOpen } from "lucide-react";

export function GameplayGallery() {
  const [viewMode, setViewMode] = useState<"gameplay" | "unboxing">("gameplay");

  return (
    <section
      id="hinh-anh"
      className="relative scroll-mt-14 border-y border-border/70 bg-card/30 py-12 sm:py-16"
    >
      <span id="trai-nghiem" className="sr-only scroll-mt-14" aria-hidden />
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
            Trải nghiệm thực tế
          </p>
          <h2 className="mt-2.5 font-heading text-2xl font-bold text-primary sm:text-3xl">
            Ảnh thật từ các ván chơi
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Học sinh hào hứng thảo luận, cân não đưa ra từng quyết định kinh doanh và cùng nhau ăn
            mừng chiến thắng.
          </p>

          {/* Toggle buttons */}
          <div className="mt-7 inline-flex items-center rounded-xl border border-border/80 bg-background p-1.5 shadow-2xs">
            <button
              type="button"
              onClick={() => setViewMode("gameplay")}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                viewMode === "gameplay"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Camera className="size-4" />
              <span>Ván chơi thực tế ({gameplayImages.length} ảnh)</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("unboxing")}
              className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all ${
                viewMode === "unboxing"
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <PackageOpen className="size-4" />
              <span>Chi tiết mở hộp (Unboxing)</span>
            </button>
          </div>
        </div>

        {viewMode === "gameplay" ? (
          <div className="mt-10 px-2 sm:px-10">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="mx-auto w-full max-w-5xl"
            >
              <CarouselContent className="-ml-3">
                {gameplayImages.map((src, index) => (
                  <CarouselItem key={index} className="pl-3 sm:basis-1/2 lg:basis-1/4">
                    <div className="overflow-hidden rounded-xl border border-border/80 bg-background shadow-2xs transition-colors hover:border-primary/40">
                      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                        <img
                          src={src}
                          alt={`Hình ảnh ván chơi Life On Board thực tế ${index + 1}`}
                          className="size-full object-cover"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="-left-3 sm:-left-8 size-9 border-border/80 bg-background/90 hover:bg-background" />
              <CarouselNext className="-right-3 sm:-right-8 size-9 border-border/80 bg-background/90 hover:bg-background" />
            </Carousel>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <div className="overflow-hidden rounded-xl border border-border/80 bg-background p-4 sm:p-5 shadow-2xs">
              <h3 className="font-heading text-sm sm:text-base font-bold text-primary mb-3">
                Tổng quan trọn bộ hộp game Life On Board
              </h3>
              <div className="relative aspect-[4/3] rounded-lg bg-card/60 flex items-center justify-center p-2">
                <img
                  src={unboxingOverviewUrl}
                  alt="Sơ đồ chi tiết bộ hộp Life On Board"
                  className="size-full object-contain"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-border/80 bg-background p-4 sm:p-5 shadow-2xs">
              <div className="mb-3">
                <h3 className="font-heading text-sm sm:text-base font-bold text-primary">
                  Thành phần trong hộp bài
                </h3>
                <div className="mt-1 text-xs text-muted-foreground leading-snug">
                  <p>· 132 lá bài</p>
                  <p>· 1 sách luật chơi</p>
                </div>
              </div>
              <div className="relative aspect-[4/3] rounded-lg bg-card/60 flex items-center justify-center p-2">
                <img
                  src={unboxingCardsUrl}
                  alt="Thành phần trong hộp bài Life On Board"
                  className="size-full object-contain"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
