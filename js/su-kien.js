{
const $ = (id) => document.getElementById(id);
/* ---------- Thứ bảy gần nhất ---------- */
const t7 = new Date(); t7.setDate(t7.getDate() + (6 - t7.getDay()));
$('t7-ngay').textContent = t7.getDate(); $('t7-thang').textContent = `Thứ bảy, tháng ${t7.getMonth() + 1}`;
}
