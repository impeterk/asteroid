// @ts-check
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { SITE_URL, PORT } from "./src/lib/consts";

import react from "@astrojs/react";

import tailwindcss from "@tailwindcss/vite";

import icon from "astro-icon";
import vercel from "@astrojs/vercel";

import node from "@astrojs/node";

// https://astro.build/config
export default defineConfig({
  site: process.env.SITE_URL || SITE_URL,
  integrations: [mdx(), sitemap(), react(), icon()],
  server: {
    port: Number(process.env.PORT) || PORT,
  },
  vite: {
    plugins: [tailwindcss()],
  },
  output: "server",
  adapter: node({
    mode: "standalone",
  }),
  prefetch: {
    defaultStrategy: "hover",
  },
  experimental: {
    liveContentCollections: true,
  },
  image: {
    remotePatterns: [{ protocol: "https" }],
  },
});
