import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  ChevronRight,
  Home,
  Truck,
  CheckCircle2,
  Banknote,
  QrCode,
  ShieldCheck,
  RefreshCw,
  Minus,
  Plus,
  HelpCircle,
  Package,
} from "lucide-react";
import { SiteHeader } from "@/components/landing/site-header";
import { SiteFooter } from "@/components/landing/site-footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { submitPreorderLead } from "@/lib/preorder.functions";
import { trackLeadConversion } from "@/lib/analytics";
import { boxMockupUrl, paymentQrUrl } from "@/lib/assets";
import { bankTransferInfo } from "@/lib/landing-data";
import {
  SHIPPING_ZONES,
  DEFAULT_SHIPPING_ZONE,
  SHIPPING_PROMO,
  getShippingFee,
  formatVnd,
} from "@/lib/shipping";

const PRICE = 300_000;
const SITE_URL = "https://lifeonboard.store";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    links: [
      {
        rel: "canonical",
        href: `${SITE_URL}/checkout`,
      },
    ],
    meta: [
      {
        title: "Đặt mua bộ board game Life On Board — Đơn hàng chính hãng",
      },
      {
        name: "description",
        content:
          "Đặt mua bộ board game giáo dục khởi nghiệp Life On Board chính hãng: 132 lá bài, giao hàng toàn quốc, kiểm tra trước khi nhận (COD), đổi mới 14 ngày.",
      },
      { property: "og:site_name", content: "Life On Board" },
      { property: "og:locale", content: "vi_VN" },
      { property: "og:title", content: "Đặt mua Life On Board — Giao hàng toàn quốc" },
      {
        property: "og:description",
        content: "Đặt hàng nhanh chóng, miễn phí vận chuyển khai trương toàn quốc.",
      },
      { property: "og:url", content: `${SITE_URL}/checkout` },
      { property: "og:image", content: boxMockupUrl },
    ],
  }),
  component: CheckoutPage,
});

interface SuccessOrderData {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  quantity: number;
  shippingZoneLabel: string;
  shippingFee: number;
  totalPrice: number;
  paymentMethod: "cod" | "bank_transfer";
}

