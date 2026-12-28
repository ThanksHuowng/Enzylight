/* eslint-disable */
export function initHeroSwitch(khu) {
  const stop = new AbortController();
  const on = (el, type, fn, opts) => el.addEventListener(type, fn, { ...opts, signal: stop.signal });
  const chon = khu.querySelector('.md-chon');
  const nut = [...chon.children], chu = [...khu.querySelectorAll('.md-y')], anh = [...khu.querySelectorAll('.md-anh img')];
  let dang = 0;
  const doi = (k) => {
    if (k === dang) return;
    anh.forEach((a, i) => { a.classList.toggle('cu', i === dang); a.classList.toggle('hien', i === k); });
    chu.forEach((c, i) => c.classList.toggle('hien', i === k));
    nut.forEach((n, i) => n.setAttribute('aria-pressed', i === k));
    dang = k;
  };
  const thoi = () => chon.classList.remove('tu-chay');
  nut.forEach((n, i) => on(n, 'click', () => { thoi(); doi(i); }));
  // nhịp 6 giây nằm trong css (animation "dem"), chạy hết thì đổi
  on(chon, 'animationend', (e) => { if (e.animationName === 'dem') doi((dang + 1) % nut.length); });
  on(khu, 'focusin', thoi);
  const seen = new IntersectionObserver(([o]) => { if (!o.isIntersecting) thoi(); });
  seen.observe(khu);
  chon.classList.add('tu-chay');
  return () => { stop.abort(); seen.disconnect(); };
}
