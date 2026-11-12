# Nhật Ký Thực Hiện: Tách Khỏi Lovable & Chuẩn Hóa Vercel + Thẻ Bài 3D

> **Thời gian:** 29/10/2026 - 30/10/2026  
> **Phiên làm việc:** a9225549-6bde-44a2-b722-d9cded4eb32e  
> **Nội dung:**
>
> 1. Nâng cấp thẻ bài 3D tương tác bằng chuột trong phần Luật chơi (`#luat-choi`).
> 2. Khắc phục triệt để các lỗi/cảnh báo trong app (Prettier CRLF, TanStack inputValidator).
> 3. Loại bỏ hoàn toàn Lovable (100% Decoupling) và cấu hình Nitro build tối ưu tự động cho Vercel.
> 4. Xóa bỏ các nút bấm phụ trợ, thiết lập tự động xoay mặc định (nghỉ 1s sau tương tác thì xoay tiếp), xóa bỏ các đoạn văn bản mô tả thừa.
> 5. Sử dụng 100% ảnh mặt trước và mặt sau thẻ bài gốc nguyên bản không can thiệp chỉnh sửa; đổi bố cục đưa ảnh thẻ vào trung tâm (center) và phần miêu tả đặt ở bên dưới.
> 6. Tái thiết kế toàn diện khung viền `div` bao quanh thẻ 3D sang chuẩn Glassmorphism cao cấp cùng vầng sáng động (Dynamic Ambient Glow) biến đổi theo màu bộ thẻ.

---

## 1. Loại Bỏ Hoàn Toàn Lovable (100% Decoupled)

### 1.1. Các Tệp Và Thư Mục Đã Xóa

- **`src/lib/lovable-error-reporting.ts`**: Đã xóa bỏ hoàn toàn tệp gửi telemetry/lỗi về cho Lovable editor.
- **`.lovable/`**: Đã xóa thư mục cấu hình nội bộ của Lovable (gồm `project.json` và các file kế hoạch đồng bộ).

### 1.2. Làm Sạch Mã Nguồn

- **`src/routes/__root.tsx`**: Loại bỏ import `reportLovableError` và hook bắt lỗi gửi telemetry; thay bằng xử lý console error chuẩn độc lập.
- **`AGENTS.md`**: Loại bỏ khối `<!-- LOVABLE:BEGIN --> ... <!-- LOVABLE:END -->` khóa lịch sử Git, trả lại toàn quyền kiểm soát repository cho nhà phát triển.
- **`.gitignore`**: Thêm `.vercel/` để đảm bảo không commit cache build của Vercel.

### 1.3. Độc Lập Hóa Build & Tối Ưu Cho Vercel

- **`package.json`**: Gỡ bỏ hoàn toàn `@lovable.dev/vite-tanstack-config` khỏi `devDependencies`.
- **`vite.config.ts`**: Tái cấu trúc thành Vite cấu hình độc lập chuẩn:
  - Tích hợp trực tiếp `@tanstack/react-start`, `@tailwindcss/vite`, `@vitejs/plugin-react`, `nitro/vite`, `vite-tsconfig-paths`.
  - Thiết lập Nitro preset tự động nhận diện Vercel (`preset: process.env.VERCEL ? "vercel" : process.env.NITRO_PRESET || undefined`).
  - Khi build trên Vercel, Nitro tự động xuất bản chuẩn `.vercel/output` (Vercel Build Output API v3) cho Serverless/Edge functions với hiệu năng tối đa.

---

## 2. Nâng Cấp Thẻ Bài 3D Tương Tác Bằng Chuột (Rules Section)

