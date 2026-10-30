# Nhật Ký Thực Hiện: Tách Khỏi Lovable & Chuẩn Hóa Vercel + Thẻ Bài 3D

> **Thời gian:** 29/10/2026 - 30/10/2026  
> **Phiên làm việc:** a9225549-6bde-44a2-b722-d9cded4eb32e  
> **Nội dung:** 
> 1. Nâng cấp thẻ bài 3D tương tác bằng chuột trong phần Luật chơi (`#luat-choi`).
> 2. Khắc phục triệt để các lỗi/cảnh báo trong app (Prettier CRLF, TanStack inputValidator).
> 3. Loại bỏ hoàn toàn Lovable (100% Decoupling) và cấu hình Nitro build tối ưu tự động cho Vercel.
> 4. Xóa bỏ các nút bấm phụ trợ, thiết lập tự động xoay mặc định (nghỉ 1s sau tương tác thì xoay tiếp), xóa bỏ các đoạn văn bản mô tả thừa.
> 5. Sử dụng 100% ảnh mặt trước và mặt sau thẻ bài gốc nguyên bản không can thiệp chỉnh sửa; đổi bố cục đưa ảnh thẻ vào trung tâm (center) và phần miêu tả đặt ở bên dưới.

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

### 3.1. Chế Độ Xoay Tự Động Mặc Định & Tự Tiếp Tục Sau 1s
* Xóa bỏ các nút bấm `[Mặt trước]`, `[Mặt sau]`, `[Xoay tự động]`, `[Đặt lại]`.
* Thẻ bài luôn tự động xoay liên tục 360° với tốc độ êm ái (~42°/giây) bằng `requestAnimationFrame`.
* Khi người dùng tương tác (rê chuột hover, nhấp giữ chuột kéo drag hoặc dùng phím), thẻ lập tức dừng xoay để người dùng tự do điều khiển.
* Ngay sau khi người dùng ngừng tương tác đúng 1 giây (`1000ms idle timer`), thẻ tự động tiếp tục xoay mượt mà.

### 3.2. Dọn Dẹp Các Đoạn Văn Bản Thừa
* Trong `src/routes/index.tsx`, đã loại bỏ hoàn toàn 2 dòng text thừa theo yêu cầu:
  - `"Chơi bộ này, con luyện: Chọn người phù hợp với việc cần làm."`
  - `"Thẻ bài mô phỏng 3D tương tác: kéo chuột xoay 360°, rê chuột nghiêng góc phản quang, hoặc nhấp để lật nhanh hai mặt."`

---

## 4. Khôi Phục Ảnh Gốc Nguyên Bản & Đổi Bố Cục Thẻ Ở Trung Tâm

### 4.1. Ảnh Gốc Nguyên Bản 100% (Không Sửa Đổi, Không Cắt Cúp)
* Tải lại nguyên vẹn toàn bộ 6 file ảnh gốc do người dùng tải lên ban đầu từ máy chủ lưu trữ (kích thước chuẩn 665 x 1037):
  - `public/cards/card-nhansu-front.png` (Mặt trước thẻ Sale)
  - `public/cards/card-sanpham-front.png` (Mặt trước thẻ Monopoly)
  - `public/cards/card-skien-front.png` (Mặt trước thẻ Xu hướng công nghệ)
  - `public/cards/card-nghiepvu-front.png` (Mặt trước thẻ Chế tác)
  - `public/cards/card-back-xaydung.png` (Mặt sau bộ Xây dựng - Ảnh gốc nguyên vẹn)
  - `public/cards/card-back-biendong.png` (Mặt sau bộ Biến động - Ảnh gốc nguyên vẹn)
* Cập nhật `src/lib/assets.ts` ánh xạ đúng các file ảnh gốc tĩnh, độc lập hoàn toàn và hiển thị tức thì.

### 4.2. Bố Cục Đặt Thẻ Ở Trung Tâm & Miêu Tả Ở Dưới
* Cập nhật container trong `src/routes/index.tsx`: Chuyển từ dàn ngang (`flex-row`) sang căn giữa đối xứng hoàn toàn (`flex-col items-center text-center mx-auto max-w-xl`).
* Thẻ 3D nằm chính giữa khối hiển thị, ngay bên dưới là tiêu đề tên bộ thẻ, số lượng lá bài và đoạn văn bản mô tả.

---

## 5. Kết Quả Kiểm Thử Toàn Diện

1. **`npx tsc --noEmit`**: **0 errors (Pass)**.
2. **`npm run lint`**: **0 errors (Pass)**.
3. **`npm run build`**: **Build thành công 100% cả Client và Nitro Server**.
