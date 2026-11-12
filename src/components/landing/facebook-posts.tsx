import { ThumbsUp, MessageCircle, ExternalLink, Share2, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { realFacebookPosts } from "@/lib/landing-data";
import { logoUrl } from "@/lib/assets";

const FB_PAGE_URL = "https://www.facebook.com/profile.php?id=61594480525065";

export function FacebookPosts() {
  return (
    <section className="relative border-y border-border/70 bg-card/30 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.15em] text-muted-foreground">
            Kết nối mạng xã hội
          </p>
          <h2 className="mt-2.5 font-heading text-2xl font-bold text-primary sm:text-3xl">
            Cộng đồng Life On Board trên Facebook
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Cập nhật tin tức sự kiện, hình ảnh workshop trường học và các mẹo chiến thuật mới nhất
            từ nhóm phát triển.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {realFacebookPosts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col justify-between rounded-xl border border-border/80 bg-card p-4 sm:p-5 shadow-2xs transition-colors hover:border-primary/40"
            >
              <div>
                {/* Author Info */}
                <div className="flex items-center gap-2.5">
                  <img
                    src={logoUrl}
                    alt="Life On Board"
                    className="size-8 rounded-full border border-border/60 object-cover mix-blend-multiply"
                    loading="lazy"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-foreground">Life On Board</p>
                    <time className="text-xs text-muted-foreground">{post.date}</time>
                  </div>
                  <Facebook className="size-4 shrink-0 text-[#1877F2]" aria-hidden />
                </div>

                {/* Excerpt */}
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                  {post.excerpt}
                </p>

                {/* Image */}
                <a
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block overflow-hidden rounded-lg border border-border/60 bg-muted/30 group"
                >
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                </a>
              </div>

              {/* Engagement Bar */}
              <div className="mt-4 border-t border-border/60 pt-3">
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <ThumbsUp className="size-3.5 text-primary/70" />
                      <span className="text-xs font-semibold">{post.likes}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MessageCircle className="size-3.5 text-primary/70" />
                      <span className="text-xs font-semibold">{post.comments}</span>
                    </span>
                  </div>

                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline sm:text-sm"
                  >
                    Xem bài viết <ExternalLink className="size-3" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* CTA to Fanpage */}
        <div className="mt-9 flex justify-center">
          <Button
            asChild
            variant="outline"
            size="default"
            className="h-11 rounded-xl border-primary/20 px-6 text-sm font-semibold"
          >
            <a
              href={FB_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2"
            >
              <Share2 className="size-4 text-primary" />
              <span>Ghé thăm Fanpage Life On Board →</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
