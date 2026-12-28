/* Trang sản phẩm: đổi ảnh mẫu nhãn */
const lon = document.getElementById('lon'), ten = document.getElementById('ten-nhan'), mau = document.getElementById('mau');
const nut = [...mau.children];
let dang = nut.findIndex((b) => b.getAttribute('aria-pressed') === 'true');
function doiAnh(i) {
  dang = (i + nut.length) % nut.length; // hết ảnh cuối thì quay về ảnh đầu
  nut.forEach((b, j) => b.setAttribute('aria-pressed', j === dang));
  lon.src = nut[dang].firstElementChild.getAttribute('src');
  lon.classList.remove('doi'); void lon.offsetWidth; lon.classList.add('doi'); // chạy lại hiệu ứng đổi chai
  lon.alt = ten.textContent = nut[dang].getAttribute('aria-label');
}
nut.forEach((b, i) => b.addEventListener('click', () => doiAnh(i)));
document.getElementById('truoc').addEventListener('click', () => doiAnh(dang - 1));
document.getElementById('sau').addEventListener('click', () => doiAnh(dang + 1));
// tới từ trang Phân loại (…#mau-3) thì mở đúng mẫu nhãn đó
const moSan = () => { const m = location.hash.match(/^#mau-(\d+)$/); if (m) doiAnh(nut.findIndex((b) => b.firstElementChild.getAttribute('src').endsWith(`-${m[1]}.webp`))); };
moSan(); addEventListener('hashchange', moSan);
document.addEventListener('doi-tieng', () => doiAnh(dang)); // đổi tiếng thì ghi lại tên chai đang xem

/* Chọn số chai: số này được điền sẵn ở trang Đặt hàng */
const soChai = document.getElementById('so-chai'), dat = document.getElementById('dat'), bot = document.getElementById('bot-chai');
const datSo = (n) => {
  n = Math.min(99, Math.max(1, n));
  soChai.textContent = dat.dataset.so = n;
  dat.textContent = `Đặt ${n} chai`;
  bot.disabled = n === 1;
};
bot.addEventListener('click', () => datSo(+dat.dataset.so - 1));
document.getElementById('them').addEventListener('click', () => datSo(+dat.dataset.so + 1));
datSo(1);
