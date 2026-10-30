# Nhật Ký Thực Hiện: Tách Khỏi Lovable & Chuẩn Hóa Vercel + Thẻ Bài 3D

> **Thời gian:** 29/10/2026 - 30/10/2026  
> **Phiên làm việc:** a9225549-6bde-44a2-b722-d9cded4eb32e  
> **Nội dung:** 
> 1. Nâng cấp thẻ bài 3D tương tác bằng chuột trong phần Luật chơi (`#luat-choi`).
> 2. Khắc phục triệt để các lỗi/cảnh báo trong app (Prettier CRLF, TanStack inputValidator).
> 3. Loại bỏ hoàn toàn Lovable (100% Decoupling) và cấu hình Nitro build tối ưu tự động cho Vercel.
> 4. Xóa bỏ các nút bấm phụ trợ, thiết lập tự động xoay mặc định (nghỉ 1s sau tương tác thì xoay tiếp), sửa lỗi ảnh thẻ 404 bằng ảnh tĩnh cục bộ `public/cards/`, xóa bỏ các đoạn văn bản mô tả thừa.

---

## 1. Loại Bỏ Hoàn Toàn Lovable (100% Decoupled)

### 1.1. Các Tệp Và Thư Mục Đã Xóa
* **`src/lib/lovable-error-reporting.ts`**: Đã xóa bỏ hoàn toàn tệp gửi telemetry/lỗi về cho Lovable editor.
* **`.lovable/`**: Đã xóa thư mục cấu hình nội bộ của Lovable (gồm `project.json` và các file kế hoạch đồng bộ).

### 1.2. Làm Sạch Mã Nguồn
* **`src/routes/__root.tsx`**: Loại bỏ import `reportLovableError` và hook bắt lỗi gửi telemetry; thay bằng xử lý console error chuẩn độc lập.
* **`AGENTS.md`**: Loại bỏ khối `<!-- LOVABLE:BEGIN --> ... <!-- LOVABLE:END -->` khóa lịch sử Git, trả lại toàn quyền kiểm soát repository cho nhà phát triển.
* **`.gitignore`**: Thêm `.vercel/` để đảm bảo không commit cache build của Vercel.

### 1.3. Độc Lập Hóa Build & Tối Ưu Cho Vercel
* **`package.json`**: Gỡ bỏ hoàn toàn `@lovable.dev/vite-tanstack-config` khỏi `devDependencies`.
* **`vite.config.ts`**: Tái cấu trúc thành Vite cấu hình độc lập chuẩn:
  - Tích hợp trực tiếp `@tanstack/react-start`, `@tailwindcss/vite`, `@vitejs/plugin-react`, `nitro/vite`, `vite-tsconfig-paths`.
  - Thiết lập Nitro preset tự động nhận diện Vercel (`preset: process.env.VERCEL ? "vercel" : process.env.NITRO_PRESET || undefined`).
  - Khi build trên Vercel, Nitro tự động xuất bản chuẩn `.vercel/output` (Vercel Build Output API v3) cho Serverless/Edge functions với hiệu năng tối đa.

---

## 2. Nâng Cấp Thẻ Bài 3D Tương Tác Bằng Chuột (Rules Section)

* **Component mới:** `src/components/rules/interactive-card-3d.tsx` tuân thủ chuẩn Bulletproof React (`@.agents/skills/frontend`).
* **Cơ chế Hybrid Pro:**
  - Hover: Nghiêng góc 3D parallax theo vị trí con trỏ chuột + vệt sáng phản quang (*Specular Foil Sheen*).
  - Drag: Kéo chuột/chạm xoay 360° có quán tính và tự động snap về mặt phẳng gần nhất ($0^\circ$ hoặc $180^\circ$).
  - Quick click: Lật $180^\circ$ tức thời.
  - Category switch: Hiệu ứng rút và lật lá bài mới (`card-draw-flip-anim`).
* **CSS:** Bổ sung keyframes và lớp tiện ích trong `src/styles.css` tăng tốc GPU phần cứng.
* **Tích hợp:** Cập nhật `src/routes/index.tsx`, bảo toàn 100% tài nguyên ảnh tập trung tại `src/lib/assets.ts`.

---

## 3. Tinh Chỉnh Giao Diện & Khắc Phục Lỗi Ảnh Hiển Thị Thẻ

### 3.1. Khắc Phục Triệt Để Lỗi Ảnh Thẻ Bài Không Hiển Thị (Broken Image)
* **Nguyên nhân:** URL cũ trong `src/lib/assets.ts` dùng đường dẫn proxy nội bộ Lovable (`/__l5e/assets-v1/...`). Khi tách khỏi Lovable, các URL này bị trả về 404.
* **Giải pháp:** 
  - Khai thác kho ảnh bài gốc có sẵn trong `public/cards/`: `nhan-su-a.png`, `san-pham-monopoly.png`, `su-kien-1.png`, `nghiep-vu-2.png`.
  - Cắt tách ảnh mặt sau thẻ bài gốc (`MVP-(1).png`) thành 2 file mặt sau chuẩn tỉ lệ bài đứng: `public/cards/card-back-xaydung.png` và `public/cards/card-back-biendong.png`.
  - Cập nhật `src/lib/assets.ts` trỏ trực tiếp đến `/cards/*`, hiển thị tức thì, ổn định tuyệt đối trên mọi nền tảng không cần phụ thuộc bên ngoài.

### 3.2. Chế Độ Xoay Tự Động Mặc Định & Tự Tiếp Tục Sau 1s
* Xóa bỏ các nút bấm `[Mặt trước]`, `[Mặt sau]`, `[Xoay tự động]`, `[Đặt lại]`.
* Thẻ bài luôn tự động xoay liên tục 360° với tốc độ êm ái (~42°/giây) bằng `requestAnimationFrame`.
* Khi người dùng tương tác (rê chuột hover, nhấp giữ chuột kéo drag hoặc dùng phím), thẻ lập tức dừng xoay để người dùng tự do điều khiển.
* Ngay sau khi người dùng ngừng tương tác đúng 1 giây (`1000ms idle timer`), thẻ tự động tiếp tục xoay mượt mà.

### 3.3. Dọn Dẹp Các Đoạn Văn Bản Thừa
* Trong `src/routes/index.tsx`, đã loại bỏ hoàn toàn 2 dòng text thừa theo yêu cầu:
  - `"Chơi bộ này, con luyện: Chọn người phù hợp với việc cần làm."`
  - `"Thẻ bài mô phỏng 3D tương tác: kéo chuột xoay 360°, rê chuột nghiêng góc phản quang, hoặc nhấp để lật nhanh hai mặt."`

---

## 4. Kết Quả Kiểm Thử Toàn Diện

1. **`npx tsc --noEmit`**: **0 errors (Pass)**.
2. **`npm run lint`**: **0 errors (Pass)**.
3. **`npm run build`**: **Build thành công 100% cả Client và Nitro Server**.
