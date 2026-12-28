"use client";

import { createAuthClient } from "better-auth/react";

export function SignOut() {
  return <button type="button" className="ml-auto underline" onClick={async () => { await createAuthClient().signOut(); location.assign("/admin/login"); }}>Đăng xuất</button>;
}
