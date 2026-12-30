"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { submitDealerRequest, submitOrder } from "@/app/actions/order";

// giá trị giữ tiếng Việt để tin nhắn gửi xưởng luôn là tiếng Việt
const RETAIL = "Mua lẻ", DEALER = "Làm đại lý";
const SHOPS = [["Cửa hàng thực phẩm sạch", "cua_hang_thuc_pham_sach"], ["Bếp ăn tập thể", "bep_an_tap_the"], ["Tạp hóa, siêu thị nhỏ", "tap_hoa_sieu_thi_nho"], ["Bán hàng online", "ban_hang_online"], ["Mô hình khác", "mo_hinh_khac"]] as const;

const field = "min-h-[52px] w-full rounded-2xl border border-solid border-[#b3c3b3] bg-white px-4 py-3 font-site text-[17px] leading-[normal] text-chu placeholder:text-[#66756b] focus:border-la focus:outline-3 focus:outline-solid focus:outline-[#cfe0cf]";
const label = "mt-2 font-semibold";
const chip = "flex min-h-[46px] items-center rounded-full border-2 border-solid border-la bg-white px-5 text-[16px] font-bold text-la peer-checked:bg-la peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cam peer-focus-visible:outline-solid";
const form = "mt-3.5 grid gap-2.5";
const pair = "mt-2 grid grid-cols-2 items-end gap-3.5";
const alert = "font-bold text-[#b3261e] empty:hidden";

type ErrorKey = "errName" | "errPhone" | "errAddress" | "errEmail" | "errProvince" | "errQty";
type Result = { message: string; saved: boolean; dealer: boolean; code?: string };

// ô bẫy cho máy gửi rác, người thật không thấy
const trapField = <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0" />;

/* Hai form ở cùng một chỗ, chọn bằng l1 / l2 (cột chữ bên trái cũng bấm vào hai ô này).
   Gửi form thì lưu vào database; vẫn soạn sẵn tin nhắn để khách báo thêm qua Zalo,
   và để còn đường liên hệ nếu lưu không được. */
