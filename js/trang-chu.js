{
const $ = (id) => document.getElementById(id);
const itCuDong = matchMedia('(prefers-reduced-motion: reduce)');

/* ---------- Khu rửa đĩa ----------
   Ba lớp vẽ: dau (dầu mỡ), xa (nước rửa đã xịt), bot (bọt đang bay).
   Mọi nét lau trong một khung hình được gom lại vẽ một lần cho mượt. */
const khu = $('thu-lau'), dia = $('dia'), mieng = $('mieng'), chai = $('chai'), hinhChai = chai.querySelector('svg');
const dau = $('dau'), xa = $('xa'), bot = $('bot');
const cd = dau.getContext('2d'), cx = xa.getContext('2d'), cb = bot.getContext('2d');
// bản thu nhỏ của lớp dầu, được lau song song để đếm còn bẩn bao nhiêu mà không phải đọc lại ảnh lớn
const N = 64;
const nho = document.createElement('canvas'); nho.width = nho.height = N;
const cn = nho.getContext('2d', { willReadFrequently: true }); cn.imageSmoothingQuality = 'high';

let canh = 0, tong = 0, sach = false, luot = 0;
let hang = [], truoc = null, bong = [], moi = [], chay = false;      // hang: các điểm chờ lau; moi: bọt vừa xịt đang phồng
let camChai = false, coXa = false, soXit = 0, goc = null, nhipXit = 0, tuChai = false;

const LOI = {
  dau: 'Bấm vào chai nước rửa chén, rồi xịt lên đĩa hoặc miếng rửa.',
  cam: 'Bấm hoặc giữ trên đĩa, miếng rửa để xịt. Xịt đủ thì bấm “Cất chai”.',
  kho: 'Miếng rửa còn khô nên dầu chỉ lem ra. Bấm vào chai để lấy nước rửa.',
  lau: 'Kéo miếng rửa qua chiếc đĩa để lau sạch.',
};
let loiCu = 'dau';
function nhac(loi) { if (loi !== loiCu) { loiCu = loi; $('loi-nhac').textContent = LOI[loi]; } }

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

let banCu = -1;
function ghiDo(ban) { if (ban === banCu) return; banCu = ban; $('do-chu').textContent = `Bẩn ${ban}%`; $('do-thanh').style.width = ban + '%'; }

function demDau() {
  const d = cn.getImageData(0, 0, N, N).data; let t = 0;
  for (let i = 3; i < d.length; i += 4) t += d[i];
  return t;
}
function chepNho() {
  cn.globalCompositeOperation = 'source-over';
  cn.clearRect(0, 0, N, N); cn.drawImage(dau, 0, 0, N, N);
  return demDau();
}

function lamBan() {
  luot++;
  canh = Math.round(dia.clientWidth * Math.min(devicePixelRatio || 1, 1.5));
  if (!canh) return;
  for (const c of [dau, xa, bot]) c.width = c.height = canh;
  vetDau();
  tong = chepNho(); sach = coXa = false; soXit = 0; hang = []; bong = []; moi = []; truoc = null;
  mieng.classList.remove('co-bot'); traChai();
  $('do').classList.remove('xong'); $('rua-giup').hidden = false;
  // đĩa bẩn hoàn toàn, miếng rửa nằm chờ ở mép
  ghiDo(100);
  datMieng(0.9, 0.14);
}
function datMieng(x, y) { mieng.style.transform = `translate3d(${x * dia.clientWidth}px,${y * dia.clientWidth}px,0)`; }

/* ---------- Chai nước rửa: cầm lên, xịt bao nhiêu tùy ý, tự cất ---------- */
function duaChai(x, y) {                          // đưa đầu vòi tới con trỏ
  if (!goc) goc = chai.getBoundingClientRect();
  const k = goc, co = Math.min(1, 118 / k.width);
  hinhChai.style.transform = `translate3d(${x - k.left - k.width * 0.07 + 6}px,${y - k.top - k.height * 0.1 - 16}px,0) rotate(-48deg) scale(${co})`;
}
function nhacChai() {
  camChai = true; luot++; nhaTay(); goc = null;
  khu.classList.add('cam-chai'); $('nhan-chai').textContent = 'Cất chai'; nhac('cam');
  hinhChai.style.transitionDuration = '.14s';
  setTimeout(() => { if (camChai) hinhChai.style.transitionDuration = '0s'; }, 140);
}
function traChai() {
  camChai = false; ngungXit();
  hinhChai.style.transitionDuration = ''; hinhChai.style.transform = '';
  khu.classList.remove('cam-chai'); $('nhan-chai').textContent = coXa ? 'Xịt thêm' : 'Bấm để xịt';
  nhac(coXa ? 'lau' : 'dau');
}
// con trỏ đang ở trên miếng rửa, trên đĩa, hay ở ngoài
function trung(x, y) {
  const m = mieng.firstElementChild.getBoundingClientRect(), k = dia.getBoundingClientRect();
  if (x > m.left - 6 && x < m.right + 6 && y > m.top - 6 && y < m.bottom + 6) return 'mieng';
  return Math.hypot(x - k.left - k.width / 2, y - k.top - k.height / 2) < k.width / 2 ? 'dia' : '';
}
let hetNhan = 0;
function xit(x, y) {                              // một lần nhấn vòi
  const noi = trung(x, y);
  if (!noi) return false;
  duaChai(x, y); coXa = true; soXit++;
  khu.classList.add('xit'); clearTimeout(hetNhan); hetNhan = setTimeout(() => khu.classList.remove('xit'), 90);
  if (noi === 'mieng') {
    mieng.classList.add('co-bot'); mieng.style.setProperty('--day', Math.min(1.5, 0.9 + soXit * 0.08));
  } else {
    const k = dia.getBoundingClientRect(), px = (x - k.left) / k.width, py = (y - k.top) / k.height;
    for (let i = 0; i < 12; i++) {
      const a = Math.random() * 6.28, d = Math.sqrt(Math.random()) * 0.07;
      moi.push({ x: px + Math.cos(a) * d * 1.2, y: py + Math.sin(a) * d, r: 0.012 + Math.random() * 0.022, lon: itCuDong.matches ? 1 : -i * 0.05 });
    }
    goiVe();
  }
  return true;
}
let tro = [0, 0];
function giuXit() { ngungXit(); nhipXit = setInterval(() => xit(...tro), 130); }   // giữ chuột thì xịt liên tục
function ngungXit() { clearInterval(nhipXit); nhipXit = 0; }

chai.addEventListener('pointerdown', (e) => {
  e.stopPropagation();
  if (camChai) { traChai(); return; }
  nhacChai(); tuChai = true;
  if (e.pointerType === 'mouse') duaChai(e.clientX, e.clientY);
  else { const k = dia.getBoundingClientRect(); duaChai(k.left + k.width * 0.5, k.top + k.height * 0.35); }
});
chai.addEventListener('click', (e) => {           // bàn phím: mỗi lần Enter là một lần xịt vào giữa đĩa, Esc để cất
  if (e.detail) return;
  if (!camChai) nhacChai();
  const k = dia.getBoundingClientRect(); xit(k.left + k.width / 2, k.top + k.height / 2);
});
addEventListener('pointermove', (e) => {
  if (!camChai || (e.pointerType !== 'mouse' && !e.buttons)) return;
  tro = [e.clientX, e.clientY]; duaChai(...tro);
});
addEventListener('pointerdown', (e) => {
  if (!camChai || e.button) return;
  tro = [e.clientX, e.clientY]; tuChai = false;
  if (xit(...tro)) giuXit(); else traChai();       // bấm ra ngoài đĩa cũng là cất chai
});
addEventListener('pointerup', (e) => {
  if (camChai && tuChai) xit(e.clientX, e.clientY);   // kéo chai từ chỗ để tới đĩa rồi thả
  tuChai = false; ngungXit();
});
addEventListener('pointercancel', ngungXit);
addEventListener('blur', ngungXit);
addEventListener('scroll', () => { goc = null; }, { passive: true });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && camChai) traChai(); });