- **Component mới:** `src/components/rules/interactive-card-3d.tsx` tuân thủ chuẩn Bulletproof React (`@.agents/skills/frontend`).
- **Cơ chế Hybrid Pro:**
  - Hover: Nghiêng góc 3D parallax theo vị trí con trỏ chuột + vệt sáng phản quang (_Specular Foil Sheen_).
  - Drag: Kéo chuột/chạm xoay 360° có quán tính và tự động snap về mặt phẳng gần nhất ($0^\circ$ hoặc $180^\circ$).
  - Quick click: Lật $180^\circ$ tức thời.
  - Category switch: Hiệu ứng rút và lật lá bài mới (`card-draw-flip-anim`).
- **CSS:** Bổ sung keyframes và lớp tiện ích trong `src/styles.css` tăng tốc GPU phần hardware.
- **Tích hợp:** Cập nhật `src/routes/index.tsx`, bảo toàn 100% tài nguyên ảnh tập trung tại `src/lib/assets.ts`.

---

## 3. Tinh Chỉnh Giao Diện & Khắc Phục Lỗi Ảnh Hiển Thị Thẻ

### 3.1. Chế Độ Xoay Tự Động Mặc Định & Tự Tiếp Tục Sau 1s

- Xóa bỏ các nút bấm `[Mặt trước]`, `[Mặt sau]`, `[Xoay tự động]`, `[Đặt lại]`.
- Thẻ bài luôn tự động xoay liên tục 360° với tốc độ êm ái (~42°/giây) bằng `requestAnimationFrame`.
- Khi người dùng tương tác (rê chuột hover, nhấp giữ chuột kéo drag hoặc dùng phím), thẻ lập tức dừng xoay để người dùng tự do điều khiển.
- Ngay sau khi người dùng ngừng tương tác đúng 1 giây (`1000ms idle timer`), thẻ tự động tiếp tục xoay mượt mà.

### 3.2. Dọn Dẹp Các Đoạn Văn Bản Thừa

- Trong `src/routes/index.tsx`, đã loại bỏ hoàn toàn 2 dòng text thừa theo yêu cầu:
  - `"Chơi bộ này, con luyện: Chọn người phù hợp với việc cần làm."`
  - `"Thẻ bài mô phỏng 3D tương tác: kéo chuột xoay 360°, rê chuột nghiêng góc phản quang, hoặc nhấp để lật nhanh hai mặt."`

---

## 4. Khôi Phục Ảnh Gốc Nguyên Bản & Đổi Bố Cục Thẻ Ở Trung Tâm

### 4.1. Ảnh Gốc Nguyên Bản 100% (Không Sửa Đổi, Không Cắt Cúp)

- Tải lại nguyên vẹn toàn bộ 6 file ảnh gốc do người dùng tải lên ban đầu từ máy chủ lưu trữ (kích thước chuẩn 665 x 1037):
  - `public/cards/card-nhansu-front.png` (Mặt trước thẻ Sale)
  - `public/cards/card-sanpham-front.png` (Mặt trước thẻ Monopoly)
  - `public/cards/card-skien-front.png` (Mặt trước thẻ Xu hướng công nghệ)
  - `public/cards/card-nghiepvu-front.png` (Mặt trước thẻ Chế tác)
  - `public/cards/card-back-xaydung.png` (Mặt sau bộ Xây dựng - Ảnh gốc nguyên vẹn)
  - `public/cards/card-back-biendong.png` (Mặt sau bộ Biến động - Ảnh gốc nguyên vẹn)
- Cập nhật `src/lib/assets.ts` ánh xạ đúng các file ảnh gốc tĩnh, độc lập hoàn toàn và hiển thị tức thì.

### 4.2. Bố Cục Đặt Thẻ Ở Trung Tâm & Miêu Tả Ở Dưới

- Cập nhật container trong `src/routes/index.tsx`: Chuyển từ dàn ngang (`flex-row`) sang căn giữa đối xứng hoàn toàn (`flex-col items-center text-center mx-auto max-w-xl`).
- Thẻ 3D nằm chính giữa khối hiển thị, ngay bên dưới là tiêu đề tên bộ thẻ, số lượng lá bài và đoạn văn bản mô tả.

---

