import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: { bodySizeLimit: "5mb" }, // cho phép tải ảnh tới 4 MB
    // hosting chặn kết nối nội bộ giữa các tiến trình khi build, nên chạy loader CSS bằng worker thread
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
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
