import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronRight, Home, MessageCircleQuestion, Phone, Mail } from "lucide-react";
import { SiteHeader } from "@/components/landing/site-header";
import { SiteFooter } from "@/components/landing/site-footer";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqItems } from "@/lib/landing-data";

const SITE_URL = "https://lifeonboard.store";

export const Route = createFileRoute("/faq")({
  head: () => {
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    };

    return {
      links: [
        {
          rel: "canonical",
          href: `${SITE_URL}/faq`,
        },
      ],
      meta: [
        {
          title: "Câu hỏi thường gặp (FAQ) — Life On Board",
        },
        {
          name: "description",
          content:
            "Giải đáp chi tiết các thắc mắc về board game Life On Board: độ tuổi phù hợp, thời lượng, số người chơi, quy cách thẻ bài, chính sách giao hàng và đổi trả.",
        },
        { property: "og:site_name", content: "Life On Board" },
        { property: "og:locale", content: "vi_VN" },
        { property: "og:title", content: "Hỏi đáp (FAQ) — Life On Board" },
        {
          property: "og:description",
          content:
            "Giải đáp tất cả thắc mắc về luật chơi, giao hàng và bảo hành bộ game Life On Board.",
        },
        { property: "og:url", content: `${SITE_URL}/faq` },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(faqSchema),
        },
      ],
    };
  },
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-accent/30 selection:text-foreground">
      <SiteHeader />
      <main className="py-8 sm:py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-muted-foreground"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <Home className="size-3.5" />
              <span>Trang chủ</span>
            </Link>
            <ChevronRight className="size-3 text-muted-foreground/60" />
            <span className="font-semibold text-foreground">Hỏi đáp</span>
          </nav>

          {/* Heading */}
          <div className="text-center sm:text-left">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
              Giải đáp thắc mắc
            </p>
            <h1 className="mt-2 font-heading text-2xl font-bold text-primary sm:text-3xl">
              Câu hỏi thường gặp
            </h1>
            <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Tất cả thông tin về độ tuổi, số người chơi, quy cách thẻ bài, biểu phí giao hàng và
              chính sách đổi trả.
            </p>
          </div>

          {/* FAQ Accordion */}
          <div className="mt-8 rounded-2xl border border-border/80 bg-card p-5 sm:p-7 shadow-xs">
            <Accordion type="single" collapsible className="w-full">
              {faqItems.map((item) => (
                <AccordionItem key={item.id} value={item.id} className="border-border/60 py-1">
                  <AccordionTrigger className="text-left font-heading text-base font-bold text-foreground hover:no-underline hover:text-primary sm:text-lg">
                    {item.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm leading-relaxed text-muted-foreground sm:text-base pt-1 pb-3">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          {/* Support Box */}
          <div className="mt-10 rounded-2xl border border-primary/20 bg-card/60 p-6 sm:p-7 shadow-xs">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3.5">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MessageCircleQuestion className="size-6" />
                </div>
                <div>
                  <h3 className="font-heading text-base font-bold text-foreground sm:text-lg">
                    Vẫn còn câu hỏi chưa được giải đáp?
                  </h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                    Đội ngũ Life On Board luôn sẵn sàng hỗ trợ quý phụ huynh, thầy cô và câu lạc bộ
                    học sinh.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 sm:shrink-0">
                <a
                  href="https://www.facebook.com/profile.php?id=61594480525065"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-xs transition-colors hover:bg-primary/90"
                >
                  Nhắn tin Fanpage →
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
