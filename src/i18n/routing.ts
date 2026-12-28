import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["vi", "en"],
  defaultLocale: "vi",
  localePrefix: "as-needed", // tiếng Việt ở /, tiếng Anh ở /en
  localeDetection: false,
});
