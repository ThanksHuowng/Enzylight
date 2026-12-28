/* eslint-disable */
export function initProductStrip(day, loc) {
  const stop = new AbortController();
  const on = (el, type, fn, opts) => el.addEventListener(type, fn, { ...opts, signal: stop.signal });
  const NHANH = 450;                                            // tốc độ ở sát mép, px mỗi giây
  let muon = 0, toc = 0, dangO = 0, truocDo = 0, khung = 0;
  const dung = () => { cancelAnimationFrame(khung); khung = muon = toc = 0; };
  const truot = (gio) => {
    const giay = Math.min(0.05, Math.max(0, (gio - truocDo) / 1000)); truocDo = gio;
    toc += (muon - toc) * Math.min(1, giay * 8);                // nhanh dần, chậm dần cho êm
    const het = day.scrollWidth - day.clientWidth;
    dangO = Math.min(het, Math.max(0, dangO + toc * giay));
    day.scrollLeft = dangO;
    if (Math.abs(toc) < 4 && !muon || toc < 0 && !dangO || toc > 0 && dangO === het) { khung = toc = 0; return; }
    khung = requestAnimationFrame(truot);
  };
  on(day, 'pointermove', (e) => {
    if (e.pointerType !== 'mouse' || e.buttons || !(e.movementX || e.movementY)) return;
    const o = day.getBoundingClientRect(), x = e.clientX - o.left;
    const mep = Math.min(220, o.width * 0.16);                  // bề rộng vùng mép
    const sau = x < mep ? x / mep - 1 : x > o.width - mep ? (x - o.width) / mep + 1 : 0;
    const trenThanh = e.clientY > o.top + day.clientHeight;     // đang ở thanh cuộn
    muon = !sau || trenThanh ? 0 : Math.sign(sau) * NHANH * (0.3 + 0.7 * Math.abs(sau));
    if (muon && !khung) { dangO = day.scrollLeft; truocDo = performance.now(); khung = requestAnimationFrame(truot); }
  });
  on(day, 'pointerleave', () => { muon = 0; });
  for (const viec of ['wheel', 'pointerdown', 'keydown']) on(day, viec, dung, { passive: true });
  on(loc, 'click', dung);
  return () => { stop.abort(); dung(); };
}
