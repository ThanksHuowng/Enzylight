import type { Metadata } from "next";

export function pageMetadata(name: string, description: string): Metadata {
  const title = name.startsWith("Enzylight") ? name : `${name} | Enzylight`;
  return {
    title,
    description,
    openGraph: {
      type: "website",
      siteName: "Enzylight",
      title,
      description,
      images: [{ url: "/img/chia-se.jpg", width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image" },
  };
}
