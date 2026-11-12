import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/landing/site-header";
import { HeroSection } from "@/components/landing/hero-section";
import { TrustBar } from "@/components/landing/trust-bar";
import { ProblemStatement } from "@/components/landing/problem-statement";
import { CardShowcase } from "@/components/landing/card-showcase";
import { BenefitsGrid } from "@/components/landing/benefits-grid";
import { GameplayGallery } from "@/components/landing/gameplay-gallery";
import { Testimonials } from "@/components/landing/testimonials";
import { FacebookPosts } from "@/components/landing/facebook-posts";
import { TrustGuarantee } from "@/components/landing/trust-guarantee";
import { PricingCTA } from "@/components/landing/pricing-cta";
import { SiteFooter } from "@/components/landing/site-footer";
import { boxMockupUrl, logoUrl } from "@/lib/assets";

const SITE_URL = "https://lifeonboard.store";

export const Route = createFileRoute("/")({
  head: () => {
    const productSchema = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: "Life On Board — Board game giáo dục khởi nghiệp",
      image: [boxMockupUrl],
      description:
        "Life On Board là board game giáo dục khởi nghiệp thực tế cho học sinh và gia đình: tuyển dụng nhân sự, phát triển sản phẩm, vượt qua biến động thị trường trong 20–30 phút.",
      sku: "LOB-BG-01",
      brand: {
        "@type": "Brand",
        name: "Life On Board",
      },
      offers: {
        "@type": "Offer",
        url: `${SITE_URL}/checkout`,
        priceCurrency: "VND",
        price: 300000,
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5.0",
        reviewCount: "4",
      },
    };

    const organizationSchema = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Life On Board",
      url: SITE_URL,
      logo: logoUrl,
      sameAs: ["https://www.facebook.com/profile.php?id=61594480525065"],
    };

    return {
      links: [
        {
          rel: "canonical",
          href: SITE_URL,
        },
      ],
      meta: [
        {
          title: "Life On Board — Board game giáo dục khởi nghiệp cho học sinh",
        },
        {
          name: "description",
          content:
            "Life On Board là board game giáo dục khởi nghiệp cho học sinh: tuyển nhân sự, ra sản phẩm, vượt biến động thị trường trong 20–30 phút. 132 lá bài, 3–6 người chơi, 11+ tuổi. Đặt mua ngay hôm nay.",
        },
        {
          property: "og:site_name",
          content: "Life On Board",
        },
        {
          property: "og:locale",
          content: "vi_VN",
        },
        {
          property: "og:title",
          content: "Life On Board — Board game khởi nghiệp cho học sinh",
        },
        {
          property: "og:description",
          content:
            "3–6 người chơi · 11+ tuổi · 20–30 phút · 132 lá bài. Bộ board game rèn luyện tư duy tài chính, kỹ năng đàm phán và giải quyết vấn đề.",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: SITE_URL },
        { property: "og:image", content: boxMockupUrl },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "Life On Board — Board game khởi nghiệp" },
        {
          name: "twitter:description",
          content:
            "3–6 người chơi · 11+ tuổi · 20–30 phút · 132 lá bài. Đã chính thức mở bán trên toàn quốc.",
        },
        { name: "twitter:image", content: boxMockupUrl },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(productSchema),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(organizationSchema),
        },
      ],
    };
  },
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased selection:bg-accent/30 selection:text-foreground">
      <SiteHeader />
      <main>
        <HeroSection />
        <TrustBar />
        <ProblemStatement />
        <CardShowcase />
        <BenefitsGrid />
        <GameplayGallery />
        <Testimonials />
        <FacebookPosts />
        <TrustGuarantee />
        <PricingCTA />
      </main>
      <SiteFooter />
    </div>
  );
}