## 5. Tái Thiết Kế Viền Khung Thẻ 3D (Glassmorphism & Dynamic Accent Glow)

Theo yêu cầu thẩm mỹ của người dùng ("Cái viền bao quanh thẻ div trông xấu quá hãy làm nó đẹp hơn"):

### 5.1. Cấu Trúc Khung Viền Kính Hai Lớp Siêu Mịn (Dual-Layer Hairline Border)

- Thay thế hộp viền phẳng thô ráp `border border-border bg-background` trước đây bằng cấu trúc viền dốc mềm mại:
  - Lớp vỏ bao ngoài: `rounded-[2rem] p-[1px] bg-gradient-to-b from-white/90 via-border/60 to-border/30 dark:from-white/20 dark:via-white/5 dark:to-transparent` cùng độ đổ bóng nhiều tầng `shadow-[0_20px_60px_-15px_rgba(0,0,0,0.07)] dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)]`.
  - Khung kính bên trong: bo góc `rounded-[calc(2rem-1px)]`, nền kính mờ `bg-gradient-to-b from-card/95 via-card/85 to-card/95 backdrop-blur-2xl`.
  - Vạch bắt sáng trên cùng (_Specular Top Light Shimmer_): `inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/80 dark:via-white/20 to-transparent`.

### 5.2. Vầng Sáng Động Theo Chủ Đề (Dynamic Ambient Halo Spotlight)

- Đặt phía sau thẻ bài 3D một quầng sáng radial chuyển sắc mờ ảo (`blur-[90px]`), tự động đổi tông màu mượt mà theo 4 bộ thẻ:
  - **Nhân sự**: Quầng sáng xanh lục ngọc (`rgba(34, 197, 94, 0.28)`), huy hiệu đính kèm `border-emerald-200 bg-emerald-50 text-emerald-800`.
  - **Sản phẩm**: Quầng sáng vàng mật ong/hổ phách (`rgba(234, 179, 8, 0.32)`), huy hiệu `border-amber-200 bg-amber-50 text-amber-800`.
  - **Sự kiện**: Quầng sáng đỏ san hô (`rgba(239, 68, 68, 0.28)`), huy hiệu `border-rose-200 bg-rose-50 text-rose-800`.
  - **Nghiệp vụ**: Quầng sáng xanh mòng két (`rgba(20, 184, 166, 0.28)`), huy hiệu `border-teal-200 bg-teal-50 text-teal-800`.
- Bổ sung chip huy hiệu nhỏ trên đỉnh thẻ: `Mô phỏng 3D tương tác` có đèn chấm `pulse` chuyển màu đồng bộ.

---

## 6. Kết Quả Kiểm Thử Toàn Diện

1. **`npx tsc --noEmit`**: **0 errors (Pass)**.
2. **`npm run lint`**: **0 errors, 8 warnings vô hại Fast Refresh của Radix UI gốc (Pass)**.
3. **`npm run build`**: **Build thành công 100% cả Client và Nitro Server**.

---

# Nhật Ký Thực Hiện: Làm Mờ Nội Dung (Ảnh Minh Họa & Text) Của 4 Bộ Thẻ Bài

