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
}
