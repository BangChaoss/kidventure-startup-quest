import { faqItems } from "@/lib/landing-data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { MessageCircleQuestion } from "lucide-react";

export function FaqSection() {
  return (
    <section id="faq" className="relative scroll-mt-16 bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Giải đáp thắc mắc
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold text-primary sm:text-4xl">
            Câu hỏi thường gặp
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Những thông tin chi tiết về độ tuổi, quy cách sản phẩm, chính sách đổi trả và hình thức
            thanh toán.
          </p>
        </div>

        <div className="mt-10 rounded-3xl border border-border/80 bg-card p-6 shadow-xs sm:p-8">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item) => (
              <AccordionItem key={item.id} value={item.id} className="border-border/60">
                <AccordionTrigger className="text-left font-heading text-base font-bold text-foreground hover:no-underline hover:text-primary">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border/60 bg-muted/40 p-4 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3">
            <MessageCircleQuestion className="size-5 text-primary shrink-0" />
            <p className="text-xs text-muted-foreground sm:text-sm">
              Bạn có câu hỏi riêng về đơn hàng cho trường học hoặc tổ chức?
            </p>
          </div>
          <a
            href="https://www.facebook.com/profile.php?id=61594480525065"
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 text-xs font-bold text-primary hover:underline sm:text-sm"
          >
            Nhắn tin hỗ trợ ngay →
          </a>
        </div>
      </div>
    </section>
  );
}
