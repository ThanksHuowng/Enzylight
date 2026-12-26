{
const $ = (id) => document.getElementById(id);
const itCuDong = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Chiếc đĩa ở đầu trang ---------- */
const la = Array.from({ length: 24 }, (_, i) => {
  const g = i * 15;
  return i % 3
    ? `<path transform="rotate(${g} 300 300)" d="M300 40c16 8 18 24 0 36c-18-12-16-28 0-36z" fill="#2f9a4b"/>`
    : `<g transform="rotate(${g} 300 300)"><circle cx="300" cy="58" r="17" fill="#ff7f1f"/><circle cx="300" cy="58" r="11" fill="#ffc06b"/></g>`;
}).join('');
$('dia-sach').innerHTML = `<ellipse cx="312" cy="322" rx="292" ry="290" fill="#8fb01c"/><circle cx="300" cy="300" r="296" fill="#fff"/><circle cx="300" cy="300" r="296" fill="none" stroke="#dfe9e2" stroke-width="6"/>${la}<circle cx="300" cy="300" r="206" fill="#eef4f0"/><circle cx="296" cy="295" r="200" fill="#fff"/><path d="M150 250a160 160 0 0 1 92-98" fill="none" stroke="#e4f3f4" stroke-width="18" stroke-linecap="round"/>`;

const dia = $('dia'), dau = $('dau'), bot = $('bot'), mieng = $('mieng');
const cd = dau.getContext('2d'), cb = bot.getContext('2d');
const N = 64;              // bản thu nhỏ của lớp dầu, để đo còn bao nhiêu
const nho = document.createElement('canvas'); nho.width = nho.height = N;
const cn = nho.getContext('2d', { willReadFrequently: true }); cn.imageSmoothingQuality = 'high';
let canh = 0, tong = 0, choDo = false, truoc = null, bong = [], chay = false, sach = false, luot = 0;

const ngau = (hat) => () => (hat = (hat * 16807) % 2147483647) / 2147483647;

function vetDau() {
  const r = ngau(4271), s = canh;
  cd.globalCompositeOperation = 'source-over';
  cd.clearRect(0, 0, s, s);
  cd.save();
  cd.beginPath(); cd.arc(s / 2, s / 2, s * 0.485, 0, 7); cd.clip();
  const mang = (x, y, bk, mau) => {           // một vệt loang, mép không đều
    cd.beginPath();
    const p = 14, goc = Array.from({ length: p }, (_, i) => {
      const a = (i / p) * Math.PI * 2, k = bk * (0.78 + r() * 0.4);
      return [x + Math.cos(a) * k, y + Math.sin(a) * k];
    });
    goc.forEach(([x1, y1], i) => {
      const [x2, y2] = goc[(i + 1) % p], mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
      i ? cd.quadraticCurveTo(x1, y1, mx, my) : cd.moveTo(mx, my);
    });
    const [x0, y0] = goc[0], [xa, ya] = goc[1];
    cd.quadraticCurveTo(x0, y0, (x0 + xa) / 2, (y0 + ya) / 2);
    cd.fillStyle = mau; cd.fill();
  };
  cd.fillStyle = '#e9b750'; cd.fillRect(0, 0, s, s);   // lớp dầu phủ kín cả đĩa
  mang(s * 0.5, s * 0.5, s * 0.47, '#d99a2b');
  mang(s * 0.47, s * 0.52, s * 0.38, '#b9661a');
  mang(s * 0.55, s * 0.45, s * 0.25, '#96440f');
  for (let i = 0; i < 46; i++) {              // váng mỡ
    const a = r() * 6.28, d = Math.sqrt(r()) * s * 0.44, k = s * (0.008 + r() * 0.026);
    const x = s / 2 + Math.cos(a) * d, y = s / 2 + Math.sin(a) * d;
    cd.fillStyle = '#f0b844'; cd.beginPath(); cd.arc(x, y, k, 0, 7); cd.fill();
    cd.fillStyle = '#ffe39a'; cd.beginPath(); cd.arc(x - k * 0.3, y - k * 0.3, k * 0.36, 0, 7); cd.fill();
  }
  for (let i = 0; i < 16; i++) {              // hành lá, hạt cơm
    const a = r() * 6.28, d = Math.sqrt(r()) * s * 0.38;
    cd.save(); cd.translate(s / 2 + Math.cos(a) * d, s / 2 + Math.sin(a) * d); cd.rotate(r() * 6);
    if (i % 2) { cd.fillStyle = '#fff4dc'; cd.beginPath(); cd.ellipse(0, 0, s * 0.017, s * 0.008, 0, 0, 7); cd.fill(); }
    else { cd.strokeStyle = '#4e9a2a'; cd.lineWidth = s * 0.007; cd.beginPath(); cd.arc(0, 0, s * 0.013, 0, 7); cd.stroke(); }
    cd.restore();
  }
  cd.restore();
}

function lamBan() {
  luot++;
  canh = Math.round(dia.clientWidth * Math.min(devicePixelRatio || 1, 2));
  if (!canh) return;
  dau.width = dau.height = bot.width = bot.height = canh;
  vetDau();
  tong = conDau(); sach = false; bong = []; truoc = null;
  $('do').hidden = $('rua-giup').hidden = false;
  // đĩa bẩn hoàn toàn, miếng rửa nằm chờ ở mép cho tới khi người xem lau
  $('do-chu').textContent = 'Bẩn 100%';
  mieng.style.transform = `translate(${dia.clientWidth * 0.9}px,${dia.clientWidth * 0.14}px)`;
}

function lau(x, y, coBot = true) {
  const s = canh, b = s * 0.105;
  cd.globalCompositeOperation = 'destination-out';
  cd.lineCap = 'round'; cd.lineWidth = b * 2;
  cd.beginPath(); cd.moveTo((truoc ? truoc[0] : x) * s, (truoc ? truoc[1] : y) * s); cd.lineTo(x * s + 0.1, y * s); cd.stroke();
  truoc = [x, y];
  mieng.style.transform = `translate(${x * dia.clientWidth}px,${y * dia.clientWidth}px)`;
  if (coBot && !itCuDong.matches) {
    for (let i = 0; i < 3; i++) bong.push({ x: x + (Math.random() - 0.5) * 0.17, y: y + (Math.random() - 0.5) * 0.15, r: 0.008 + Math.random() * 0.022, t: 1 });
    if (!chay) { chay = true; requestAnimationFrame(veBot); }
  }
  if (!choDo) { choDo = true; requestAnimationFrame(doSach); }
}

// lượng dầu thật còn thấy trên đĩa
function conDau() {
  cn.clearRect(0, 0, N, N); cn.drawImage(dau, 0, 0, N, N);
  const d = cn.getImageData(0, 0, N, N).data; let t = 0;
  for (let i = 3; i < d.length; i += 4) t += d[i];
  return t;
}
function doSach() {
  choDo = false;
  if (sach) return;
  const con = conDau() / tong;
  $('do-chu').textContent = con > 0.995 ? 'Bẩn 100%' : `Đã sạch ${Math.min(99, Math.floor((1 - con) * 100))}%`;
  // chỉ xong khi mắt không còn thấy vệt dầu nào, không tự làm sạch giúp
  if (con < 0.0005) sach = $('do').hidden = $('rua-giup').hidden = true;
}

function veBot() {
  cb.clearRect(0, 0, canh, canh);
  bong = bong.filter((q) => (q.t -= 0.016) > 0).slice(-160);
  for (const q of bong) {
    cb.globalAlpha = Math.min(1, q.t * 2);
    cb.fillStyle = '#ffffff'; cb.beginPath(); cb.arc(q.x * canh, (q.y - (1 - q.t) * 0.03) * canh, q.r * canh, 0, 7); cb.fill();
    cb.strokeStyle = '#8fd3d8'; cb.lineWidth = canh * 0.003; cb.stroke();
  }
  cb.globalAlpha = 1;
  if (bong.length) requestAnimationFrame(veBot); else chay = false;
}

let daDi = false, cho = null;
const viTri = (e) => { const k = dia.getBoundingClientRect(); return [(e.clientX - k.left) / k.width, (e.clientY - k.top) / k.height]; };
dia.addEventListener('pointerdown', (e) => { luot++; truoc = null; dia.setPointerCapture(e.pointerId); lau(...viTri(e)); });
dia.addEventListener('pointermove', (e) => {
  // con trỏ đang nằm sẵn trên đĩa lúc tải trang thì chưa tính, phải di chuyển thật mới lau
  if (!daDi) {
    if (!cho) cho = [e.clientX, e.clientY];
    if (Math.hypot(e.clientX - cho[0], e.clientY - cho[1]) < 4) return;
    daDi = true;
  }
  const v = viTri(e);
  if (e.pointerType === 'mouse' || e.buttons) { if (!truoc) luot++; lau(...v); }
});
for (const t of ['pointerup', 'pointerleave', 'pointercancel']) dia.addEventListener(t, () => { truoc = null; });
$('rua-giup').addEventListener('click', () => {
  truoc = null;
  const cua = ++luot;
  // đi xoắn ốc từ giữa ra rồi vòng thêm một lượt sát mép để phủ hết đĩa
  const duong = [];
  for (let g = 0; g < 2 * Math.PI * 4.95; g += 0.02 / Math.max(0.05, Math.min(0.465, g * 0.0191))) {
    const bk = Math.min(0.465, g * 0.0191);
    duong.push([0.5 + bk * Math.cos(g), 0.5 + bk * Math.sin(g)]);
  }
  if (itCuDong.matches) { for (const d of duong) lau(...d, false); return; }
  let t = 0;
  const chayTiep = () => {
    if (cua !== luot) return;
    for (let k = 0; k < 3 && t < duong.length; k++) lau(...duong[t++]);
    if (t < duong.length) requestAnimationFrame(chayTiep);
  };
  chayTiep();
});
let rongCu = 0;
const xemRong = new ResizeObserver(() => { if (Math.abs(dia.clientWidth - rongCu) > 2) { rongCu = dia.clientWidth; if (!sach) lamBan(); } });
xemRong.observe(dia);
addEventListener('pageshow', (e) => { if (e.persisted) { daDi = false; cho = null; lamBan(); } });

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
  $('tra-nut').href = loai === CHEN ? '#rua-chen' : '#rua-thuc-pham';
}
$('mon').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) chonMon(+b.dataset.i); });
chonMon(0);

