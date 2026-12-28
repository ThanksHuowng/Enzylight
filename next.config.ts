import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
  // giữ các địa chỉ .html đã chia sẻ của bản cũ
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/bai-viet-:slug.html", destination: "/bai-viet/:slug", permanent: true },
      { source: "/:page.html", destination: "/:page", permanent: true },
    ];
  },
};

export default createNextIntlPlugin()(nextConfig);
