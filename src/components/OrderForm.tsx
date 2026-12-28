"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

// giá trị giữ tiếng Việt để tin nhắn gửi xưởng luôn là tiếng Việt
const NEEDS = [["Mua lẻ", "mua_le"], ["Làm đại lý", "lam_dai_ly"], ["Mời sự kiện", "moi_su_kien"]] as const;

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
    <form id="don" noValidate onSubmit={submit}>
      <fieldset>
        <legend>{t("ban_can_gi")}</legend>
        {NEEDS.map(([value, key]) => (
          <label key={key} className="chon"><input type="radio" name="loai" value={value} checked={need === value} onChange={() => setNeed(value)} /><span>{t(key)}</span></label>
        ))}
      </fieldset>
      <div className="doi">
        <div><label htmlFor="sl1">{t("chai_rua_chen")}</label><input id="sl1" type="number" min="0" max="999" inputMode="numeric" value={dish} onChange={(e) => setDish(e.target.value)} /></div>
        <div><label htmlFor="sl2">{t("chai_rua_thuc_pham")}</label><input id="sl2" type="number" min="0" max="999" inputMode="numeric" value={food} onChange={(e) => setFood(e.target.value)} /></div>
      </div>
      <label htmlFor="ten">{t("ten_cua_ban")}</label>
      <input id="ten" ref={nameInput} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      <label htmlFor="sdt">{t("so_dien_thoai")}</label>
      <input id="sdt" ref={phoneInput} type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
      <p className="loi" role="alert">{error && ui(error)}</p>
      <label htmlFor="ghi">{t("loi_nhan_khong_bat_buoc")}</label>
      <textarea id="ghi" rows={3} value={note} onChange={(e) => setNote(e.target.value)} />
      <button className="btn" type="submit">{t("soan_yeu_cau")}</button>
      <div id="xong" hidden={!message}>
        <p><b>{t("yeu_cau_da_soan_xong_chua")}</b> {t("sao_chep_roi_nhan_toi_0919")}</p>
        <pre ref={output}>{message}</pre>
        <button className="btn trang" type="button" onClick={copyMessage}>{copy ? ui(copy) : t("sao_chep")}</button>
      </div>
    </form>
  );
}
