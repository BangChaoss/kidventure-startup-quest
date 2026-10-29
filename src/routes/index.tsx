import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";
import {
  Users,
  Clock,
  Layers,
  Lightbulb,
  TrendingUp,
  Zap,
  Handshake,
  CalendarCheck,
  ScrollText,
  CheckCircle2,
  PhoneCall,
  Truck,
  RefreshCw,
} from "lucide-react";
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
import { trackLeadConversion, trackInitiateCheckout } from "@/lib/analytics";
import {
  boxMockupUrl,
  cardsNhansuUrl,
  cardsNghiepvuUrl,
  cardsSanphamUrl,
  cardsSkienThuongUrl,
  cardNhansuFrontUrl,
  cardSanphamFrontUrl,
  cardSkienFrontUrl,
  cardNghiepvuFrontUrl,
  cardBackXaydungUrl,
  cardBackBiendongUrl,
  logoUrl,
} from "@/lib/assets";

const PRICE = 300_000;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Life On Board — Board game khởi nghiệp cho học sinh",
      },
      {
        name: "description",
        content:
          "Life On Board là board game giáo dục khởi nghiệp cho học sinh: tuyển nhân sự, ra sản phẩm, vượt biến động thị trường trong 20–30 phút. Đặt mua ngay hôm nay.",
      },
      {
        property: "og:title",
        content: "Life On Board — Board game khởi nghiệp cho học sinh",
      },
      {
        property: "og:description",
        content:
          "3–6 người chơi · 11+ tuổi · 20–30 phút · 132 lá bài. Đã chính thức mở bán trên toàn quốc.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image", content: boxMockupUrl },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: boxMockupUrl },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <Preorder />
      </main>
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <img src={logoUrl} alt="Logo Life On Board" className="h-10 w-auto" />
          <span className="font-heading text-sm font-extrabold uppercase tracking-wide text-primary sm:text-base">
            Life On Board
          </span>
        </a>
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          <a href="#luat-choi" className="transition-colors hover:text-foreground">
            Luật chơi
          </a>
        </nav>
        <Button asChild className="bg-accent font-semibold text-accent-foreground hover:bg-accent/90">
          <a href="#dat-mua" onClick={() => trackInitiateCheckout("header_cta")}>
            Đặt mua ngay
          </a>
        </Button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
        <div>
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Board game giáo dục khởi nghiệp
          </p>
          <h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight text-primary sm:text-5xl">
            Ván bài đầu tiên về khởi nghiệp của con
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            Life On Board đưa học sinh vào vai nhà sáng lập: tuyển nhân sự,
            phát triển sản phẩm và vượt qua biến động thị trường — trong một ván
            chơi 20–30 phút cùng gia đình hoặc bạn bè.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: Users, label: "3–6 người chơi" },
              { icon: CalendarCheck, label: "11+ tuổi" },
              { icon: Clock, label: "20–30 phút" },
              { icon: Layers, label: "132 lá bài" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-1.5 rounded-xl border border-border bg-card px-3 py-3 text-center"
              >
                <Icon className="h-4 w-4 text-accent-foreground/70" aria-hidden />
                <dt className="sr-only">{label}</dt>
                <dd className="text-xs font-semibold text-foreground sm:text-sm">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-accent text-base font-bold text-accent-foreground hover:bg-accent/90">
              <a href="#dat-mua" onClick={() => trackInitiateCheckout("hero_cta")}>
                Đặt mua ngay
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary/30 text-base font-semibold text-primary hover:bg-secondary">
              <a href="#luat-choi">Xem luật chơi</a>
            </Button>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            Đã mở bán chính thức. Kiểm tra hàng và thanh toán khi nhận hàng (COD).
          </p>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-6 -z-10 rounded-4xl bg-secondary" aria-hidden />
          <img
            src={boxMockupUrl}
            alt="Hộp board game Life On Board"
            className="w-full rounded-2xl object-contain drop-shadow-xl"
          />
        </div>
      </div>
    </section>
  );
}

