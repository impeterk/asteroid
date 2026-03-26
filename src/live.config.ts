import { defineLiveCollection } from "astro:content";
import postsLoader from "./lib/loaders/post.ts";

const posts = defineLiveCollection({
  loader: postsLoader(),
});

export const collections = { posts };
