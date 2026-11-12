import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logoUrl } from "@/lib/assets";
import { trackInitiateCheckout } from "@/lib/analytics";

export function SiteHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md transition-all">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <img
            src={logoUrl}
            alt="Logo Life On Board"
            className="h-9 w-auto mix-blend-multiply transition-transform group-hover:scale-105"
            loading="eager"
          />
          <span className="font-heading text-sm font-extrabold uppercase tracking-wide text-primary sm:text-base">
            Life On Board
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden items-center gap-6 text-sm font-medium text-muted-foreground lg:flex"
          aria-label="Điều hướng chính"
        >
          <a href="/#luat-choi" className="transition-colors hover:text-foreground">
            Luật chơi
          </a>
          <a href="/#loi-ich" className="transition-colors hover:text-foreground">
            Lợi ích
          </a>
          <a href="/#hinh-anh" className="transition-colors hover:text-foreground">
            Hình ảnh
          </a>
          <a href="/#danh-gia" className="transition-colors hover:text-foreground">
            Đánh giá
          </a>
          <Link to="/faq" className="transition-colors hover:text-foreground">
            Hỏi đáp
          </Link>
        </nav>

        {/* Desktop & Tablet CTA */}
        <div className="hidden items-center gap-2.5 sm:flex">
          <Button
            asChild
            size="default"
            className="h-10 bg-accent px-5 text-sm font-bold text-accent-foreground hover:bg-accent/90 shadow-xs"
          >
            <Link to="/checkout" onClick={() => trackInitiateCheckout("header_cta")}>
              Đặt mua →
            </Link>
          </Button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center gap-2 sm:hidden">
          <Button
            asChild
            size="sm"
            className="h-9 bg-accent px-3.5 text-xs font-bold text-accent-foreground hover:bg-accent/90"
          >
            <Link to="/checkout" onClick={() => trackInitiateCheckout("header_mobile_cta")}>
              Đặt mua
            </Link>
          </Button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"}
            className="flex size-9 items-center justify-center rounded-lg border border-border/80 bg-background text-foreground"
          >
            {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-border/80 bg-background/95 px-4 py-4 backdrop-blur-md sm:hidden space-y-3">
          <nav className="flex flex-col gap-2.5 text-sm font-medium text-muted-foreground">
            <a
              href="/#luat-choi"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 transition-colors hover:bg-muted hover:text-foreground"
            >
              Luật chơi
            </a>
            <a
              href="/#loi-ich"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 transition-colors hover:bg-muted hover:text-foreground"
            >
              Lợi ích
            </a>
            <a
              href="/#hinh-anh"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 transition-colors hover:bg-muted hover:text-foreground"
            >
              Hình ảnh thực tế
            </a>
            <a
              href="/#danh-gia"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 transition-colors hover:bg-muted hover:text-foreground"
            >
              Đánh giá từ người chơi
            </a>
            <Link
              to="/faq"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 transition-colors hover:bg-muted hover:text-foreground"
            >
              Hỏi đáp (FAQ)
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
