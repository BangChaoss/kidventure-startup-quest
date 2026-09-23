import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const leadSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Vui lòng nhập họ tên")
    .max(120, "Họ tên quá dài"),
  email: z
    .string()
    .trim()
    .email("Email không hợp lệ")
    .max(255, "Email quá dài"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+\-\s().]{8,15}$/, "Số điện thoại không hợp lệ"),
  quantity: z
    .number()
    .int()
    .min(1, "Tối thiểu 1 bộ")
    .max(20, "Vui lòng liên hệ trực tiếp cho đơn trên 20 bộ"),
});

export type LeadInput = z.infer<typeof leadSchema>;

async function countLeads(): Promise<number> {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { count, error } = await supabaseAdmin
    .from("preorder_leads")
    .select("*", { count: "exact", head: true });
  if (error) return 0;
  return count ?? 0;
}

export const getPreorderCount = createServerFn({ method: "GET" }).handler(
  async () => {
    const totalLeads = await countLeads();
    return { totalLeads };
  },
);

export const submitPreorderLead = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => leadSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("preorder_leads").insert({
      full_name: data.fullName,
      email: data.email,
      phone: data.phone,
      quantity: data.quantity,
    });
    if (error) {
      console.error("preorder insert failed", error.message);
      throw new Error("Không lưu được đơn, vui lòng thử lại sau ít phút.");
    }
    const totalLeads = await countLeads();
    return { ok: true as const, totalLeads };
  });
