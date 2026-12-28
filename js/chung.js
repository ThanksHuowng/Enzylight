/* Dùng cho mọi trang: menu trên điện thoại, nhớ lựa chọn khi sang trang đặt hàng */
{
  const nut = document.getElementById('mo-menu'), menu = document.getElementById('menu');
  nut.addEventListener('click', () => nut.setAttribute('aria-expanded', menu.classList.toggle('mo')));
  // menu con của mục Sản phẩm
  const con = menu.querySelector('.co-con'), moCon = con.querySelector('.mo-con');
  const doi = (mo) => { con.classList.toggle('mo', mo); moCon.setAttribute('aria-expanded', mo); };
  moCon.addEventListener('click', () => doi(!con.classList.contains('mo')));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') doi(false); });
  document.addEventListener('click', (e) => {
    if (!con.contains(e.target)) doi(false);
    else if (e.target.closest('.menu-con a')) { doi(false); menu.classList.remove('mo'); nut.setAttribute('aria-expanded', false); }
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-chon],[data-loai]');
    if (!a) return;
    try {
      if (a.dataset.chon) sessionStorage.setItem('chai', a.dataset.chon);
      if (a.dataset.chon) sessionStorage.setItem('so', a.dataset.so || 1);
      if (a.dataset.loai) sessionStorage.setItem('loai', a.dataset.loai);
    } catch {}
  });

  // nút lên đầu trang, nằm trên nút Zalo: cuộn xuống thì hiện, về tới đầu trang thì ẩn
  const len = document.createElement('a');
  len.className = 'len-dau'; len.href = '#dau-trang'; len.setAttribute('aria-label', 'Lên đầu trang');
  len.innerHTML = '<svg class="net" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M5 12l7-7 7 7"/></svg>';
  document.querySelector('.noi').prepend(len);
  const xem = () => len.classList.toggle('hien', scrollY > 40);
  addEventListener('scroll', xem, { passive: true });
  // bấm thì cuộn mượt lên trong khoảng nửa giây; người xem tự cuộn hay chạm thì thôi
  let cuon = 0;
  const thoi = () => cancelAnimationFrame(cuon);
  len.addEventListener('click', (e) => {
    e.preventDefault(); thoi();
    const tu = scrollY, luc = performance.now();
    const buoc = (gio) => {
      const t = Math.min(1, Math.max(0, (gio - luc) / 550));
      scrollTo({ top: tu * (1 - t) ** 3, behavior: 'instant' });
      if (t < 1) cuon = requestAnimationFrame(buoc);
    };
    cuon = requestAnimationFrame(buoc);
  });
  for (const viec of ['wheel', 'touchstart', 'keydown']) addEventListener(viec, thoi, { passive: true });
  xem();

  // hai chai cuối trang: mỗi lần cuộn tới thì nhô lên, mỗi lần trỏ chuột vào khung thì nhún
  const ruoc = document.getElementById('ruoc');
  if (ruoc) {
    const haiChai = ruoc.querySelector('.ruoc-chai');
    new IntersectionObserver(([o]) => {
      if (o.intersectionRatio >= 0.35) ruoc.classList.add('toi');
      else if (!o.isIntersecting) ruoc.classList.remove('toi', 'nhun');
    }, { threshold: [0, 0.35] }).observe(ruoc);
    const nhun = (e) => { if (e.pointerType === 'mouse') ruoc.classList.add('nhun'); };
    ruoc.addEventListener('pointerenter', nhun);
    haiChai.addEventListener('pointerenter', nhun);
    // chai thứ hai nhún xong thì sẵn sàng cho lần sau
    haiChai.lastElementChild.addEventListener('animationend', (e) => { if (e.animationName === 'nhun') ruoc.classList.remove('nhun'); });
  }
}
