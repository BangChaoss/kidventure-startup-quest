import { createServerFn } from "@tanstack/react-start";

const FB_PAGE_ID = "61594480525065";

export interface FacebookPost {
  id: string;
  message?: string;
  full_picture?: string;
  created_time: string;
  permalink_url: string;
  likes_count: number;
  comments_count: number;
}

export interface FacebookPostsResponse {
  posts: FacebookPost[];
  configured: boolean;
  pageUrl: string;
}

const FB_PAGE_URL = `https://www.facebook.com/profile.php?id=${FB_PAGE_ID}`;

// In-memory cache for server-side requests (2 hours TTL)
let cachedPosts: FacebookPost[] | null = null;
let cacheTimestamp = 0;
const CACHE_TTL_MS = 2 * 60 * 60 * 1000;

export const fetchFacebookPosts = createServerFn({ method: "GET" }).handler(
  async (): Promise<FacebookPostsResponse> => {
    const token = process.env["FB_PAGE_ACCESS_TOKEN"];

    if (!token) {
      return {
        posts: [],
        configured: false,
        pageUrl: FB_PAGE_URL,
      };
    }

    const now = Date.now();
    if (cachedPosts && now - cacheTimestamp < CACHE_TTL_MS) {
      return {
        posts: cachedPosts,
        configured: true,
        pageUrl: FB_PAGE_URL,
      };
    }

    try {
      const url = `https://graph.facebook.com/v21.0/${FB_PAGE_ID}/posts?fields=id,message,full_picture,created_time,permalink_url,likes.summary(true),comments.summary(true)&limit=4&access_token=${token}`;

      const res = await fetch(url);
      if (!res.ok) {
        const errorText = await res.text();
        console.warn(`Facebook Graph API fetch error [${res.status}]:`, errorText);
        return {
          posts: cachedPosts ?? [],
          configured: true,
          pageUrl: FB_PAGE_URL,
        };
      }

      const data = await res.json();
      const rawPosts = Array.isArray(data?.data) ? data.data : [];

      interface RawFbPost {
        id?: string | number;
        message?: string;
        full_picture?: string;
        created_time?: string;
        permalink_url?: string;
        likes?: { summary?: { total_count?: number } };
        comments?: { summary?: { total_count?: number } };
      }

      const posts: FacebookPost[] = rawPosts.map((post: RawFbPost) => ({
        id: String(post.id ?? ""),
        message: post.message ?? "",
        full_picture: post.full_picture ?? "",
        created_time: post.created_time ?? new Date().toISOString(),
        permalink_url: post.permalink_url ?? FB_PAGE_URL,
        likes_count: Number(post.likes?.summary?.total_count ?? 0),
        comments_count: Number(post.comments?.summary?.total_count ?? 0),
      }));

      cachedPosts = posts;
      cacheTimestamp = now;

      return {
        posts,
        configured: true,
        pageUrl: FB_PAGE_URL,
      };
    } catch (err) {
      console.warn("Facebook Graph API network error:", err);
      return {
        posts: cachedPosts ?? [],
        configured: true,
        pageUrl: FB_PAGE_URL,
      };
    }
  },
);
