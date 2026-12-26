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
}
