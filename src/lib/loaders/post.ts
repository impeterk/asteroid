import type { LiveLoader, Loader } from "astro/loaders";
import { db } from "../db/index.ts";
import { post } from "../db/schema.ts";
import { eq } from "drizzle-orm";
import { marked } from "marked";

interface Post {
  id: number;
  createdAt: Date;
  slug: string;
  content: string;
}

export default function loader(): LiveLoader<Post> {
  return {
    name: "post-loader",
    loadCollection: async () => {
      const res = await db.select().from(post).all();
      if (!res.length) {
        return {
          error: new Error("No Posts yet"),
        };
      }

      return {
        entries: res.map((post) => ({
          id: String(post.slug),
          data: {
            ...post,
            id: String(post.id),
          },
        })),
      };
    },
    loadEntry: async ({ filter }) => {
      const res = await db
        .select()
        .from(post)
        .where(eq(post.slug, filter.slug))
        .get();
      if (!res) {
        return {
          error: new Error("Post not found"),
        };
      }
      return {
        id: res.slug,
        data: res,
        rendered: {
          html: marked(res.content),
        },
      };
    },
  };
}
