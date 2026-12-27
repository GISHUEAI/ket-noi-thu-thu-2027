// Nhận đăng ký từ trang và chuyển thẳng vào Google Form. Không lưu lại dữ liệu.
const FORM = 'https://docs.google.com/forms/d/e/1FAIpQLSc6lVaC1zbbPZAli_tudYdIe8tsOtFDhLiMzbtVVTnN5Gcjbg/formResponse';
const ENTRY = { hoten: 585679138, donvi: 2098356235, email: 1299032165, sdt: 1273260901, nhom: 1746502054, ok: 1114284503 };

async function send(d) {
  const body = new URLSearchParams({ fvv: '1', pageHistory: '0' });
  for (const k in ENTRY) body.set('entry.' + ENTRY[k], d[k]);
  const r = await fetch(FORM, { method: 'POST', body, signal: AbortSignal.timeout(9000) });
  // Google trả 200 tại /formResponse khi đã ghi nhận; 400 khi dữ liệu sai; chuyển hướng khi form đóng hoặc bắt đăng nhập
  return { status: r.status, path: new URL(r.url).pathname.split('/').pop(), ok: r.status === 200 && new URL(r.url).pathname.endsWith('/formResponse') };
}

module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET' && process.env.VERCEL && req.query.kiemtra === '1') {
    // KIỂM TRA TẠM: gửi nhóm đối tượng không hợp lệ, Google phải từ chối nên không tạo phiếu nào
    try { return res.status(200).json(await send({ hoten: 'x', donvi: 'x', email: 'x', sdt: 'x', nhom: 'khong-hop-le', ok: '' })); }
    catch (e) { return res.status(200).json({ error: String(e) }); }
  }
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const b = req.body && typeof req.body === 'object' ? req.body : {};
  const d = {};
  for (const k in ENTRY) {
    d[k] = typeof b[k] === 'string' ? b[k].trim() : '';
    if (!d[k] || d[k].length > 300) return res.status(400).json({ ok: false });
  }
  if (b.website) return res.status(400).json({ ok: false }); // ô bẫy chống thư rác
  try {
    const r = await send(d);
    if (!r.ok) console.error('Google Form từ chối', r.status, r.path);
    return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
  } catch (e) {
    console.error('Không gửi được tới Google Form', e.name);
    return res.status(502).json({ ok: false });
  }
};