/* ---------- Đặt chai: điền sẵn số lượng ---------- */
function chonChai(o) {
  for (const id of ['sl1', 'sl2']) $(id).value = id === o ? Math.max(1, +$(id).value || 0) : 0;
}
$('hai').addEventListener('click', (e) => { const d = e.target.closest('[data-o]'); if (d) chonChai(d.dataset.o); });
try { // chai được chọn từ trang sản phẩm
  const o = sessionStorage.getItem('chai');
  if (o === 'sl1' || o === 'sl2') chonChai(o);
  sessionStorage.removeItem('chai');
} catch {}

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

/* ---------- Thứ bảy gần nhất ---------- */
const t7 = new Date(); t7.setDate(t7.getDate() + (6 - t7.getDay()));
$('t7-ngay').textContent = t7.getDate(); $('t7-thang').textContent = `Thứ bảy, tháng ${t7.getMonth() + 1}`;

/* ---------- Soạn yêu cầu ---------- */
$('don').addEventListener('submit', (e) => {
  e.preventDefault();
  const ten = $('ten').value.trim(), sdt = $('sdt').value.trim();
  const saiTen = !ten, saiSo = sdt.replace(/\D/g, '').length < 9;
  $('loi').textContent = saiTen ? 'Bạn điền tên giúp nhé.' : saiSo ? 'Số điện thoại cần ít nhất 9 chữ số.' : '';
  if (saiTen || saiSo) { $(saiTen ? 'ten' : 'sdt').focus(); return; }
  const loai = document.querySelector('[name=loai]:checked').value, a = +$('sl1').value || 0, b = +$('sl2').value || 0;
  $('tin').textContent = [`Chào Enzylight, tôi là ${ten}, số ${sdt}.`, `Nhu cầu: ${loai}.`,
    loai !== 'Mời sự kiện' && (a || b) && `Số lượng: ${[a && `${a} chai rửa chén`, b && `${b} chai rửa thực phẩm`].filter(Boolean).join(', ')}.`,
    $('ghi').value.trim()].filter(Boolean).join('\n');
  $('xong').hidden = false; $('chep').textContent = 'Sao chép';
});
$('chep').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('tin').textContent); $('chep').textContent = 'Đã chép'; }
  catch { getSelection().selectAllChildren($('tin')); $('chep').textContent = 'Đã chọn sẵn, bạn chép tay nhé'; }
});
}