const cardGroups = [
  {
    image: cardsNhansuUrl,
    front: cardNhansuFrontUrl,
    back: cardBackXaydungUrl,
    name: "Nhân sự",
    count: "54 lá · 5 loại nhân viên",
    description:
      "Thẻ nhân viên: Sale, Coder, thực tập sinh… Chọn đúng người cho đúng việc, doanh thu tăng nhanh hơn.",
    practice: "Chọn người phù hợp với việc cần làm.",
    accent: "text-brand-green",
  },
  {
    image: cardsSanphamUrl,
    front: cardSanphamFrontUrl,
    back: cardBackXaydungUrl,
    name: "Sản phẩm",
    count: "38 lá · 13 dòng sản phẩm",
    description:
      "Thẻ sản phẩm: từ quán cà phê đến ứng dụng AI. Sản phẩm càng giá trị thì càng cần vốn và kế hoạch để bán được.",
    practice: "Hiểu sản phẩm giá trị cao cần chuẩn bị gì.",
    accent: "text-brand-yellow",
  },
  {
    image: cardsSkienThuongUrl,
    front: cardSkienFrontUrl,
    back: cardBackBiendongUrl,
    name: "Sự kiện",
    count: "20 lá · 10 thường + 10 đặc biệt",
    description:
      "Thẻ bất ngờ: Black Friday, khủng hoảng, cơn sốt công nghệ… Kế hoạch cũ có thể phải thay đổi ngay lập tức.",
    practice: "Bình tĩnh điều chỉnh kế hoạch khi có thay đổi.",
    accent: "text-brand-red",
  },
  {
    image: cardsNghiepvuUrl,
    front: cardNghiepvuFrontUrl,
    back: cardBackBiendongUrl,
    name: "Nghiệp vụ",
    count: "20 lá · 6 loại thẻ",
    description:
      "Thẻ hành động: tuyển người, chế tác, hợp tác… hoặc sao chép ý tưởng của đối thủ (Copycats).",
    practice: "Suy nghĩ nước đi trước và đoán phản ứng của người chơi khác.",
    accent: "text-brand-green",
  },
];

const skills = [
  {
    icon: Lightbulb,
    title: "Ra quyết định",
    text: "Mỗi lượt chơi phải chọn: tuyển người hay giữ tiền, mở rộng hay chờ — và chấp nhận kết quả lựa chọn của mình.",
  },
  {
    icon: TrendingUp,
    title: "Hiểu tiền và giá trị",
    text: "Sản phẩm tốt, người bán giỏi thì doanh thu cao — con nhìn thấy điều đó ngay trên bàn chơi.",
  },
  {
    icon: Zap,
    title: "Thích ứng khi có thay đổi",
    text: "Thẻ Sự kiện đến bất ngờ: kế hoạch phải điều chỉnh, nhưng không bỏ cuộc.",
  },
  {
    icon: Handshake,
    title: "Nói chuyện và hợp tác",
    text: "Thẻ Hợp tác và Copycats khiến con phải thương lượng, thuyết phục bạn cùng chơi.",
  },
];

type FaceMode = "auto" | "front" | "back";

