// Tạo tài khoản quản trị, hoặc đổi mật khẩu nếu email đã có: npm run admin:create
import "dotenv/config";
import { randomUUID } from "node:crypto";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { auth } from "../src/lib/auth";
import { prisma } from "../src/lib/db";

async function ask() {
  let hide = false;
  const output = new Writable({ write(chunk, _e, done) { if (!hide) process.stdout.write(chunk); done(); } });
  const rl = createInterface({ input: process.stdin, output, terminal: true });
  const email = (await rl.question("Email: ")).trim().toLowerCase();
  process.stdout.write("Mật khẩu (ít nhất 10 ký tự, không hiện khi gõ): ");
  hide = true;
  const password = await rl.question("");
  rl.close();
  process.stdout.write("\n");
  return { email, password };
}

async function main() {
  const { email, password } = process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD
    ? { email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD }
    : await ask();
  if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 10) throw new Error("Email không hợp lệ hoặc mật khẩu ngắn hơn 10 ký tự.");

  // ghi thẳng vào database bằng cùng cách băm mật khẩu của Better Auth
  const ctx = await auth.$context;
  const hash = await ctx.password.hash(password);
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: { id: randomUUID(), email, name: "Quản trị", emailVerified: true },
  });
  await prisma.account.deleteMany({ where: { userId: user.id, providerId: "credential" } });
  await prisma.account.create({ data: { id: randomUUID(), userId: user.id, providerId: "credential", accountId: user.id, password: hash } });
  await prisma.session.deleteMany({ where: { userId: user.id } });
  console.log("Đã đặt mật khẩu cho", email);
}

main()
  .catch((e) => { console.error(e.message); process.exitCode = 1; })
  .finally(() => prisma.$disconnect());
