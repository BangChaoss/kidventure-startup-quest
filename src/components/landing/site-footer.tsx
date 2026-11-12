import { Link } from "@tanstack/react-router";
import { logoUrl } from "@/lib/assets";

export function SiteFooter() {
  return (
    <footer className="border-t border-border/80 bg-card py-10 text-card-foreground">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3 md:col-span-1">
            <Link to="/" className="flex items-center gap-2.5 group">
              <img
                src={logoUrl}
                alt="Logo Life On Board"
                className="h-9 w-auto mix-blend-multiply"
                loading="lazy"
              />
              <span className="font-heading text-sm font-extrabold uppercase tracking-wide text-primary sm:text-base">
                Life On Board
              </span>
            </Link>
            <p className="text-xs sm:text-sm leading-relaxed text-muted-foreground">
              Bộ board game giáo dục khởi nghiệp: 3–6 người chơi, 11+ tuổi, rèn luyện tư duy tài
              chính, kỹ năng đàm phán và bản lĩnh ra quyết định.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
              Khám phá
            </h4>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li>
                <a href="/#luat-choi" className="hover:text-primary transition-colors">
                  Luật chơi & 4 bộ thẻ
                </a>
              </li>
              <li>
                <a href="/#loi-ich" className="hover:text-primary transition-colors">
                  Lợi ích rèn luyện
                </a>
              </li>
              <li>
                <a href="/#hinh-anh" className="hover:text-primary transition-colors">
                  Ảnh thật ván chơi
                </a>
              </li>
              <li>
                <a href="/#danh-gia" className="hover:text-primary transition-colors">
                  Đánh giá người chơi
                </a>
              </li>
              <li>
                <Link to="/faq" className="hover:text-primary transition-colors">
                  Hỏi đáp (FAQ)
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="font-semibold text-primary hover:underline">
                  Đặt mua ngay →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
              Chính sách & An tâm
            </h4>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li>Đổi mới 14 ngày nếu lỗi sản xuất</li>
              <li>Hoàn tiền 100% trong 7 ngày (chưa bóc seal)</li>
              <li>Kiểm tra hàng trước khi thanh toán (COD)</li>
              <li>Giao hàng toàn quốc (1–3 ngày)</li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-xs sm:text-sm font-bold uppercase tracking-wider text-foreground">
              Kênh hỗ trợ
            </h4>
            <ul className="mt-3 space-y-2 text-xs sm:text-sm text-muted-foreground">
              <li>
                <a
                  href="https://www.facebook.com/profile.php?id=61594480525065"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors font-medium"
                >
                  Fanpage: Life On Board Facebook
                </a>
              </li>
              <li>
                <span>Tư vấn giáo viên / Trường học: Nhắn tin Fanpage</span>
              </li>
              <li>
                <span>Hỗ trợ đơn hàng: Zalo / Hotline khi xác nhận</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-border/60 pt-5 text-center text-xs text-muted-foreground">
          <p>© 2026 Life On Board. Bản quyền thuộc về đội ngũ phát triển Life On Board.</p>
        </div>
      </div>
    </footer>
  );
}