function Features() {
  const [activeGroup, setActiveGroup] = useState(0);
  const [faceMode, setFaceMode] = useState<FaceMode>("auto");
  const group = cardGroups[activeGroup] ?? cardGroups[0]!;

  function selectGroup(index: number) {
    setActiveGroup(index);
    setFaceMode("auto");
  }

  return (
    <section id="luat-choi" className="relative scroll-mt-16 border-y border-border bg-card">
      <span id="cach-choi" className="sr-only scroll-mt-16" aria-hidden />
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-20">
        <div className="max-w-2xl">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-muted-foreground">
            Luật chơi
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold text-primary sm:text-4xl">
            Bốn bộ bài, một thị trường sống động
          </h2>
          </div>
          <p className="mt-4 text-muted-foreground">
            Mỗi người chơi xây dựng doanh nghiệp của riêng mình thông qua bốn bộ bài: Nhân sự, Sản phẩm, Sự kiện và Nghiệp vụ.
            <br></br>
            <br></br>

Bạn cần lựa chọn nhân sự phù hợp, phát triển sản phẩm, tận dụng cơ hội và ứng phó với những thay đổi bất ngờ. Không chỉ là việc sở hữu những lá bài có giá trị, điều quan trọng còn nằm ở cách bạn kết hợp và sử dụng chúng.
<br></br><br></br>
Cuối ván, người chơi có doanh thu cao nhất giành chiến thắng. Trên hành trình ấy, mỗi người sẽ có một chiến lược riêng và không phải quyết định nào cũng mang lại kết quả như mong đợi.

          </p>
        

        <p className="mt-8 text-sm font-semibold text-foreground">
          Bấm vào một bộ thẻ để xem thẻ mẫu xoay 3D mặt trước và mặt sau bên dưới.
        </p>
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cardGroups.map((g, index) => (
            <button
              key={g.name}
              type="button"
              onClick={() => selectGroup(index)}
              aria-pressed={index === activeGroup}
              className={`flex flex-col overflow-hidden rounded-2xl border bg-background text-left shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${index === activeGroup ? "border-ring ring-2 ring-ring" : "border-border"}`}
            >
              <img
                src={g.image}
                alt={`Thẻ bài ${g.name} trong Life On Board`}
                className="aspect-[3/2] w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-heading text-lg font-bold text-primary">
                  {g.name}
                </h3>
                <span className={`mt-0.5 text-xs font-semibold ${g.accent}`}>
                  {g.count}
                </span>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {g.description}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-center gap-8 md:flex-row md:gap-12">
            <div className="card-3d-scene shrink-0">
              <div
                className={`card-3d relative aspect-[7/10] w-52 cursor-pointer select-none sm:w-60 ${faceMode === "auto" ? "card-3d-spin" : ""}`}
                style={
                  faceMode === "front"
                    ? { transform: "rotateY(0deg)" }
                    : faceMode === "back"
                      ? { transform: "rotateY(180deg)" }
                      : undefined
                }
                onClick={() => setFaceMode(faceMode === "auto" ? "front" : "auto")}
                title="Bấm để dừng hoặc xoay tiếp"
              >
                <div className="card-3d-face absolute inset-0">
                  <img
                    src={group.front}
                    alt={`Mặt trước thẻ mẫu bộ ${group.name}`}
                    className="h-full w-full rounded-xl object-cover shadow-lg"
                    draggable={false}
                  />
                </div>
                <div className="card-3d-face card-3d-face-back absolute inset-0">
                  <img
                    src={group.back}
                    alt={`Mặt sau thẻ bộ ${group.name}`}
                    className="h-full w-full rounded-xl object-cover shadow-lg"
                    draggable={false}
                  />
                </div>
              </div>
            </div>
            <div className="text-center md:text-left">
              <h3 className="font-heading text-2xl font-extrabold text-primary">
                Thẻ mẫu — {group.name}
              </h3>
              <span className={`mt-1 inline-block text-sm font-semibold ${group.accent}`}>
                {group.count}
              </span>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {group.description}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                <span className="font-semibold text-foreground">Chơi bộ này, con luyện:</span>{" "}
                {group.practice}
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
                <Button
                  type="button"
                  size="sm"
                  variant={faceMode === "front" ? "default" : "outline"}
                  className={faceMode === "front" ? "bg-accent font-semibold text-accent-foreground hover:bg-accent/90" : ""}
                  onClick={() => setFaceMode("front")}
                >
                  Mặt trước
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={faceMode === "back" ? "default" : "outline"}
                  className={faceMode === "back" ? "bg-accent font-semibold text-accent-foreground hover:bg-accent/90" : ""}
                  onClick={() => setFaceMode("back")}
                >
                  Mặt sau
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant={faceMode === "auto" ? "default" : "outline"}
                  className={faceMode === "auto" ? "bg-accent font-semibold text-accent-foreground hover:bg-accent/90" : ""}
                  onClick={() => setFaceMode("auto")}
                >
                  <RefreshCw className="mr-1 h-4 w-4" aria-hidden />
                  Xoay tự động
                </Button>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Thẻ xoay tự động — bấm vào thẻ để dừng, bấm lần nữa để xoay tiếp.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14">
          <h3 className="font-heading text-2xl font-bold text-primary">
            Con luyện được gì qua mỗi ván?
          </h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-border bg-background p-5"
              >
                <Icon className="h-6 w-6 text-accent-foreground" aria-hidden />
                <h4 className="mt-3 font-heading text-base font-bold text-primary">
                  {title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <aside className="mt-12 rounded-2xl border border-border bg-secondary/60 p-5">
          <div className="flex items-start gap-3">
            <ScrollText className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" aria-hidden />
            <p className="text-sm leading-relaxed text-muted-foreground">
              <span className="font-semibold text-foreground">Về lợi ích giáo dục:</span>{" "}
              các nghiên cứu gần đây (Thái Lan 2023, Indonesia 2023, tổng quan hệ
              thống 2020) cho thấy board game hỗ trợ tích cực kỹ năng kinh tế và
              khởi nghiệp. Phần lớn nghiên cứu thực hiện trên sinh viên nên với học
              sinh, hãy xem Life On Board là công cụ bổ trợ bên cạnh trải
              nghiệm thực tế, không thay thế.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Preorder() {
  const submitLead = useServerFn(submitPreorderLead);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    quantity: "1",
  });
  const [successOrder, setSuccessOrder] = useState<{
    fullName: string;
    email: string;
    phone: string;
    address: string;
    quantity: number;
    totalPrice: number;
  } | null>(null);

  const mutation = useMutation({
    mutationFn: (input: {
      fullName: string;
      email: string;
      phone: string;
      address: string;
      quantity: number;
    }) => submitLead({ data: input }),
    onSuccess: (_result, variables) => {
      const unitPrice = PRICE;
      const totalPrice = unitPrice * variables.quantity;

      // 1. Bắn sự kiện chuyển đổi sang GA4 và Meta Pixel
      trackLeadConversion({
        value: totalPrice,
        quantity: variables.quantity,
        email: variables.email,
        phone: variables.phone,
      });

      // 2. Kích hoạt Popup chúc mừng & chi tiết đơn
      setSuccessOrder({
        fullName: variables.fullName,
        email: variables.email,
        phone: variables.phone,
        address: variables.address,
        quantity: variables.quantity,
        totalPrice,
      });

      toast.success(
        `Đã ghi nhận đơn đặt hàng của bạn! Chúng tôi sẽ liên hệ qua điện thoại/email để xác nhận và giao hàng.`,
      );
      setForm({ fullName: "", email: "", phone: "", address: "", quantity: "1" });
    },
    onError: (error: Error) => {
      toast.error(error.message || "Không gửi được đơn, vui lòng thử lại.");
    },
  });

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const quantity = Number(form.quantity);
    mutation.mutate({
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      address: form.address,
      quantity: Number.isFinite(quantity) ? quantity : 1,
    });
  }

  return (
    <section id="dat-mua" className="relative scroll-mt-12 bg-primary text-primary-foreground">
      <span id="pre-order" className="sr-only" aria-hidden />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
        <div>
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-primary-foreground/70">
            Đặt mua sản phẩm
          </p>
          <h2 className="mt-3 font-heading text-3xl font-extrabold sm:text-4xl">
            Sở hữu Life On Board ngay hôm nay
          </h2>

          <div className="mt-8 flex flex-wrap items-end gap-x-4 gap-y-2">
            <span className="font-heading text-5xl font-extrabold tracking-tight">
              {PRICE.toLocaleString("vi-VN")}đ
            </span>
            <span className="text-sm text-primary-foreground/70">/ bộ</span>
          </div>

          <ul className="mt-6 space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <Truck className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden />
              <span>
                Giao hàng toàn quốc — Đồng kiểm tra hàng trước khi thanh toán (COD).
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CalendarCheck className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden />
              <span>
                Đã chính thức mở bán — Sẵn sàng đóng gói và chuyển phát tới bạn.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ScrollText className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" aria-hidden />
              <span>
                Chưa thu phí trực tuyến ở bước này: sau khi gửi form, chúng tôi sẽ liên
                hệ qua điện thoại hoặc Zalo để xác nhận địa chỉ và lịch giao hàng.
              </span>
            </li>
          </ul>

          <div className="mt-8 rounded-2xl border border-primary-foreground/15 bg-primary-foreground/5 p-5 text-sm leading-relaxed text-primary-foreground/80">
            <p className="font-heading font-bold text-primary-foreground">
              Bộ sản phẩm gồm
            </p>
            <p className="mt-2">
              Hộp game Life On Board · 132 lá bài (Nhân sự, Sản phẩm, Sự kiện,
              Nghiệp vụ) · bản luật chơi tiếng Việt.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="h-fit rounded-3xl bg-card p-6 text-card-foreground shadow-lg sm:p-8"
        >
          <h3 className="font-heading text-xl font-bold text-primary">
            Thông tin đặt hàng
          </h3>
          <div className="mt-5 grid gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="fullName">Họ tên phụ huynh</Label>
              <Input
                id="fullName"
                required
                minLength={2}
                maxLength={120}
                value={form.fullName}
                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                placeholder="Nguyễn Văn A"
                autoComplete="name"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                required
                maxLength={255}
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="ban@vidu.vn"
                autoComplete="email"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="phone">Số điện thoại</Label>
              <Input
                id="phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="09xx xxx xxx"
                autoComplete="tel"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="address">Địa chỉ nhận hàng</Label>
              <Input
                id="address"
                required
                minLength={5}
                maxLength={255}
                value={form.address}
                onChange={(e) => setForm({ ...form, address: e.target.value })}
                placeholder="Số nhà, tên đường, phường/xã, quận/huyện, tỉnh/TP"
                autoComplete="street-address"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="quantity">Số bộ (1–20)</Label>
              <Input
                id="quantity"
                type="number"
                min={1}
                max={20}
                required
                value={form.quantity}
                onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              />
            </div>
          </div>
          <Button
            type="submit"
            size="lg"
            disabled={mutation.isPending}
            className="mt-6 w-full bg-accent text-base font-bold text-accent-foreground hover:bg-accent/90"
          >
            {mutation.isPending ? "Đang gửi…" : "Gửi đơn đặt hàng"}
          </Button>
          <p className="mt-3 text-center text-xs text-muted-foreground">
            Thông tin của bạn chỉ dùng để chốt đơn, không chia sẻ cho bên thứ ba.
          </p>
        </form>
      </div>

      <Dialog
        open={successOrder !== null}
        onOpenChange={(open) => {
          if (!open) setSuccessOrder(null);
        }}
      >
        <DialogContent className="max-w-md p-6 sm:p-7">
          <DialogHeader className="text-center sm:text-center items-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-950/40 dark:text-green-400">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <DialogTitle className="mt-3 font-heading text-2xl font-extrabold text-foreground">
              Đặt hàng thành công!
            </DialogTitle>
            <DialogDescription className="mt-1 text-sm text-muted-foreground">
              Cảm ơn bạn đã lựa chọn Life On Board. Đơn hàng của bạn đã được ghi nhận trên hệ thống.
            </DialogDescription>
          </DialogHeader>

          {successOrder ? (
            <div className="mt-4 space-y-3.5">
              <div className="rounded-2xl border border-border bg-muted/40 p-4 text-sm space-y-2.5">
                <div className="flex justify-between items-center text-xs uppercase tracking-wider font-bold text-muted-foreground border-b border-border/60 pb-2">
                  <span>Thông tin đơn hàng</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Khách hàng:</span>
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
                  <span className="text-muted-foreground">Email:</span>
                  <span className="font-medium text-foreground">{successOrder.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Số lượng:</span>
                  <span className="font-semibold text-foreground">{successOrder.quantity} bộ</span>
                </div>
                <div className="flex justify-between items-baseline pt-2 border-t border-border/60">
                  <span className="text-muted-foreground font-semibold">Tạm tính:</span>
                  <span className="font-heading text-xl font-extrabold text-primary">
                    {successOrder.totalPrice.toLocaleString("vi-VN")}đ
                  </span>
                </div>
              </div>

              <div className="rounded-xl border border-primary/20 bg-primary/5 p-3.5 text-xs text-foreground/90 flex items-start gap-2.5">
                <PhoneCall className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                <p className="leading-relaxed">
                  Đội ngũ Life On Board sẽ liên hệ qua điện thoại hoặc Zalo trong vòng <strong>24 giờ</strong> để xác nhận và thông báo lịch giao hàng. Chưa thu phí ở bước này.
                </p>
              </div>

              <Button
                type="button"
                className="w-full mt-2 bg-accent text-accent-foreground font-bold hover:bg-accent/90"
                size="lg"
                onClick={() => setSuccessOrder(null)}
              >
                Đã hiểu & Tiếp tục xem trang
              </Button>
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-4 py-10 text-center sm:px-6">
        <img src={logoUrl} alt="Life On Board" className="h-14 w-auto" />
        <p className="max-w-md text-sm text-muted-foreground">
          Life On Board — board game giáo dục khởi nghiệp cho học sinh.
          Chơi cùng gia đình, học cùng bạn bè.
        </p>
        <p className="text-xs text-muted-foreground">
          © 2026 Life On Board.
        </p>
      </div>
    </footer>
  );
}