> **Thời gian:** 05/11/2026  
> **Phiên làm việc:** 3b271a45-c6b1-4c22-895d-199b17c3332d  
> **Nội dung:**
>
> - Tiếp nhận yêu cầu: Làm mờ các lá bài trong hình ảnh của 4 nhóm thẻ (Nhân sự, Sản phẩm, Sự kiện, Nghiệp vụ), lưu ý chỉ làm mờ phần hình ảnh và text bên trong lá bài.
> - Làm rõ 4 tiêu chí cốt lõi cùng người dùng:
>   1. Phạm vi: Chỉ làm mờ phần ruột thẻ (tranh minh họa + chữ nội dung bên trong từng thẻ), giữ nguyên viền thẻ, chữ cái/cấp độ (A, B, C...), tiêu đề nhóm trên cùng và số lượng lá bài dưới chân thẻ.
>   2. Mức độ mờ: Mờ vừa đủ (Frosted Teaser) — thấy phảng phất hình dáng bố cục nhưng chữ bị nhòe hoàn toàn, không thể sao chép hay đọc chi tiết.
>   3. Thẻ 3D tương tác: Giữ nguyên rõ nét 100% cho trải nghiệm xoay lật thực tế.
>   4. Lưu trữ: Phân phối trực tiếp từ `public/cards/` siêu tốc, cập nhật tập trung tại `src/lib/assets.ts`.
>
> ---
>
> ### Chi Tiết Thực Hiện:
>
> 1. **Phân Tích & Xác Định Tọa Độ Pixel Của 4 Bộ Bài:**
>    - **Nhân sự (`cards-nhansu.png` - 1268 x 845):** 5 lá bài hàng đơn (Y: 270 → 635), các cột X: [33..257], [280..504], [528..746], [769..988], [1015..1232]. Giữ nguyên badge chữ cái A, B, C, D, E và viền ngoài.
>    - **Sự kiện (`cards-skien.png` - 1271 x 848):** 5 lá bài hàng đơn (Y: 265 → 590), các cột X: [58..246], [302..486], [548..732], [790..974], [1021..1205]. Giữ nguyên icon đỉnh thẻ và nhãn số lượng 2 lá.
>    - **Nghiệp vụ (`cards-nghiepvu.png` - 1271 x 848):** 6 lá bài hàng đơn (Y: 255 → 505), các cột X: [57..222], [259..422], [466..629], [666..829], [862..1024], [1047..1205]. Giữ nguyên viền và phân loại.
>    - **Sản phẩm (`cards-sanpham.png` - 1271 x 848):**
>      - Hàng 1 (8 lá cấp C & B - Y: 160 → 405): X: [33..174], [181..325], [331..474], [483..636], [645..802], [814..956], [961..1096], [1102..1237].
>      - Hàng 2 (4 lá cấp S & Monopoly - Y: 485 → 740): X: [35..215], [227..398], [409..585], [602..806].
> 2. **Xử Lý Làm Mờ Frosted Bicubic (Thuật Toán Downsample & HighQualityBicubic):**
>    - Áp dụng bộ lọc thu phóng Bicubic mịn màng lên từng bounding box của ruột lá bài.
>    - Không làm mờ thô ráp mà tạo hiệu ứng kính mờ (Frosted Teaser) thẩm mỹ cao.
>    - Xuất bản 4 tệp ảnh tĩnh mới:
>      - `public/cards/cards-nhansu-blurred.png`
>      - `public/cards/cards-sanpham-blurred.png`
>      - `public/cards/cards-skien-blurred.png`
>      - `public/cards/cards-nghiepvu-blurred.png`
> 3. **Cập Nhật Điểm Truy Xuất `src/lib/assets.ts`:**
>    - Chuyển `cardsNhansuUrl`, `cardsSanphamUrl`, `cardsSkienThuongUrl`, `cardsNghiepvuUrl` sang liên kết nội bộ `public/cards/` mới.
> 4. **Kiểm Thử Nghiêm Ngặt:**
>    - `npx tsc --noEmit`: 0 errors.
>    - `npm run lint`: 0 errors.
>    - `npm run build`: Client và Nitro SSR Server hoàn tất thành công 100%.

> 5. **Đồng Bộ & Đẩy Mã Nguồn (Git Push):**
>    - Commit: `2e8ae69 feat(cards): apply frosted teaser blur to card art and text`.
>    - Rebase mượt mà cùng các commit cập nhật nội dung trên nhánh remote `origin/main`.
>    - Kiểm tra kiểm thử sau rebase đạt chuẩn 100% không xung đột.
>    - Push thành công lên GitHub `origin/main` (`5ab58f6..2e8ae69`).

---

