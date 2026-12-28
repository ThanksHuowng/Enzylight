{
const $ = (id) => document.getElementById(id);
/* ---------- Điền sẵn chai hoặc nhu cầu đã chọn ở trang khác ---------- */
try {
  const o = sessionStorage.getItem('chai'), l = sessionStorage.getItem('loai'), so = +sessionStorage.getItem('so') || 1;
  if (['sl1', 'sl2', 'hai'].includes(o)) for (const id of ['sl1', 'sl2']) $(id).value = o === 'hai' || id === o ? so : 0;
  for (const r of document.querySelectorAll('[name=loai]')) if (r.value === l) r.checked = true;
  sessionStorage.removeItem('chai'); sessionStorage.removeItem('loai'); sessionStorage.removeItem('so');
} catch {}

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
