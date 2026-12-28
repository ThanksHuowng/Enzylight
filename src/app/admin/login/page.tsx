"use client";

import { useState } from "react";
import { createAuthClient } from "better-auth/react";

const client = createAuthClient();

export default function LoginPage() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setPending(true);
    setError("");
    const { error } = await client.signIn.email({ email: String(form.get("email")), password: String(form.get("password")) });
    if (error) { setError(error.status === 429 ? "Thử quá nhiều lần, đợi một lát." : "Email hoặc mật khẩu không đúng."); setPending(false); }
    else location.assign("/admin/san-pham");
  }

  return (
    <main className="mx-auto mt-24 max-w-sm px-4">
      <h1 className="mb-6 text-2xl font-bold">Đăng nhập quản trị</h1>
      <form method="post" onSubmit={submit} className="grid gap-4">
        <label className="grid gap-1 font-semibold">Email<input name="email" type="email" autoComplete="username" required className="rounded-lg border border-gray-400 bg-white px-3 py-2 font-normal" /></label>
        <label className="grid gap-1 font-semibold">Mật khẩu<input name="password" type="password" autoComplete="current-password" required className="rounded-lg border border-gray-400 bg-white px-3 py-2 font-normal" /></label>
        {error && <p role="alert" className="text-red-700">{error}</p>}
        <button type="submit" disabled={pending} className="rounded-full bg-green-800 py-2.5 font-bold text-white disabled:opacity-50">Đăng nhập</button>
      </form>
    </main>
  );
}
