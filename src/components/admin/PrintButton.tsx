"use client";

import { Printer } from "lucide-react";
import { primary } from "./ui";

export function PrintButton() {
  return <button type="button" onClick={() => print()} className={primary}><Printer className="size-5" aria-hidden />In phiếu</button>;
}