function CheckoutPage() {
  const submitLead = useServerFn(submitPreorderLead);

  const [quantity, setQuantity] = useState(1);
  const [shippingZoneId, setShippingZoneId] = useState(DEFAULT_SHIPPING_ZONE.id);
  const [paymentMethod, setPaymentMethod] = useState<"cod" | "bank_transfer">("cod");

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
  });

  const [successOrder, setSuccessOrder] = useState<SuccessOrderData | null>(null);

  const selectedZone = SHIPPING_ZONES.find((z) => z.id === shippingZoneId) ?? DEFAULT_SHIPPING_ZONE;
  const { originalFee, finalFee, isFreePromo } = getShippingFee(shippingZoneId);
  const subtotal = PRICE * quantity;
  const totalPrice = subtotal + finalFee;

  const mutation = useMutation({
    mutationFn: (input: {
      fullName: string;
      email: string;
      phone: string;
      address: string;
      quantity: number;
      paymentMethod: "cod" | "bank_transfer";
      shippingZone: string;
      shippingZoneLabel: string;
      shippingFee: number;
    }) => submitLead({ data: input }),
    onSuccess: (_result, variables) => {
      trackLeadConversion({
        value: totalPrice,
        quantity: variables.quantity,
        email: variables.email,
        phone: variables.phone,
      });

      setSuccessOrder({
        fullName: variables.fullName,
        email: variables.email,
        phone: variables.phone,
        address: variables.address,
        quantity: variables.quantity,
        shippingZoneLabel: variables.shippingZoneLabel,
        shippingFee: variables.shippingFee,
        totalPrice,
        paymentMethod: variables.paymentMethod,
      });

      toast.success("Đã ghi nhận đơn đặt hàng của bạn thành công!");
      setForm({
        fullName: "",
        email: "",
        phone: "",
        address: "",
      });
      setQuantity(1);
    },
    onError: (error: Error) => {
      let msg = error.message || "Không gửi được đơn, vui lòng kiểm tra lại kết nối.";
      try {
        const parsed = JSON.parse(error.message);
        if (Array.isArray(parsed) && parsed[0]?.message) {
          msg = parsed[0].message;
        } else if (parsed && typeof parsed === "object" && "message" in parsed) {
          msg = (parsed as { message: string }).message;
        }
      } catch {
        // Not JSON
      }
      toast.error(msg);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const fullName = form.fullName.trim();
    const phone = form.phone.trim();
    const address = form.address.trim();
    const email = form.email.trim();

    if (!fullName || !phone || !address) {
      toast.error("Vui lòng điền đầy đủ các thông tin bắt buộc (*)");
      return;
    }

    if (fullName.length < 2) {
      toast.error("Vui lòng nhập họ và tên đầy đủ (tối thiểu 2 ký tự)");
      return;
    }

    const phoneRegex = /^[0-9+\-\s().]{8,15}$/;
    if (!phoneRegex.test(phone)) {
      toast.error("Số điện thoại không hợp lệ (vui lòng nhập từ 8 đến 15 chữ số)");
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Địa chỉ email không đúng định dạng (ví dụ: ban@gmail.com)");
      return;
    }

    if (address.length < 5) {
      toast.error("Vui lòng nhập địa chỉ nhận hàng chi tiết (số nhà, tên đường, phường/xã...)");
      return;
    }

    mutation.mutate({
      fullName,
      email: email || `${phone.replace(/[^0-9]/g, "")}@lifeonboard.customer`,
      phone,
      address,
      quantity,
      paymentMethod,
      shippingZone: selectedZone.id,
      shippingZoneLabel: selectedZone.label,
      shippingFee: finalFee,
    });
  };

  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-accent/30 selection:text-foreground">
      <SiteHeader />
      <main className="py-8 sm:py-12">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-xs text-muted-foreground"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
            >
              <Home className="size-3.5" />
              <span>Trang chủ</span>
            </Link>
            <ChevronRight className="size-3 text-muted-foreground/60" />
            <span className="font-semibold text-foreground">Đặt mua</span>
          </nav>

          {/* Heading */}
          <div className="mb-8">
            <h1 className="font-heading text-2xl font-bold text-primary sm:text-3xl">
              Xác nhận đơn đặt mua Life On Board
            </h1>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Điền thông tin nhận hàng bên dưới. Chúng mình sẽ liên hệ xác nhận và giao hàng tận
              nơi.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Column: Form (7 cols) */}
            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* 1. Thông tin người nhận */}
                <div className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-4">
                  <div className="flex items-center gap-2.5 border-b border-border/60 pb-3.5">
                    <span className="flex size-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      1
                    </span>
                    <h2 className="font-heading text-base font-bold text-foreground sm:text-lg">
                      Thông tin nhận hàng
                    </h2>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="grid gap-1.5">
                      <Label htmlFor="fullName" className="text-sm font-semibold text-foreground">
                        Họ và tên người nhận <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="fullName"
                        required
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Nguyễn Văn A"
                        autoComplete="name"
                        className="h-11 text-sm"
                      />
                    </div>

                    <div className="grid gap-1.5">
                      <Label htmlFor="phone" className="text-sm font-semibold text-foreground">
                        Số điện thoại <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="0912 345 678"
                        autoComplete="tel"
                        className="h-11 text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid gap-1.5">
                    <Label htmlFor="email" className="text-sm font-semibold text-foreground">
                      Địa chỉ Email{" "}
                      <span className="text-muted-foreground text-xs">
                        (nhận thông báo mã vận đơn)
                      </span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="email@vidu.vn (không bắt buộc)"
                      autoComplete="email"
                      className="h-11 text-sm"
                    />
                  </div>

                  <div className="grid gap-1.5">
                    <Label htmlFor="address" className="text-sm font-semibold text-foreground">
                      Địa chỉ nhận hàng chi tiết <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="address"
                      required
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="Số nhà, ngõ/ngách, tên đường, phường/xã, quận/huyện, tỉnh/TP"
                      autoComplete="street-address"
                      className="h-11 text-sm"
                    />
                  </div>
                </div>

                {/* 2. Chọn khu vực giao hàng & Tính phí ship */}
                <div className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-4">
                  <div className="flex items-center gap-2.5 border-b border-border/60 pb-3.5">
                    <span className="flex size-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      2
                    </span>
                    <h2 className="font-heading text-base font-bold text-foreground sm:text-lg">
                      Khu vực giao hàng & Phí ship
                    </h2>
                  </div>

                  {/* Promo notice without icon */}
                  {isFreePromo && (
                    <div className="rounded-xl border border-primary/20 bg-primary/5 p-3.5 text-xs sm:text-sm text-primary font-semibold leading-relaxed">
                      {SHIPPING_PROMO.label}
                    </div>
                  )}

                  <div className="grid gap-3">
                    {SHIPPING_ZONES.map((zone) => {
                      const isSelected = zone.id === shippingZoneId;
                      return (
                        <label
                          key={zone.id}
                          className={`flex items-start justify-between gap-3 rounded-xl border p-4 cursor-pointer transition-all ${
                            isSelected
                              ? "border-primary bg-primary/5 ring-1 ring-primary/40 shadow-xs"
                              : "border-border/70 bg-background/60 hover:border-border"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <input
                              type="radio"
                              name="shippingZone"
                              value={zone.id}
                              checked={isSelected}
                              onChange={() => setShippingZoneId(zone.id)}
                              className="mt-1 size-4 text-primary focus:ring-primary"
                            />
                            <div>
                              <p className="text-sm font-bold text-foreground sm:text-base">
                                {zone.label}
                              </p>
                              {zone.description && (
                                <p className="mt-1 text-xs text-muted-foreground leading-relaxed">
                                  {zone.description}
                                </p>
                              )}
                            </div>
                          </div>

                          <div className="text-right shrink-0">
                            {isFreePromo ? (
                              <div>
                                <span className="text-xs text-muted-foreground line-through block">
                                  {formatVnd(zone.fee)}
                                </span>
                                <span className="text-sm font-bold text-emerald-600">Miễn phí</span>
                              </div>
                            ) : (
                              <span className="text-sm font-bold text-foreground">
                                {formatVnd(zone.fee)}
                              </span>
                            )}
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* 3. Phương thức thanh toán */}
                <div className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-4">
                  <div className="flex items-center gap-2.5 border-b border-border/60 pb-3.5">
                    <span className="flex size-6 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                      3
                    </span>
                    <h2 className="font-heading text-base font-bold text-foreground sm:text-lg">
                      Hình thức thanh toán
                    </h2>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <label
                      className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-all ${
                        paymentMethod === "cod"
                          ? "border-primary bg-primary/5 ring-1 ring-primary/40 shadow-xs"
                          : "border-border/70 bg-background/60 hover:border-border"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={paymentMethod === "cod"}
                        onChange={() => setPaymentMethod("cod")}
                        className="mt-1 size-4 text-primary focus:ring-primary"
                      />
                      <div className="flex items-start gap-2.5">
                        <Banknote className="size-5 text-primary shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-bold text-foreground">COD (Tiền mặt)</p>
                          <p className="text-xs text-muted-foreground mt-1 leading-normal">
                            Kiểm tra hàng trước, thanh toán khi nhận
                          </p>
                        </div>
                      </div>
                    </label>

                    <label
                      className={`flex items-start gap-3 rounded-xl border p-4 cursor-pointer transition-all ${
                        paymentMethod === "bank_transfer"
                          ? "border-primary bg-primary/5 ring-1 ring-primary/40 shadow-xs"
                          : "border-border/70 bg-background/60 hover:border-border"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="bank_transfer"
                        checked={paymentMethod === "bank_transfer"}
                        onChange={() => setPaymentMethod("bank_transfer")}
                        className="mt-1 size-4 text-primary focus:ring-primary"
                      />
                      <div className="flex items-start gap-2.5">
                        <QrCode className="size-5 text-primary shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-bold text-foreground">Chuyển khoản QR</p>
                          <p className="text-xs text-muted-foreground mt-1 leading-normal">
                            Techcombank — Ưu tiên xuất kho gửi sớm
                          </p>
                        </div>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Submit button on mobile */}
                <div className="block lg:hidden">
                  <Button
                    type="submit"
                    disabled={mutation.isPending}
                    size="default"
                    className="h-12 w-full bg-accent text-sm sm:text-base font-bold text-accent-foreground shadow-sm hover:bg-accent/90"
                  >
                    {mutation.isPending
                      ? "Đang xử lý đơn…"
                      : `Xác nhận đặt hàng — ${formatVnd(totalPrice)}`}
                  </Button>
                </div>
              </form>
            </div>

            {/* Right Column: Order Summary (5 cols) */}
            <div className="lg:col-span-5">
              <div className="sticky top-20 rounded-2xl border border-border/80 bg-card p-5 sm:p-6 shadow-xs space-y-5">
                <h2 className="font-heading text-base font-bold text-foreground sm:text-lg border-b border-border/60 pb-3">
                  Tóm tắt đơn hàng
                </h2>

                {/* Product preview */}
                <div className="flex items-center gap-3.5">
                  <img
                    src={boxMockupUrl}
                    alt="Hộp board game Life On Board"
                    className="size-20 shrink-0 rounded-xl border border-border/60 object-contain p-1 bg-background"
                  />
                  <div className="min-w-0 flex-1">
                    <h3 className="font-heading text-sm font-bold text-foreground">
                      Life On Board — Bản tiêu chuẩn
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      132 lá bài · 3–6 người chơi · 11+ tuổi
                    </p>
                    <p className="font-heading text-sm font-bold text-primary mt-1">
                      {formatVnd(PRICE)} / bộ
                    </p>
                  </div>
                </div>

                {/* Quantity selector */}
                <div className="flex items-center justify-between border-y border-border/60 py-3.5">
                  <span className="text-sm font-semibold text-foreground">Số lượng</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Giảm số lượng"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      className="flex size-8 items-center justify-center rounded-lg border border-border/80 bg-background text-foreground transition-colors hover:bg-muted disabled:opacity-40"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-foreground">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Tăng số lượng"
                      onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                      disabled={quantity >= 20}
                      className="flex size-8 items-center justify-center rounded-lg border border-border/80 bg-background text-foreground transition-colors hover:bg-muted disabled:opacity-40"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                </div>

                {/* Calculation breakdown */}
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Tạm tính ({quantity} bộ)</span>
                    <span className="font-semibold text-foreground">{formatVnd(subtotal)}</span>
                  </div>

                  <div className="flex justify-between text-muted-foreground">
                    <span>Phí vận chuyển ({selectedZone.label})</span>
                    {isFreePromo ? (
                      <span className="font-semibold text-emerald-600">
                        <span className="line-through text-muted-foreground mr-1.5">
                          {formatVnd(originalFee)}
                        </span>
                        Miễn phí
                      </span>
                    ) : (
                      <span className="font-semibold text-foreground">{formatVnd(finalFee)}</span>
                    )}
                  </div>

                  <div className="border-t border-border/60 pt-3 flex items-baseline justify-between">
                    <span className="font-bold text-foreground text-sm sm:text-base">
                      Tổng thanh toán
                    </span>
                    <span className="font-heading text-xl font-extrabold text-primary">
                      {formatVnd(totalPrice)}
                    </span>
                  </div>
                </div>

                {/* Submit button on desktop */}
                <div className="hidden lg:block pt-2">
                  <Button
                    type="button"
                    onClick={handleSubmit}
                    disabled={mutation.isPending}
                    size="default"
                    className="h-12 w-full bg-accent text-sm sm:text-base font-bold text-accent-foreground shadow-sm hover:bg-accent/90"
                  >
                    {mutation.isPending
                      ? "Đang xử lý đơn…"
                      : `Xác nhận đặt hàng — ${formatVnd(totalPrice)}`}
                  </Button>
                </div>

                {/* Trust mini badges */}
                <div className="border-t border-border/60 pt-4 space-y-2.5 text-xs sm:text-sm text-muted-foreground font-medium">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="size-4 text-emerald-600 shrink-0" />
                    <span>Kiểm tra hàng trước khi thanh toán (COD)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <RefreshCw className="size-4 text-primary shrink-0" />
                    <span>Đổi mới 1-đổi-1 trong 14 ngày nếu có lỗi</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Package className="size-4 text-amber-600 shrink-0" />
                    <span>Đóng gói chống sốc đa lớp, an toàn khi vận chuyển</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Success Dialog */}
      <Dialog
        open={successOrder !== null}
        onOpenChange={(open) => {
          if (!open) setSuccessOrder(null);
        }}
      >
        <DialogContent className="max-w-md p-5 sm:p-6 max-h-[90vh] overflow-y-auto">
          <DialogHeader className="text-center sm:text-center items-center">
            <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="size-7" />
            </div>
            <DialogTitle className="mt-2 font-heading text-xl font-bold text-foreground">
              Đặt hàng thành công!
            </DialogTitle>
            <DialogDescription className="mt-1 text-xs text-muted-foreground">
              Cảm ơn bạn đã đồng hành cùng Life On Board. Đơn hàng của bạn đã được tiếp nhận.
            </DialogDescription>
          </DialogHeader>

          {successOrder && (
            <div className="mt-4 space-y-4">
              <div className="rounded-xl border border-border bg-muted/30 p-3.5 text-xs space-y-2">
                <div className="flex justify-between items-center border-b border-border/60 pb-2 font-semibold">
                  <span className="text-muted-foreground">Phương thức:</span>
                  <span className="text-primary">
                    {successOrder.paymentMethod === "bank_transfer"
                      ? "Chuyển khoản QR"
                      : "Thanh toán COD"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Người nhận:</span>
                  <span className="font-semibold text-foreground">{successOrder.fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Số điện thoại:</span>
                  <span className="font-semibold text-foreground">{successOrder.phone}</span>
                </div>
                <div className="flex justify-between items-start gap-2">
                  <span className="text-muted-foreground shrink-0">Địa chỉ:</span>
                  <span className="font-medium text-foreground text-right break-words">
                    {successOrder.address}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Khu vực:</span>
                  <span className="font-medium text-foreground">
                    {successOrder.shippingZoneLabel}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Số lượng:</span>
                  <span className="font-semibold text-foreground">{successOrder.quantity} bộ</span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-border/60 font-semibold">
                  <span className="text-muted-foreground">Tổng thanh toán:</span>
                  <span className="font-heading text-base font-bold text-primary">
                    {formatVnd(successOrder.totalPrice)}
                  </span>
                </div>
              </div>

              {/* Bank Transfer QR section if selected */}
              {successOrder.paymentMethod === "bank_transfer" && (
                <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-center space-y-2.5">
                  <p className="text-xs font-bold text-primary">Quét mã QR Techcombank</p>
                  <div className="flex justify-center">
                    <img
                      src={paymentQrUrl}
                      alt="Mã QR chuyển khoản Techcombank"
                      className="size-48 rounded-lg border border-border object-contain bg-white p-1"
                    />
                  </div>
                  <div className="rounded-lg bg-background/90 p-2.5 text-left text-[11px] space-y-1 border border-border/60">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Ngân hàng:</span>
                      <span className="font-bold text-foreground">{bankTransferInfo.bankName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Số tài khoản:</span>
                      <span className="font-bold text-foreground font-mono">
                        {bankTransferInfo.accountNumber}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Chủ tài khoản:</span>
                      <span className="font-bold text-foreground">
                        {bankTransferInfo.accountName}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Nội dung CK:</span>
                      <span className="font-bold text-primary font-mono">
                        {bankTransferInfo.getTransferNote(
                          successOrder.phone,
                          successOrder.quantity,
                        )}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <Button asChild variant="outline" size="sm" className="w-full text-xs">
                  <Link to="/">Về trang chủ</Link>
                </Button>
                <Button
                  asChild
                  size="sm"
                  className="w-full bg-primary text-xs text-primary-foreground hover:bg-primary/90"
                >
                  <a
                    href="https://www.facebook.com/profile.php?id=61594480525065"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Tham gia cộng đồng
                  </a>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      <SiteFooter />
    </div>
  );
}
