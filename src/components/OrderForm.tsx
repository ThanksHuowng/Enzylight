"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

// giá trị giữ tiếng Việt để tin nhắn gửi xưởng luôn là tiếng Việt
const NEEDS = [["Mua lẻ", "mua_le"], ["Làm đại lý", "lam_dai_ly"], ["Mời sự kiện", "moi_su_kien"]] as const;

const field = "min-h-[52px] w-full rounded-[10px] border border-solid border-[#7d9585] bg-white px-4 py-3 font-site text-[17px] leading-[normal] text-chu";
const label = "mt-2 font-semibold";

/* Đợt 1: form chỉ soạn tin nhắn để khách tự gửi, chưa lưu đơn */
export function OrderForm() {
  const t = useTranslations("site");
  const ui = useTranslations("ui");
  const [need, setNeed] = useState<string>("Mua lẻ");
  const [dish, setDish] = useState("1");
  const [food, setFood] = useState("1");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<"errName" | "errPhone" | null>(null);
  const [message, setMessage] = useState("");
  const [copy, setCopy] = useState<"copied" | "selected" | null>(null);
  const nameInput = useRef<HTMLInputElement>(null);
  const phoneInput = useRef<HTMLInputElement>(null);
  const output = useRef<HTMLPreElement>(null);

  // điền sẵn chai hoặc nhu cầu đã chọn ở trang khác
  useEffect(() => {
    try {
      const chai = sessionStorage.getItem("chai"), loai = sessionStorage.getItem("loai");
      const count = String(+(sessionStorage.getItem("so") ?? "") || 1);
      /* eslint-disable react-hooks/set-state-in-effect -- sessionStorage chỉ đọc được ở trình duyệt */
      if (chai && ["sl1", "sl2", "hai"].includes(chai)) {
        setDish(chai === "hai" || chai === "sl1" ? count : "0");
        setFood(chai === "hai" || chai === "sl2" ? count : "0");
      }
      if (loai && NEEDS.some(([v]) => v === loai)) setNeed(loai);
      /* eslint-enable react-hooks/set-state-in-effect */
      for (const key of ["chai", "loai", "so"]) sessionStorage.removeItem(key);
    } catch {}
  }, []);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const ten = name.trim(), sdt = phone.trim();
    const problem = !ten ? "errName" : sdt.replace(/\D/g, "").length < 9 ? "errPhone" : null;
    setError(problem);
    if (problem) { (problem === "errName" ? nameInput : phoneInput).current?.focus(); return; }
    const a = +dish || 0, b = +food || 0;
    setMessage([
      `Chào Enzylight, tôi là ${ten}, số ${sdt}.`,
      `Nhu cầu: ${need}.`,
      need !== "Mời sự kiện" && (a || b) && `Số lượng: ${[a && `${a} chai rửa chén`, b && `${b} chai rửa thực phẩm`].filter(Boolean).join(", ")}.`,
      note.trim(),
    ].filter(Boolean).join("\n"));
    setCopy(null);
  }

  async function copyMessage() {
    try { await navigator.clipboard.writeText(message); setCopy("copied"); }
    catch { getSelection()?.selectAllChildren(output.current!); setCopy("selected"); }
  }

  return (
    <form id="don" className="grid gap-2.5 bg-[#edf3ea] p-[clamp(24px,3.4vw,48px)] rounded-[10px_10px_10px_clamp(60px,9vw,140px)]" noValidate onSubmit={submit}>
      <fieldset className="m-0 flex flex-wrap gap-2.5 border-0 p-0">
        <legend className="mb-2.5 p-0 font-semibold">{t("ban_can_gi")}</legend>
        {NEEDS.map(([value, key]) => (
          <label key={key} className="relative"><input className="peer absolute inset-0 cursor-pointer opacity-0" type="radio" name="loai" value={value} checked={need === value} onChange={() => setNeed(value)} /><span className="flex min-h-[46px] items-center rounded-full border-2 border-solid border-la bg-white px-5 text-[16px] font-bold text-la peer-checked:bg-la peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cam peer-focus-visible:outline-solid">{t(key)}</span></label>
        ))}
      </fieldset>
      <div className="mt-2 grid grid-cols-2 items-end gap-3.5">
        <div className="grid gap-2"><label className="font-semibold" htmlFor="sl1">{t("chai_rua_chen")}</label><input className={field} id="sl1" type="number" min="0" max="999" inputMode="numeric" value={dish} onChange={(e) => setDish(e.target.value)} /></div>
        <div className="grid gap-2"><label className="font-semibold" htmlFor="sl2">{t("chai_rua_thuc_pham")}</label><input className={field} id="sl2" type="number" min="0" max="999" inputMode="numeric" value={food} onChange={(e) => setFood(e.target.value)} /></div>
      </div>
      <label className={label} htmlFor="ten">{t("ten_cua_ban")}</label>
      <input className={field} id="ten" ref={nameInput} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      <label className={label} htmlFor="sdt">{t("so_dien_thoai")}</label>
      <input className={field} id="sdt" ref={phoneInput} type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
      <p className="font-bold text-[#b3261e] empty:hidden" role="alert">{error && ui(error)}</p>
      <label className={label} htmlFor="ghi">{t("loi_nhan_khong_bat_buoc")}</label>
      <textarea className={`${field} resize-y`} id="ghi" rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
      <button className="btn mt-3 justify-self-start" type="submit">{t("soan_yeu_cau")}</button>
      <div className="mt-3 rounded-[10px] bg-white p-5" id="xong" hidden={!message}>
        <p className="text-chu"><b>{t("yeu_cau_da_soan_xong_chua")}</b> {t("sao_chep_roi_nhan_toi_0919")}</p>
        <pre className="mx-0 mt-3 mb-0 font-site text-[16px] leading-[1.55] [overflow-wrap:anywhere] whitespace-pre-wrap" ref={output}>{message}</pre>
        <button className="btn mt-3 justify-self-start" type="button" onClick={copyMessage}>{copy ? ui(copy) : t("sao_chep")}</button>
      </div>
    </form>
  );
}
