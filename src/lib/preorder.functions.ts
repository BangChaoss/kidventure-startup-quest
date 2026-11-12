import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const leadSchema = z.object({
  fullName: z.string().trim().min(2, "Vui lòng nhập họ tên").max(120, "Họ tên quá dài"),
  email: z.string().trim().email("Email không hợp lệ").max(255, "Email quá dài"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s().]{8,15}$/, "Số điện thoại không hợp lệ"),
  address: z
    .string()
    .trim()
    .min(5, "Vui lòng nhập địa chỉ nhận hàng chi tiết")
    .max(255, "Địa chỉ quá dài"),
  quantity: z
    .number()
    .int()
    .min(1, "Tối thiểu 1 bộ")
    .max(20, "Vui lòng liên hệ trực tiếp cho đơn trên 20 bộ"),
  paymentMethod: z.enum(["cod", "bank_transfer"]).default("cod"),
  shippingZone: z.string().optional(),
  shippingZoneLabel: z.string().optional(),
  shippingFee: z.number().optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

// ---------------------------------------------------------------------------
// Đếm số đơn từ Supabase (fail-safe: trả về 0 nếu chưa cấu hình hoặc lỗi)
// ---------------------------------------------------------------------------
async function countLeads(): Promise<number> {
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { count, error } = await supabaseAdmin
      .from("preorder_leads")
      .select("*", { count: "exact", head: true });
    if (error) return 0;
    return count ?? 0;
  } catch {
    // Supabase chưa cấu hình (thiếu SUPABASE_SERVICE_ROLE_KEY), trả về 0 an toàn
    return 0;
  }
}

export const getPreorderCount = createServerFn({ method: "GET" }).handler(async () => {
  const totalLeads = await countLeads();
  return { totalLeads };
});

// URL Google Apps Script Web App mặc định để lưu đơn hàng vào Google Sheet
const DEFAULT_GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxX3w1G1lJadiXNp892kitL4ypP1xlGV-bUOdJzrR5jcIPNvNbFlQJWvB9b3TV44XQu/exec";

// ---------------------------------------------------------------------------
// Ghi dữ liệu vào Google Sheet qua Google Apps Script Web App
// - Gọi từ server-side (Node.js runtime trên Vercel) → 100% không bị CORS
// - URL Web App ưu tiên lấy từ GOOGLE_SCRIPT_URL env var, fallback sang URL mặc định
// ---------------------------------------------------------------------------
async function appendToSheet(data: LeadInput): Promise<void> {
  const scriptUrl = process.env["GOOGLE_SCRIPT_URL"] || DEFAULT_GOOGLE_SCRIPT_URL;
  if (!scriptUrl) {
    console.error("sheets sync skipped: missing GOOGLE_SCRIPT_URL env var");
    throw new Error("Hệ thống chưa cấu hình kết nối Google Sheet (GOOGLE_SCRIPT_URL).");
  }

  const payload = {
    createdAt: new Date().toLocaleString("vi-VN", {
      timeZone: "Asia/Ho_Chi_Minh",
    }),
    fullName: data.fullName,
    email: data.email,
    phone: data.phone,
    quantity: data.quantity,
    address: data.address,
    paymentMethod:
      data.paymentMethod === "bank_transfer" ? "Chuyển khoản QR" : "COD (Nhận hàng thanh toán)",
    shippingZone: data.shippingZoneLabel || data.shippingZone || "",
    shippingFee: data.shippingFee ?? 0,
  };

  const res = await fetch(scriptUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    // Google Apps Script trả về 302 redirect tới URL cuối cùng; cần follow
    redirect: "follow",
  });

  if (!res.ok) {
    const body = await res.text();
    console.error(`sheets append failed [${res.status}]: ${body}`);
    throw new Error("Không thể ghi dữ liệu vào Google Sheet.");
  }

  // Google Apps Script luôn trả về 200, nhưng body có thể chứa status error
  const result = await res.json().catch(() => null);
  if (result && result.status === "error") {
    console.error("Google Apps Script error:", result.message);
    throw new Error(result.message || "Lỗi từ Google Apps Script.");
  }
}

// ---------------------------------------------------------------------------
// Server function chính: tiếp nhận form, ghi Sheet + Supabase (fail-safe)
// ---------------------------------------------------------------------------
export const submitPreorderLead = createServerFn({ method: "POST" })
  .validator((data: unknown) => leadSchema.parse(data))
  .handler(async ({ data }) => {
    // 1. Ghi vào Google Sheet (bắt buộc thành công, đây là nguồn dữ liệu chính)
    await appendToSheet(data);

    // 2. Lưu bản sao vào Supabase (fail-safe: không làm crash đơn hàng nếu lỗi)
    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("preorder_leads").insert({
        full_name: data.fullName,
        email: data.email,
        phone: data.phone,
        address: data.address,
        quantity: data.quantity,
      });
      if (error) {
        console.warn("preorder supabase backup failed (non-fatal):", error.message);
      }
    } catch (e) {
      // Supabase chưa cấu hình hoặc lỗi kết nối — chỉ ghi log, không chặn đơn
      console.warn("preorder supabase backup skipped (non-fatal):", e);
    }

    const totalLeads = await countLeads();
    return { ok: true as const, totalLeads };
  });