/* ---------- Miếng rửa ---------- */
function lau(x, y) { hang.push([x, y]); goiVe(); }
function nhaTay() { if (hang.length) hang.push(null); else truoc = null; }
function goiVe() { if (!chay) { chay = true; requestAnimationFrame(khung); } }

function net(c, s, diem, dauNet) {                // vẽ một lượt mọi nét lau của khung hình này
  c.lineCap = c.lineJoin = 'round'; c.lineWidth = s * 0.21;
  c.beginPath();
  let p = dauNet;
  for (const q of diem) {
    if (q) { if (!p) c.moveTo(q[0] * s, q[1] * s); else if (p === dauNet) c.moveTo(p[0] * s, p[1] * s); c.lineTo(q[0] * s + 0.1, q[1] * s); }
    p = q;
  }
  c.stroke();
}
function lauHang() {
  const diem = hang, dauNet = truoc; hang = [];
  const cuoi = diem.filter(Boolean).pop();
  truoc = diem[diem.length - 1];
  if (!cuoi) return;
  datMieng(...cuoi);
  if (!coXa) {                                    // miếng rửa khô: kéo được, dầu chỉ lem ra chứ không mất
    cd.globalCompositeOperation = 'source-atop'; cd.strokeStyle = 'rgba(222,160,58,.13)';
    net(cd, canh, diem, dauNet); nhac('kho');
    return;
  }
  for (const [c, s] of [[cd, canh], [cx, canh], [cn, N]]) { c.globalCompositeOperation = 'destination-out'; c.strokeStyle = '#000'; net(c, s, diem, dauNet); }
  mieng.classList.add('co-bot');
  if (!itCuDong.matches) for (let i = 0; i < 4; i++) bong.push({ x: cuoi[0] + (Math.random() - 0.5) * 0.17, y: cuoi[1] + (Math.random() - 0.5) * 0.15, r: 0.008 + Math.random() * 0.022, t: 1 });
  if (sach) return;
  let con = demDau() / tong;
  if (con < 0.0005) con = chepNho() / tong;       // gần xong thì soi lại đĩa thật, không tự làm sạch giúp
  ghiDo(con > 0.995 ? 100 : Math.max(1, Math.ceil(con * 100)));
  if (con < 0.0005) { sach = $('rua-giup').hidden = true; cx.clearRect(0, 0, canh, canh); $('do').classList.add('xong'); }
}

