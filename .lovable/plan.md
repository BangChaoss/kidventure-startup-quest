# Landing Page "Life On Board" — 3 màn: Hero, Tính năng, Pre-order

## Mục tiêu
Một trang landing duy nhất tại `/` (thay placeholder index), tiếng Việt, dành cho phụ huynh học sinh cấp 2 (người mua) — người chơi là học sinh 11-15 tuổi. Giữ đúng brand từ ảnh MVP: navy đậm + vàng nghệ, tối giản.

## Dữ liệu thật (đã xác nhận)
- Giá: **200.000đ**
- Mở bán: **22/09/2026** (đã qua — hiển thị trạng thái "Đang mở bán", không ghi "sắp ra mắt")
- Ưu đãi: **10% cho 100 đơn đầu** (hiển thị số lượng còn lại dạng đếm đơn đã đặt)
- Pre-order: form thu **email + SĐT**, không thanh toán ngay

## Thiết kế
- **Màu (token oklch trong `src/styles.css`, không hardcode):**
  - Navy chính (từ hộp game) làm `--primary`/foreground, nền kem giấy nhạt (giống ảnh thẻ bài) làm `--background`
  - Vàng nghệ làm `--accent`/CTA, xanh lá + đỏ chỉ làm chấm nhấn cho 4 nhóm thẻ
  - Không gradient tím/xanh mặc định; bo góc trung bình, nhiều khoảng trắng
- **Font (load bằng `<link>` trong `__root.tsx`):** Be Vietnam Pro (heading, ExtraBold — thiết kế cho tiếng Việt) + Open Sans (body). Cả hai hỗ trợ đầy đủ dấu tiếng Việt.
- **Ảnh:** dùng chính ảnh MVP đã upload (hộp game, logo, thẻ Nhân sự/Sản phẩm/Sự kiện/Nghiệp vụ) qua `lovable-assets`, không dùng ảnh minh họa AI khác.

## 3 màn

### 1. Hero
- Logo + tên game, một câu USP duy nhất (cho ai, khác biệt gì)
- Ảnh hộp game thật làm hình chính
- Dải thông số: 3-6 người chơi · 11+ tuổi · 20-30 phút · 132 lá thẻ
- CTA vàng: "Đặt trước — ưu đãi 10% cho 100 đơn đầu" + nút phụ "Xem cách chơi" (cuộn xuống Tính năng)

### 2. Tính năng ("Cách chơi")
- Theo nguyên tắc "show, don't tell": ảnh thẻ thật của 4 bộ (Nhân sự 54 lá, Sản phẩm 38 lá, Sự kiện 20 lá, Nghiệp vụ 20 lá), mỗi bộ 1 đoạn ngắn
- Bảng thông số gameplay đặt đầu section
- 4 lợi ích kỹ năng, diễn đạt trung thực (bổ trợ, không "thần kỳ"): tư duy ra quyết định, hiểu quan hệ cung–cầu/kinh doanh, thích ứng biến động (Sự kiện), làm việc nhóm/tranh luận
- Footer mục: ghi nhận ngắn gọn board game được nghiên cứu chứng minh hỗ trợ kỹ năng kinh tế (Thái Lan 2023, Indonesia 2023; meta-analysis 2025) — nêu nguồn dạng chú thích, ghi rõ phần lớn nghiên cứu trên sinh viên nên kết quả cho lứa cấp 2 là tham khảo

### 3. Pre-order
- Giá 200.000đ, gạch giá gốc nếu có ưu đãi (200.000đ → 180.000đ cho 100 đơn đầu)
- Trạng thái "Đang mở bán từ 22/09/2026" + bộ đếm đơn đã đặt
- Form: Họ tên phụ huynh, email, SĐT, số lượng bộ — lưu vào database
- Thông tin minh bạch: thời gian giao dự kiến, chính sách đổi trả, liên hệ — chờ bạn bổ sung nếu chưa có
- Timeline sản xuất/giao hàng đơn giản

## Backend (Lovable Cloud — cần bật)
- Bảng `preorder_leads`: id, name, email, phone, quantity, created_at
- RLS: chỉ INSERT (không ai đọc được lead từ client); GRANT đầy đủ trong cùng migration
- Server function `submitLead` (createServerFn + zod validate) trả về số đơn đã đặt để hiển thị bộ đếm
- Không seed dữ liệu demo; bộ đếm hiển thị số thật từ DB

## Chống thiên kiến trong copy
- Không gắn hình ảnh "doanh nhân" với một giới duy nhất; nhấn hợp tác + cạnh tranh (cơ chế game có thẻ Hợp tác)
- Không quảng cáo game như giải pháp thay thế trải nghiệm thực tế
- Không dùng số liệu không có nguồn

## Kỹ thuật
- TanStack Start: viết lại `src/routes/index.tsx`, head() riêng cho `/` (title, description, og)
- Form dùng useServerFn + useMutation; hiển thị lỗi/thành công bằng sonner
- Kiểm tra bằng build + Playwright (form gửi thử, cuộn 3 màn, xem console)