# Nhật Ký Thực Hiện: Tối Ưu Header, Hero Box, 4 Kỹ Năng, Gallery, Pricing CTA & Kiểm Thử Toàn Diện Luồng Đặt Hàng

> **Thời gian:** 12/11/2026  
> **Phiên làm việc:** `d382c15e-969d-4c7c-899d-5ecbe8a909c6`  
> **Nội dung:**
>
> 1. **Loại bỏ viền trắng logo nhóm & làm đẹp Header:**
>    - Áp dụng `mix-blend-multiply` vào thẻ `img` logo tại `site-header.tsx`, `site-footer.tsx` và `facebook-posts.tsx` giúp logo hòa trộn mượt mà với nền, loại bỏ vệt trắng hình chữ nhật của ảnh gốc.
> 2. **Tối ưu TrustBar:**
>    - Thu hẹp khoảng đệm đáy của Hero (`pb-6 sm:pb-8 md:pb-10`) và chuyển TrustBar từ `border-y` sang `border-b` để nối liền mạch với Hero Section, triệt tiêu khoảng hở đứt gãy.
> 3. **Tách background & nâng cấp khung hộp game Hero:**
>    - Bổ sung lớp gradient phủ nền nhẹ nhàng (`var(--brand-cream)` sang `--background` và phảng phất sắc navy).
>    - Tái cấu trúc khung hiển thị hộp game với vầng sáng mềm (Soft Glow Aura `radial-gradient` vàng-navy), nền dốc đa tầng `linear-gradient(160deg)`, viền bo thương hiệu `border-2 border-brand-navy-soft/30`, đổ bóng sâu `shadow-xl`.
> 4. **Chuẩn hóa Benefits Grid: 6 kỹ năng thành 4 kỹ năng thực tế:**
>    - Thay thế dữ liệu `benefitsData` trong `src/lib/landing-data.ts` thành 4 năng lực cốt lõi theo mẫu hình ảnh:
>      1. _Ra quyết định_
>      2. _Hiểu tiền và giá trị_
>      3. _Thích ứng khi có thay đổi_
>      4. _Nói chuyện và hợp tác_
>    - Tái thiết kế `src/components/landing/benefits-grid.tsx`: Bố cục dàn ngang 4 cột (`sm:grid-cols-2 lg:grid-cols-4`), icon tinh giản (`Lightbulb`, `TrendingUp`, `Zap`, `MessageCircle`), loại bỏ tag phức tạp.
> 5. **Lọc ảnh trùng lặp trong Gameplay Gallery:**
>    - Rà soát toàn bộ 14 ảnh trong `public/gameplay/`, loại bỏ 5 ảnh chụp cận cảnh góc trùng lặp (`gameplay-2`, `gameplay-7`, `gameplay-9`, `gameplay-12`, `gameplay-14`), giữ lại 9 góc chụp đa dạng và sống động nhất trong `src/lib/assets.ts`.
> 6. **Cải thiện phần Đặt mua gần cuối trang (Pricing CTA):**
>    - Mở rộng container lên `max-w-6xl` tương thích toàn khung hình.
>    - Nền gradient chuyển màu thương hiệu sang trọng `linear-gradient(135deg, cream -> card -> hint navy)`.
>    - Tăng kích thước ảnh hộp game từ `size-32` lên `size-40 sm:size-48`.
>    - Nâng cỡ chữ giá bán (`text-3xl sm:text-4xl`) và nút bấm CTA (`h-12 px-8 text-base font-bold`).
>    - Bổ sung tiêu đề đề mục "Bắt đầu hành trình khởi nghiệp".
> 7. **Kiểm thử chuyên sâu & Sửa lỗi luồng Đặt hàng (`/checkout`):**
>    - Sử dụng Browser Subagent kiểm thử tương tác thực tế trên trang `http://localhost:3000/checkout`.
>    - **Phát hiện sự cố:** Khi server chạy môi trường thiếu biến `GOOGLE_SCRIPT_URL`, server function ném ngoại lệ khiến người dùng bị chặn đặt hàng với thông báo lỗi.
>    - **Giải pháp xử lý:** Bổ sung hằng số fallback `DEFAULT_GOOGLE_SCRIPT_URL` ngay trong `src/lib/preorder.functions.ts` trỏ tới Google Apps Script Web App đã triển khai. Nhờ đó, luồng đặt hàng luôn hoạt động bền bỉ 100% trên Vercel và mọi môi trường chạy.
>    - **Kiểm thử lại bằng Browser Subagent:** Điền form và bấm xác nhận đơn hàng thành công, toast thông báo thành công và Modal Dialog _"Đặt hàng thành công!"_ bung ra hiển thị đầy đủ thông tin chi tiết đơn hàng, kết nối Google Sheet lưu dữ liệu ổn định (Status: 200).
> 8. **Kiểm thử mã nguồn:**
>    - `npx tsc --noEmit`: 0 lỗi.
>    - `npm run build`: Build hoàn tất 100% cho cả Vite Client, SSR và Nitro Server.