export function OrderForm() {
  const t = useTranslations("site");
  const ui = useTranslations("ui");
  const [need, setNeed] = useState(RETAIL);
  const [dish, setDish] = useState("1");
  const [food, setFood] = useState("1");
  // tên và số dùng chung cho hai form, đổi form khỏi gõ lại
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<ErrorKey | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [pending, setPending] = useState(false);
  const [copy, setCopy] = useState<"copied" | "selected" | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const output = useRef<HTMLPreElement>(null);
  const dealer = need === DEALER;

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
      if (loai === RETAIL || loai === DEALER) setNeed(loai);
      /* eslint-enable react-hooks/set-state-in-effect */
      for (const key of ["chai", "loai", "so"]) sessionStorage.removeItem(key);
    } catch {}
  }, []);

  useEffect(() => {
    if (result) box.current?.scrollIntoView({ block: "nearest" });
  }, [result]);

  function choose(value: string) {
    setNeed(value);
    setError(null);
    setResult(null);
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const el = e.currentTarget;
    const data = new FormData(el);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const ten = get("ten"), sdt = get("sdt"), ghi = get("ghi");
    const email = get("email"), tinh = get("tinh"), diaChi = get("dia-chi");
    // [sai hay không, câu báo, ô cần sửa]
    const checks: [boolean, ErrorKey, string][] = [
      [!ten, "errName", "ten"],
      [sdt.replace(/\D/g, "").length < 9, "errPhone", "sdt"],
      ...(dealer
        ? [[!!email && !/^\S+@\S+\.\S+$/.test(email), "errEmail", "email"], [!tinh, "errProvince", "tinh"]] as [boolean, ErrorKey, string][]
        : [[!diaChi, "errAddress", "dia-chi"], [!(+dish > 0 || +food > 0), "errQty", "so-chai"]] as [boolean, ErrorKey, string][]),
    ];
    const problem = checks.find(([wrong]) => wrong);
    setError(problem ? problem[1] : null);
    setCopy(null);
    if (problem) {
      setResult(null);
      (el.elements.namedItem(problem[2]) as HTMLElement | null)?.focus();
      return;
    }
    const a = Math.max(0, +dish || 0), b = Math.max(0, +food || 0);
    const lines = dealer
      ? ["Tôi muốn đăng ký làm đại lý.", email && `Email: ${email}`, `Tỉnh, thành phố: ${tinh}.`, `Mô hình kinh doanh: ${get("kieu")}.`, ghi && `Ghi chú: ${ghi}`]
      : ["Nhu cầu: Mua lẻ.", `Địa chỉ: ${diaChi}.`, (a || b) && `Số lượng: ${[a && `${a} chai rửa chén`, b && `${b} chai rửa thực phẩm`].filter(Boolean).join(", ")}.`, ghi];
    const website = get("website");
    setPending(true);
    const sent = await (dealer
      ? submitDealerRequest({ name: ten, phone: sdt, email, province: tinh, businessType: get("kieu"), note: ghi, website })
      : submitOrder({ name: ten, phone: sdt, address: diaChi, dish: a, food: b, note: ghi, website })
    ).catch(() => ({ ok: false as const }));
    setPending(false);
    const code = sent.ok ? sent.code : undefined;
    const message = [`Chào Enzylight, tôi là ${ten}, số ${sdt}.`, code && `Mã đơn: ${code}.`, ...lines].filter(Boolean).join("\n");
    setResult({ message, saved: sent.ok, dealer, code });
  }

  async function copyMessage() {
    try { await navigator.clipboard.writeText(result!.message); setCopy("copied"); }
    catch { getSelection()?.selectAllChildren(output.current!); setCopy("selected"); }
  }

  const star = <span className="text-[#c62828]" aria-hidden="true">*</span>;

  return (
    <div id="don" className="rounded-[28px] border border-solid border-[#d5dfd2] bg-white p-[clamp(24px,3.4vw,48px)] shadow-[0_14px_40px_rgba(18,58,34,.08)]">
      <fieldset className="m-0 flex flex-wrap gap-2.5 border-0 p-0">
        <legend className="mb-2.5 p-0 font-semibold">{t("ban_can_gi")}</legend>
        <label className="relative"><input className="peer absolute inset-0 cursor-pointer opacity-0" type="radio" name="loai" id="l1" value={RETAIL} checked={!dealer} onChange={() => choose(RETAIL)} /><span className={chip}>{t("mua_le")}</span></label>
        <label className="relative"><input className="peer absolute inset-0 cursor-pointer opacity-0" type="radio" name="loai" id="l2" value={DEALER} checked={dealer} onChange={() => choose(DEALER)} /><span className={chip}>{t("dang_ky_lam_dai_ly")}</span></label>
      </fieldset>

      <form className={form} id="form-le" noValidate hidden={dealer} onSubmit={submit}>
        <div className={pair}>
          <div className="grid gap-2"><label className="font-semibold" htmlFor="sl1">{t("chai_rua_chen")}</label><input className={field} id="sl1" name="so-chai" type="number" min="0" max="999" inputMode="numeric" value={dish} onChange={(e) => setDish(e.target.value)} /></div>
          <div className="grid gap-2"><label className="font-semibold" htmlFor="sl2">{t("chai_rua_thuc_pham")}</label><input className={field} id="sl2" type="number" min="0" max="999" inputMode="numeric" value={food} onChange={(e) => setFood(e.target.value)} /></div>
        </div>
        <label className={label} htmlFor="ten">{t("ten_cua_ban")}</label>
        <input className={field} id="ten" name="ten" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
        <label className={label} htmlFor="sdt">{t("so_dien_thoai")}</label>
        <input className={field} id="sdt" name="sdt" type="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <label className={label} htmlFor="dia-chi">{t("dia_chi")}</label>
        <input className={field} id="dia-chi" name="dia-chi" autoComplete="street-address" placeholder={t("so_nha_duong_xa_tinh")} aria-describedby="goi-y" />
        <p className="-mt-0.5 text-[15px]" id="goi-y">{t("noi_nhan_hang_neu_tu_toi")}</p>
        <label className={label} htmlFor="ghi">{t("loi_nhan_khong_bat_buoc")}</label>
        <textarea className={`${field} resize-y`} id="ghi" name="ghi" rows={3} />
        {trapField}
        <p className={alert} role="alert">{!dealer && error && ui(error)}</p>
        <p className="text-[15px]">{ui("privacy")}</p>
        <button className="btn mt-3 justify-self-start" type="submit" disabled={pending}>{t("dat_hang")}</button>
      </form>

      <form className={form} id="form-dl" noValidate hidden={!dealer} onSubmit={submit}>
        <h2 className="mt-1.5 text-[clamp(24px,2.3vw,34px)]">{t("dang_ky_lam_dai_ly_enzylight")}</h2>
        <p>{t("de_lai_thong_tin_gia_va")}</p>
        <label className={label} htmlFor="dl-ten">{t("ho_va_ten")} {star}</label>
        <input className={field} id="dl-ten" name="ten" autoComplete="name" placeholder={t("nguyen_van_an")} aria-required="true" value={name} onChange={(e) => setName(e.target.value)} />
        <div className={`${pair} max-[1001px]:grid-cols-[minmax(0,1fr)]`}>
          <div className="grid gap-2"><label className="font-semibold" htmlFor="dl-sdt">{t("so_dien_thoai_zalo")} {star}</label><input className={field} id="dl-sdt" name="sdt" type="tel" autoComplete="tel" placeholder="09xx xxx xxx" aria-required="true" value={phone} onChange={(e) => setPhone(e.target.value)} /></div>
          <div className="grid gap-2"><label className="font-semibold" htmlFor="dl-email">Email</label><input className={field} id="dl-email" name="email" type="email" autoComplete="email" placeholder={t("email_mau")} /></div>
        </div>
        <div className={`${pair} max-[1001px]:grid-cols-[minmax(0,1fr)]`}>
          <div className="grid gap-2"><label className="font-semibold" htmlFor="dl-tinh">{t("tinh_thanh_pho")} {star}</label><input className={field} id="dl-tinh" name="tinh" autoComplete="address-level1" placeholder={t("an_giang")} aria-required="true" /></div>
          <div className="grid gap-2">
            <label className="font-semibold" htmlFor="dl-kieu">{t("mo_hinh_kinh_doanh")}</label>
            <select className={`${field} o-chon cursor-pointer appearance-none pr-11 text-ellipsis`} id="dl-kieu" name="kieu">
              {SHOPS.map(([value, key]) => <option key={key} value={value}>{t(key)}</option>)}
            </select>
          </div>
        </div>
        <label className={label} htmlFor="dl-ghi">{t("ghi_chu_them")}</label>
        <textarea className={`${field} resize-y`} id="dl-ghi" name="ghi" rows={4} placeholder={t("ten_cua_hang_san_pham_ban")} />
        {trapField}
        <p className={alert} role="alert">{dealer && error && ui(error)}</p>
        <p className="text-[15px]">{ui("privacy")}</p>
        <button className="btn mt-3 justify-self-start" type="submit" disabled={pending}>{t("dang_ky_lam_dai_ly")}</button>
      </form>

      <div className="mt-3 scroll-m-[100px] rounded-2xl bg-[#edf3ea] p-5" id="xong" ref={box} hidden={!result}>
        <p className="text-chu" role="status">
          {result?.saved
            ? <><b>{result.code ? ui("savedOrder", { code: result.code }) : ui("savedDealer")}</b> {ui("savedHint")}</>
            : <><b>{ui("notSaved")}</b> {t("chep_noi_dung_duoi_day_roi")}</>}
        </p>
        <pre className="mx-0 mt-3 mb-0 font-site text-[16px] leading-[1.55] [overflow-wrap:anywhere] whitespace-pre-wrap" ref={output}>{result?.message}</pre>
        <div className="nut">
          {/* chép xong thì link mở Zalo ở thẻ mới */}
          <a className="btn mt-3" href="https://zalo.me/0919506676" target="_blank" rel="noopener" onClick={copyMessage}>{t("sao_chep_va_mo_zalo")}</a>
          <button className="btn mt-3 bg-transparent text-la shadow-[inset_0_0_0_2px_var(--la)] hover:bg-[#edf3ea] hover:text-dam" type="button" onClick={copyMessage}>{copy ? ui(copy) : t("sao_chep")}</button>
        </div>
      </div>
    </div>
  );
}
