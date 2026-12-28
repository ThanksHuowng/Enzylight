import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";

export const auth = betterAuth({
  database: prismaAdapter(prisma, { provider: "mysql" }),
  // không cho tự đăng ký: tài khoản quản trị chỉ tạo bằng lệnh npm run admin:create
  emailAndPassword: { enabled: true, disableSignUp: true, minPasswordLength: 10 },
  plugins: [nextCookies()],
});

/* Gọi ở mọi trang và mọi thao tác ghi của khu quản trị */
export async function requireAdmin() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) redirect("/admin/login");
  return session;
}