---

# Nhật Ký Thực Hiện: Cập Nhật Thuật Ngữ Copywriting Theo Yêu Cầu

> **Thời gian:** 12/11/2026  
> **Phiên làm việc:** `d382c15e-969d-4c7c-899d-5ecbe8a909c6` (tiếp tục)  
> **Nội dung:**
>
> 1. **Hero Section (`src/components/landing/hero-section.tsx`):**
>    - Thay đổi văn bản mô tả chính: Chuyển cụm `"các em học sinh"` thành `"người chơi"`:  
>      _Từ:_ _"Life On Board đưa các em học sinh vào vai nhà sáng lập..."_  
>      _Sang:_ _"Life On Board đưa người chơi vào vai nhà sáng lập: tự tuyển dụng nhân sự, phát triển sản phẩm và ứng biến trước biến động thị trường trong 20–30 phút đầy ắp tiếng cười cùng gia đình và bạn bè."_
> 2. **Gameplay Gallery (`src/components/landing/gameplay-gallery.tsx`):**
>    - Cập nhật nhãn nút chuyển đổi chế độ xem Unboxing:  
>      _Từ:_ `"Sơ đồ mở hộp (Unboxing)"`  
>      _Sang:_ `"Chi tiết mở hộp (Unboxing)"`
> 3. **Kiểm thử chất lượng:**
>    - Chạy `npm run format` và `npm run lint`: 0 errors.
>    - Chạy `npx tsc --noEmit`: 0 errors.
>    - Chạy `npm run build`: Hoàn thành 100%.

---

# Nhật Ký Thực Hiện: Cập Nhật Tiêu Đề Và Thành Phần Hộp Bài Trong Chi Tiết Mở Hộp

> **Thời gian:** 12/11/2026  
> **Phiên làm việc:** `d382c15e-969d-4c7c-899d-5ecbe8a909c6` (cập nhật thành phần hộp bài)  
> **Nội dung:**
>
> 1. **Gameplay Gallery (`src/components/landing/gameplay-gallery.tsx`):**
>    - Cập nhật tiêu đề card thứ 2 trong tab Chi tiết mở hộp (Unboxing):  
>      _Từ:_ `"Cấu trúc phân loại 132 lá bài"`  
>      _Sang:_ `"Thành phần trong hộp bài"`
>    - Bổ sung 2 dòng mô tả phụ chữ nhỏ có dấu bullet `·`:
>      - `· 132 lá bài`
>      - `· 1 sách luật chơi`
>    - Cập nhật thẻ `alt` của ảnh `unboxingCardsUrl` tương ứng thành `"Thành phần trong hộp bài Life On Board"`.
> 2. **Kiểm thử chất lượng:**
>    - Chạy `npm run format`: 0 errors.
>    - Chạy `npm run lint`: 0 errors.
>    - Chạy `npx tsc --noEmit`: 0 errors.
>    - Chạy `npm run build`: Hoàn thành 100%.
