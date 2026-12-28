/* Tìm và lọc sản phẩm. Trang chủ chỉ dùng phần lọc theo loại. */
{
  const $ = (id) => document.getElementById(id);
  const nutLoai = [...document.querySelectorAll('[data-loc]')], nutMon = [...document.querySelectorAll('[data-rua]')];
  const chai = [...document.querySelectorAll('[data-dong]')], nhom = [...document.querySelectorAll('.nhom')];
  const o = $('o-tim');                            // chỉ có ở trang Phân loại sản phẩm
  let loai = '', mon = '';

  // bỏ dấu để gõ "rau cu" cũng ra "Rau củ"
  const boDau = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
  const tachTu = (s) => boDau(s).split(/[^a-z0-9]+/).filter(Boolean);
  // đọc tên ngay lúc tìm, vì tên đổi theo tiếng Việt hoặc tiếng Anh
  const tuCua = (c) => tachTu([c.querySelector('h3').textContent, c.closest('.nhom').querySelector('h2').textContent, c.dataset.mon].join(' '));

  function loc() {
    const go = o ? tachTu(o.value) : [];
    let dem = 0;
    for (const c of chai) {
      const hop = (!loai || c.dataset.dong === loai) && (!mon || c.dataset.mon.includes(mon))
        && (!go.length || go.every((g) => tuCua(c).some((t) => t.startsWith(g))));
      c.hidden = !hop; dem += hop;
    }
    nutLoai.forEach((b) => b.setAttribute('aria-pressed', !mon && b.dataset.loc === loai));
    nutMon.forEach((b) => b.setAttribute('aria-pressed', b.dataset.rua === mon));
    nhom.forEach((n) => { n.hidden = !n.querySelector('li:not([hidden])'); });
    if (o) { $('so-chai').textContent = `${dem} sản phẩm`; $('khong-co').hidden = dem > 0; }
    const day = document.querySelector('.day'); if (day) day.scrollLeft = 0;
  }
  const ghiLink = () => { if (o) try { history.replaceState(null, '', '#loai-' + (loai || 'tat-ca')); } catch {} };

  // chọn loại thì bỏ chọn món và ngược lại, để hai hàng lọc không chọi nhau
  nutLoai.forEach((b) => b.addEventListener('click', () => { loai = b.dataset.loc; mon = ''; loc(); ghiLink(); }));
  nutMon.forEach((b) => b.addEventListener('click', () => { mon = mon === b.dataset.rua ? '' : b.dataset.rua; loai = ''; loc(); ghiLink(); }));

  if (o) {
    o.addEventListener('input', loc);
    $('tim').addEventListener('submit', (e) => { e.preventDefault(); o.blur(); });
    $('xem-het').addEventListener('click', () => { o.value = loai = mon = ''; loc(); ghiLink(); o.focus(); });
    // tới từ menu con (…#loai-rua-chen) thì lọc sẵn đúng loại
    const theoLink = () => {
      const m = location.hash.match(/^#loai-(rua-chen|rua-thuc-pham)$/);
      loai = m ? m[1] : ''; mon = o.value = ''; loc();
      if (m) scrollTo({ top: 0, behavior: 'instant' });
    };
    theoLink(); addEventListener('hashchange', theoLink);
  }
}
