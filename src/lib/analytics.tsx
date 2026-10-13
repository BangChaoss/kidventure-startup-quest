import { useEffect, type ReactNode } from "react";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

export interface LeadConversionData {
  value: number;
  quantity: number;
  email?: string;
  phone?: string;
}

/**
 * Bắn sự kiện chuyển đổi (Conversion Event) tới GA4 và Meta Pixel khi khách đặt hàng thành công
 */
export function trackLeadConversion(data: LeadConversionData): void {
  if (typeof window === "undefined") return;

  // 1. Google Analytics 4: generate_lead
  if (window.gtag) {
    try {
      window.gtag("event", "generate_lead", {
        currency: "VND",
        value: data.value,
        quantity: data.quantity,
      });
    } catch (e) {
      console.warn("GA4 event error:", e);
    }
  }

  // 2. Meta Pixel: Lead
  if (window.fbq) {
    try {
      window.fbq("track", "Lead", {
        currency: "VND",
        value: data.value,
        content_name: "Life On Board Preorder",
        num_items: data.quantity,
      });
    } catch (e) {
      console.warn("Meta Pixel event error:", e);
    }
  }
}

/**
 * Bắn sự kiện Micro-conversion (Click CTA Đặt trước) tới GA4 và Meta Pixel
 */
export function trackInitiateCheckout(source: "header_cta" | "hero_cta" | string): void {
  if (typeof window === "undefined") return;

  // 1. Google Analytics 4: begin_checkout
  if (window.gtag) {
    try {
      window.gtag("event", "begin_checkout", {
        event_category: "engagement",
        event_label: source,
      });
    } catch (e) {
      console.warn("GA4 begin_checkout event error:", e);
    }
  }

  // 2. Meta Pixel: InitiateCheckout
  if (window.fbq) {
    try {
      window.fbq("track", "InitiateCheckout", {
        content_name: "Life On Board Preorder CTA",
        content_category: source,
      });
    } catch (e) {
      console.warn("Meta Pixel InitiateCheckout event error:", e);
    }
  }
}

/**
 * Component chèn thẻ script theo dõi GA4 và Meta Pixel nếu biến môi trường được cấu hình
 */
export function AnalyticsScripts(): ReactNode {
  const gaId = ((import.meta.env["VITE_GA4_ID"] as string | undefined) || "").trim();
  const pixelId = ((import.meta.env["VITE_META_PIXEL_ID"] as string | undefined) || "").trim();

  return (
    <>
      {gaId ? (
        <>
          <script
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `,
            }}
          />
        </>
      ) : null}

      {pixelId ? (
        <>
          <script
            dangerouslySetInnerHTML={{
              __html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${pixelId}');
                fbq('track', 'PageView');
              `,
            }}
          />
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: "none" }}
              src={`https://www.facebook.com/tr?id=${pixelId}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        </>
      ) : null}
    </>
  );
}

/**
 * Component client-side kích hoạt sự kiện PageView khi React hydrate
 */
export function AnalyticsClientTracker(): null {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const pixelId = ((import.meta.env["VITE_META_PIXEL_ID"] as string | undefined) || "").trim();
      if (pixelId && window.fbq) {
        try {
          window.fbq("track", "PageView");
        } catch (e) {
          console.warn("Meta Pixel PageView client error:", e);
        }
      }
    }
  }, []);

  return null;
}