function vien(c, x, y, r, mau) {
  c.fillStyle = '#fff'; c.strokeStyle = mau; c.lineWidth = canh * 0.003;
  c.beginPath(); c.arc(x * canh, y * canh, r * canh, 0, 7); c.fill(); c.stroke();
}
let gioCu = 0;
function khung(gio) {
  const nhip = Math.min(3, (gio - gioCu) / 16.7) || 1; gioCu = gio;
  if (hang.length) lauHang();
  cb.clearRect(0, 0, canh, canh);
  cx.globalCompositeOperation = 'source-over';
  moi = moi.filter((q) => {
    q.lon += 0.12 * nhip;
    if (q.lon >= 1) { vien(cx, q.x, q.y, q.r, '#b9dcc0'); return false; }   // phồng xong thì nằm yên trên đĩa
    if (q.lon > 0) vien(cb, q.x, q.y, q.r * q.lon, '#b9dcc0');
    return true;
  });
  bong = bong.filter((q) => (q.t -= 0.022 * nhip) > 0).slice(-90);
  for (const q of bong) { cb.globalAlpha = Math.min(1, q.t * 2); vien(cb, q.x, q.y - (1 - q.t) * 0.03, q.r, '#8fd3d8'); }
  cb.globalAlpha = 1;
  if (hang.length || moi.length || bong.length) requestAnimationFrame(khung); else chay = false;
}

function lauTheo(e) {
  const k = dia.getBoundingClientRect(), ds = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
  for (const q of ds.length ? ds : [e]) hang.push([(q.clientX - k.left) / k.width, (q.clientY - k.top) / k.height]);
  goiVe();
}
dia.addEventListener('pointerdown', (e) => {
  if (camChai) return;
  luot++; nhaTay(); dia.setPointerCapture(e.pointerId); lauTheo(e);
  if (!coXa) { chai.classList.remove('nhac'); void chai.offsetWidth; chai.classList.add('nhac'); }
});
dia.addEventListener('pointermove', (e) => {
  if (camChai || (e.pointerType !== 'mouse' && !e.buttons)) return;
  luot++; lauTheo(e);
});
for (const t of ['pointerup', 'pointerleave', 'pointercancel']) dia.addEventListener(t, nhaTay);

