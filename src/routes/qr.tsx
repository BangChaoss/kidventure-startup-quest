import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import logoAsset from "@/assets/logo.png.asset.json";

// ============================================================
//  QR REDIRECT DESTINATION — đổi đường link đích tại đây
//  (chỉ cần sửa dòng bên dưới, mọi thứ khác giữ nguyên)
// ============================================================
const REDIRECT_URL = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

// Thời gian chờ trước khi chuyển hướng (mili giây)
const REDIRECT_DELAY_MS = 1000;

export const Route = createFileRoute("/qr")({
  head: () => ({
    meta: [
      { title: "Life On Board — Đang chuyển hướng…" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: QrRedirect,
});

function QrRedirect() {
  useEffect(() => {
    const t = window.setTimeout(() => {
      window.location.replace(REDIRECT_URL);
    }, REDIRECT_DELAY_MS);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-center">
      <img
        src={logoAsset.url}
        alt="Life On Board"
        className="h-28 w-auto rounded-2xl shadow-lg"
      />
      <p className="max-w-xs font-body text-sm font-medium text-muted-foreground">
        Đang chuyển hướng đến Hướng dẫn chơi Life on Board…
      </p>
      <div
        aria-label="Đang tải"
        className="h-8 w-8 animate-spin rounded-full border-2 border-muted-foreground/25 border-t-primary"
      />
    </div>
  );
}
