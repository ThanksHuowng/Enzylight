{
const $ = (id) => document.getElementById(id);
/* ---------- Chọn món cần rửa ---------- */
const CHEN = 'Nước rửa chén', TP = 'Nước rửa thực phẩm';
const mon = [
  ['Chảo dầu, nồi chiên', '30 giây', CHEN, 'Bơm một lần, để enzyme thấm khoảng ba mươi giây cho lớp dầu bong ra, rồi rửa và tráng như thường.', 'rua-chen-1'],
  ['Chén đựng cá', '1 lần bơm', CHEN, 'Một lần bơm đủ cho khoảng mười chén đĩa. Mùi tanh sạch theo lớp mỡ, chỉ còn mùi vỏ cam, tắc nhẹ.', 'rua-chen-6'],
  ['Bình sữa, ly thủy tinh', 'Ít bọt', CHEN, 'Ít bọt nên tráng nhanh, không để lại màng trơn trên ly. Không dùng mùi hương tổng hợp.', 'rua-chen-3'],
  ['Thớt gỗ, bàn bếp', 'Pha loãng', CHEN, 'Pha loãng với nước, lau đều rồi lau lại bằng khăn sạch.', 'rua-chen-4'],
  ['Rau lá', '3 phút', TP, 'Ngâm rau trong nước đã pha ba phút, rồi tráng nước sạch.', 'rua-thuc-pham-5'],
  ['Củ, quả cứng', '5 phút', TP, 'Ngâm năm phút để bóc lớp bám trên vỏ, rồi tráng nước sạch.', 'rua-thuc-pham-6'],
  ['Cá, thịt sống', 'Xoa đều', TP, 'Xoa đều rồi rửa lại bằng nước sạch để khử mùi tanh.', 'rua-thuc-pham-1'],
];
$('mon').innerHTML = mon.map((m, i) => `<button type="button" data-i="${i}">${m[0]}</button>`).join('');
function chonMon(i) {
  const [ten, so, loai, chu, anh] = mon[i];
  for (const b of $('mon').children) b.setAttribute('aria-pressed', b.dataset.i == i);
  $('tra-so').textContent = so; $('tra-ten').textContent = `${ten}: dùng ${loai.toLowerCase()}`; $('tra-chu').textContent = chu;
  $('tra-anh').src = `img/${anh}.webp`; $('tra-anh').alt = `Chai ${loai.toLowerCase()} Nanozyme`;
  $('tra-nut').href = loai === CHEN ? 'nuoc-rua-chen.html' : 'nuoc-rua-thuc-pham.html';
}
$('mon').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) chonMon(+b.dataset.i); });
chonMon(0);

/* ---------- Tính số chai ---------- */
$('hinh').innerHTML = Array.from({ length: 10 }, (_, i) => `<button type="button" data-n="${i + 1}" aria-label="${i + 1} người"><svg viewBox="0 0 48 64" aria-hidden="true"><circle cx="24" cy="15" r="13"/><path d="M3 64V52a21 21 0 0 1 42 0v12z"/></svg></button>`).join('');
function tinh() {
  const n = +$('nguoi').value, tuan = 24 / n;
  $('tuan').textContent = tuan < 3.5 ? `${Math.round(tuan * 7)} ngày` : `${Math.round(tuan)} tuần`;
  $('nam').textContent = `${Math.ceil(52 / tuan)} chai`;
  $('nguoi').setAttribute('aria-valuetext', `${n} người`);
  $('so-nguoi').textContent = `${n} người`;
  [...$('hinh').children].forEach((b, i) => { b.classList.toggle('tat', i >= n); b.setAttribute('aria-pressed', i + 1 === n); });
}
$('nguoi').addEventListener('input', tinh);
$('hinh').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { $('nguoi').value = b.dataset.n; tinh(); } });
tinh();
}
