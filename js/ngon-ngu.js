/* Đổi tiếng Việt / tiếng Anh. Bản dịch nằm trong js/tieng-anh.js.
   Chữ nào chưa có trong bản dịch thì giữ nguyên tiếng Việt. */
{
  const THUOC = ['alt', 'aria-label', 'placeholder', 'aria-valuetext'];
  const goc = new Map();   // chữ tiếng Việt ban đầu, để đổi ngược lại
  let tieng = 'vi';
  try { if (localStorage.getItem('tieng') === 'en') tieng = 'en'; } catch {}

  const dich = (s) => {
    const gon = s.replace(/[\s\u00a0]+/g, ' ').replace(/\u2011/g, '-').trim();
    if (!gon) return s;
    let moi = TIENG_ANH[gon];
    if (moi === undefined) for (const [mau, thay] of TIENG_ANH_SO) if (mau.test(gon)) { moi = gon.replace(mau, thay); break; }
    return moi === undefined ? s : s.match(/^\s*/)[0] + moi + s.match(/\s*$/)[0];
  };
  const dichChu = (n) => {
    if (n.parentElement?.closest('script,style,#tin')) return;   // tin nhắn đặt hàng giữ tiếng Việt cho xưởng đọc
    const moi = dich(n.data);
    if (moi !== n.data) { goc.set(n, n.data); n.data = moi; }
  };
  const dichThe = (e) => {
    for (const t of THUOC) {
      const cu = e.getAttribute(t), moi = cu && dich(cu);
      if (moi && moi !== cu) { goc.set(e, { ...goc.get(e), [t]: cu }); e.setAttribute(t, moi); }
    }
  };
  const dichCa = (n) => {
    if (n.nodeType === 3) return dichChu(n);
    if (n.nodeType !== 1) return;
    dichThe(n);
    for (const con of n.childNodes) dichCa(con);
  };
  // dịch ngay khi trình duyệt đọc tới, và cả những chữ mà trang đổi về sau
  const canh = new MutationObserver((ds) => {
    for (const d of ds) {
      if (d.type === 'childList') d.addedNodes.forEach(dichCa);
      else if (d.type === 'characterData') dichChu(d.target);
      else dichThe(d.target);
    }
  });

  const doiTieng = () => {
    document.documentElement.lang = tieng;
    if (tieng === 'en') {
      canh.observe(document, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: THUOC });
      dichCa(document.documentElement);
    } else {
      canh.disconnect();
      for (const [n, cu] of goc) {
        if (n.nodeType === 3) n.data = cu;
        else for (const t in cu) n.setAttribute(t, cu[t]);
      }
      goc.clear();
    }
    for (const b of document.querySelectorAll('[data-tieng]')) b.setAttribute('aria-pressed', b.dataset.tieng === tieng);
  };
  if (tieng === 'en') doiTieng();

  document.addEventListener('DOMContentLoaded', () => {
    for (const b of document.querySelectorAll('[data-tieng]')) {
      b.setAttribute('aria-pressed', b.dataset.tieng === tieng);
      b.addEventListener('click', () => {
        if (b.dataset.tieng === tieng) return;
        tieng = b.dataset.tieng;
        try { localStorage.setItem('tieng', tieng); } catch {}
        doiTieng();
        document.dispatchEvent(new Event('doi-tieng'));
      });
    }
  });
}
