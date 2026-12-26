/* Trang sản phẩm: đổi ảnh mẫu nhãn */
const lon = document.getElementById('lon'), ten = document.getElementById('ten-nhan'), mau = document.getElementById('mau');
const nut = [...mau.children];
let dang = nut.findIndex((b) => b.getAttribute('aria-pressed') === 'true');
function doiAnh(i) {
  dang = (i + nut.length) % nut.length; // hết ảnh cuối thì quay về ảnh đầu
  nut.forEach((b, j) => b.setAttribute('aria-pressed', j === dang));
  lon.src = nut[dang].firstElementChild.getAttribute('src');
  lon.alt = ten.textContent = nut[dang].getAttribute('aria-label');
}
nut.forEach((b, i) => b.addEventListener('click', () => doiAnh(i)));
document.getElementById('truoc').addEventListener('click', () => doiAnh(dang - 1));
document.getElementById('sau').addEventListener('click', () => doiAnh(dang + 1));
// tới từ trang Phân loại (…#mau-3) thì mở đúng mẫu nhãn đó
const moSan = () => { const m = location.hash.match(/^#mau-(\d+)$/); if (m) doiAnh(nut.findIndex((b) => b.firstElementChild.getAttribute('src').endsWith(`-${m[1]}.webp`))); };
moSan(); addEventListener('hashchange', moSan);