$('rua-giup').addEventListener('click', () => {
  if (camChai) traChai();
  if (coXa) { ruaGiup(); return; }
  nhacChai();                                     // chưa có nước rửa thì xịt vài cái trước
  const cua = luot, cho = [[0.35, 0.4], [0.6, 0.35], [0.5, 0.62]];
  cho.forEach(([x, y], i) => setTimeout(() => {
    if (cua !== luot || !camChai) return;
    const k = dia.getBoundingClientRect(); hinhChai.style.transitionDuration = '.18s'; xit(k.left + x * k.width, k.top + y * k.height);
  }, 160 + i * 260));
  setTimeout(() => { if (cua === luot && camChai) { traChai(); ruaGiup(); } }, 1050);
});
function ruaGiup() {
  nhaTay();
  const cua = ++luot;
  // đi xoắn ốc từ giữa ra rồi vòng thêm một lượt sát mép để phủ hết đĩa
  const duong = [];
  for (let g = 0; g < 2 * Math.PI * 4.95; g += 0.02 / Math.max(0.05, Math.min(0.465, g * 0.0191))) {
    const bk = Math.min(0.465, g * 0.0191);
    duong.push([0.5 + bk * Math.cos(g), 0.5 + bk * Math.sin(g)]);
  }
  if (itCuDong.matches) { for (const d of duong) lau(...d); return; }
  let t = 0;
  const chayTiep = () => {
    if (cua !== luot) return;
    for (let k = 0; k < 3 && t < duong.length; k++) lau(...duong[t++]);
    if (t < duong.length) requestAnimationFrame(chayTiep);
  };
  chayTiep();
}
let rongCu = 0;
new ResizeObserver(() => { goc = null; if (Math.abs(dia.clientWidth - rongCu) > 2) { rongCu = dia.clientWidth; if (!sach) lamBan(); } }).observe(dia);
addEventListener('pageshow', (e) => { if (e.persisted) lamBan(); });
}

/* ---------- Dải sản phẩm trượt khi chuột ở hai mép ----------
   Chuột ở mép phải thì dải chạy tới, mép trái thì chạy về, càng sát mép càng nhanh.
   Chuột ở giữa thì dải đứng yên. Điện thoại vẫn vuốt tay như cũ. */
{
  const day = document.querySelector('.day');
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
  day.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || e.buttons || !(e.movementX || e.movementY)) return;
    const o = day.getBoundingClientRect(), x = e.clientX - o.left;
    const mep = Math.min(220, o.width * 0.16);                  // bề rộng vùng mép
    const sau = x < mep ? x / mep - 1 : x > o.width - mep ? (x - o.width) / mep + 1 : 0;
    const trenThanh = e.clientY > o.top + day.clientHeight;     // đang ở thanh cuộn
    muon = !sau || trenThanh ? 0 : Math.sign(sau) * NHANH * (0.3 + 0.7 * Math.abs(sau));
    if (muon && !khung) { dangO = day.scrollLeft; truocDo = performance.now(); khung = requestAnimationFrame(truot); }
  });
  day.addEventListener('pointerleave', () => { muon = 0; });
  for (const viec of ['wheel', 'pointerdown', 'keydown']) day.addEventListener(viec, dung, { passive: true });
  document.querySelector('.loc').addEventListener('click', dung);
}

/* ---------- Đầu trang: hai dòng nước rửa ----------
   Tự đổi sau mỗi 6 giây; trỏ chuột vào thì tạm dừng, bấm chọn hoặc cuộn qua thì thôi. */
{
  const khu = document.getElementById('mo-dau'), chon = khu.querySelector('.md-chon');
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
  nut.forEach((n, i) => n.addEventListener('click', () => { thoi(); doi(i); }));
  // nhịp 6 giây nằm trong css (animation "dem"), chạy hết thì đổi
  chon.addEventListener('animationend', (e) => { if (e.animationName === 'dem') doi((dang + 1) % nut.length); });
  khu.addEventListener('focusin', thoi);
  new IntersectionObserver(([o]) => { if (!o.isIntersecting) thoi(); }).observe(khu);
  chon.classList.add('tu-chay');
}
