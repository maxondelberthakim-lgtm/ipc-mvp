/* ============================================================
   IPC API di Cloudflare Workers.
   - Worker: terima POST {fn,args,idKlien} (kontrak sama dengan Apps Script /exec),
     teruskan ke satu Durable Object "ipc" yang memegang seluruh database.
   - GET /foto/<id>.jpg : foto bukti (disimpan di SQLite Durable Object).
   - Durable Object: logika .gs asli + SQLite; cron harian → backup JSON ke Workers KV (35 hari).
   Semua di paket gratis tanpa kartu kredit (R2 tidak dipakai karena butuh langganan).
   ============================================================ */
import { DurableObject } from 'cloudflare:workers';
import { Mesin } from './mesin.js';

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, X-Admin-Key',
  'Access-Control-Max-Age': '86400'
};
function json(teks, status) {
  return new Response(teks, { status: status || 200, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...CORS } });
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });

    if (req.method === 'GET' && url.pathname.startsWith('/foto/')) {
      const m = /^\/foto\/([a-z0-9]+)\.jpg$/.exec(url.pathname);
      if (!m) return new Response('Tidak ada', { status: 404 });
      const stub = env.IPC_DB.get(env.IPC_DB.idFromName('ipc'), { locationHint: env.LOKASI || 'apac' });
      const f = await stub.ambilFoto(m[1]);
      if (!f) return new Response('Tidak ada', { status: 404 });
      const h = new Headers(CORS);
      h.set('Content-Type', f.mime || 'image/jpeg');
      h.set('Cache-Control', 'public, max-age=31536000, immutable');
      return new Response(f.data, { headers: h });
    }

    /* v12: dokumen (invoice / PO / SO / v12.9 surat jalan) — halaman cetak publik dengan token rahasia; link ini yang dikirim ke WA */
    if (req.method === 'GET' && url.pathname.startsWith('/dok/')) {
      const m = /^\/dok\/([a-z0-9]{16,40})$/.exec(url.pathname);
      if (!m) return new Response('Tidak ada', { status: 404 });
      const stub = env.IPC_DB.get(env.IPC_DB.idFromName('ipc'), { locationHint: env.LOKASI || 'apac' });
      const d = await stub.ambilDokumen(m[1]);
      const h = new Headers({ 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' });
      if (!d) return new Response(halamanDokumen(null), { status: 404, headers: h });
      return new Response(halamanDokumen(d, url.searchParams.has('unduh')), { headers: h });
    }

    if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/ping')) {
      return json(JSON.stringify({ ok: true, data: { layanan: 'IPC API', waktu: new Date().toISOString(), colo: req.cf?.colo || '' } }));
    }

    if (req.method !== 'POST') return json(JSON.stringify({ ok: false, error: 'Metode tidak didukung' }), 405);

    /* Rute admin (impor/ekspor/backup) hanya dengan kunci rahasia dari `wrangler secret put ADMIN_KEY` */
    if (url.pathname.startsWith('/admin/')) {
      if (!env.ADMIN_KEY || req.headers.get('X-Admin-Key') !== env.ADMIN_KEY) return json(JSON.stringify({ ok: false, error: 'Tidak diizinkan' }), 403);
    } else if (url.pathname !== '/' && url.pathname !== '/exec') {
      return json(JSON.stringify({ ok: false, error: 'Tidak ada' }), 404);
    }

    const id = env.IPC_DB.idFromName('ipc');
    const stub = env.IPC_DB.get(id, { locationHint: env.LOKASI || 'apac' });
    const body = await req.text();
    const teks = await stub.tangani(url.pathname, body, url.origin);
    return json(teks);
  },

  /* Cron (wrangler.jsonc: 02:00 WIB = 19:00 UTC): backup harian */
  async scheduled(ev, env, ctx) {
    const stub = env.IPC_DB.get(env.IPC_DB.idFromName('ipc'), { locationHint: env.LOKASI || 'apac' });
    ctx.waitUntil(stub.backup());
  }
};

export class IpcDb extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.env = env;
    this.mesin = null;
    this.hangat = null;
  }

  siapkan(asal) {
    if (!this.mesin) {
      const t0 = Date.now();
      this.mesin = new Mesin({ sql: this.ctx.storage.sql, asalFoto: asal, log: (a, b) => console.log('[ipc]', a, JSON.stringify(b)) });
      console.log('[ipc] mesin siap', Date.now() - t0, 'ms');
    }
    this.mesin.asalFoto = asal;
    /* tetap di memori selama jam kerja: timer 30 dtk mencegah hibernasi; batas gratis 13.000 GB-s/hari > 24 jam × 128 MB, jadi aman berapa pun lamanya */
    if (this.hangat) clearTimeout(this.hangat);
    this.hangat = setTimeout(() => { this.hangat = null; }, 30000);
    return this.mesin;
  }

  async ambilFoto(id) { return this.siapkan(this.mesin ? this.mesin.asalFoto : '').ambilFoto(id); }
  async ambilDokumen(token) { const m = this.siapkan(this.mesin ? this.mesin.asalFoto : ''); return m.fns.ambilDokumenPublik_(token) || null; }

  /** RPC dari Worker. Mengembalikan teks JSON persis format Apps Script. */
  async tangani(path, body, asal) {
    const m = this.siapkan(asal);
    if (path.startsWith('/admin/')) return this.admin(path, body, m);
    let b;
    try { b = JSON.parse(body || '{}'); } catch (e) { return JSON.stringify({ ok: false, error: 'Badan permintaan bukan JSON' }); }
    const t0 = Date.now();
    const teks = m.panggil(b.fn, b.args || [], b.idKlien);
    console.log('[ipc]', b.fn, Date.now() - t0, 'ms', teks.length, 'B');
    return teks;
  }

  async admin(path, body, m) {
    try {
      if (path === '/admin/ekspor') return JSON.stringify({ ok: true, data: m.eksporSemua() });
      if (path === '/admin/impor') {
        const data = JSON.parse(body);
        if (!data || typeof data !== 'object' || !data.Master_Item) throw new Error('Data impor tidak valid (butuh objek {sheet: rows}).');
        return JSON.stringify({ ok: true, data: m.imporSemua(data) });
      }
      if (path === '/admin/backup') return JSON.stringify({ ok: true, data: await this.backup() });
      if (path === '/admin/info') {
        const sheets = {};
        Object.keys(m.SS.sheets).forEach((n) => { sheets[n] = m.SS.sheets[n].rows.length - 1; });
        const chunk = m.sql.exec('SELECT COUNT(*) AS n FROM chunk').toArray()[0].n;
        return JSON.stringify({ ok: true, data: { versi: m.vars.APP.versi, sheets, chunk, foto: m.statistikFoto(), skema: m.props.get('SKEMA_VERSI'), backupTerakhir: m.props.get('BACKUP_TERAKHIR') || '' } });
      }
      if (path === '/admin/daftarBackup') {
        const l = await this.env.BACKUP.list({ prefix: 'backup/' });
        return JSON.stringify({ ok: true, data: l.keys.map((k) => k.name).sort().reverse() });
      }
      if (path === '/admin/ambilBackup') {
        const b = JSON.parse(body || '{}');
        const teks = await this.env.BACKUP.get(String(b.key || ''));
        if (teks === null) throw new Error('Backup tidak ada: ' + b.key);
        return teks;
      }
      if (path === '/admin/jalankan') {           // fungsi pemeliharaan yang di Apps Script dijalankan dari editor (resetUntukGoLive, seedUlangMaster, migrasiSkema)
        const b = JSON.parse(body || '{}');
        const boleh = { resetUntukGoLive: 1, seedUlangMaster: 1, migrasiSkema: 1, setupSistem: 1, hitungUlangHpp: 1, hapusTransaksiSebelum: 1, gabungItem: 1, saldoAwalKas: 1 };
        if (!boleh[b.fn]) throw new Error('Fungsi tidak diizinkan: ' + b.fn);
        let hasil = m.fns[b.fn].apply(null, b.args || []);
        if (b.fn === 'hapusTransaksiSebelum' || b.fn === 'resetUntukGoLive') hasil = Object.assign({}, hasil || {}, { foto: m.bersihkanFotoYatim() });
        m.simpan();
        return JSON.stringify({ ok: true, data: hasil === undefined ? null : hasil });
      }
      throw new Error('Rute admin tidak dikenal');
    } catch (e) {
      m.simpan();
      return JSON.stringify({ ok: false, error: (e && e.message) || String(e) });
    }
  }

  /** Backup seluruh database (JSON) ke Workers KV: backup/IPC Backup YYYY-MM-DD HH.mm.json, kedaluwarsa otomatis 35 hari. */
  async backup() {
    const m = this.siapkan(this.mesin ? this.mesin.asalFoto : '');
    if (!this.env.BACKUP) throw new Error('KV backup belum dipasang.');
    const nama = 'IPC Backup ' + m.stempel();
    const key = 'backup/' + nama + '.json';
    await this.env.BACKUP.put(key, JSON.stringify({ versi: m.vars.APP.versi, waktu: new Date().toISOString(), data: m.eksporSemua() }), { expirationTtl: 35 * 86400 });
    const daftar = await this.env.BACKUP.list({ prefix: 'backup/' });
    m.props.set('BACKUP_TERAKHIR', nama);
    m.props.set('BACKUP_JUMLAH', String(daftar.keys.length));
    m.props.set('BACKUP_TERPASANG', 'YA');
    try { m.fns.catatLog_('BACKUP', nama, daftar.keys.length + ' salinan'); m.simpan(); } catch (e) {}
    m.bersihkanIdem();
    return nama;
  }
}


/* ================= v12: halaman dokumen (invoice / PO) ================= */
function esc(v) { return String(v === undefined || v === null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function rp(n) { n = Math.round(Number(n) || 0); return 'Rp ' + n.toLocaleString('id-ID'); }
function kg(n) { n = Number(n) || 0; return n.toLocaleString('id-ID', { maximumFractionDigits: 3 }); }
function tglId(s) {
  if (!s) return '';
  const d = new Date(String(s).slice(0, 10) + 'T00:00:00');
  if (isNaN(d)) return String(s);
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}
function halamanDokumen(d, unduh) {
  const css = `*{box-sizing:border-box}body{margin:0;font:14px/1.5 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#111;background:#f3f4f6}
  .bar{position:sticky;top:0;background:#0f766e;color:#fff;padding:10px 14px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;z-index:5}
  .bar b{flex:1;min-width:160px}.bar button{background:#fff;color:#0f766e;border:0;border-radius:8px;padding:8px 14px;font-weight:700;cursor:pointer;font-size:14px}.bar button.sec{background:rgba(255,255,255,.18);color:#fff}
  .sheet{background:#fff;max-width:800px;margin:16px auto;padding:28px 32px;box-shadow:0 2px 12px rgba(0,0,0,.08)}
  h1{font-size:24px;margin:0 0 2px;letter-spacing:.5px}.kop{display:flex;justify-content:space-between;gap:16px;border-bottom:3px solid #0f766e;padding-bottom:12px;margin-bottom:16px}
  .kop .p{font-size:12.5px;color:#374151;white-space:pre-line}.meta{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:16px;font-size:13px}
  .meta .k{color:#6b7280;font-size:11.5px;text-transform:uppercase;letter-spacing:.4px}.meta .v{font-weight:600;white-space:pre-line}
  table{width:100%;border-collapse:collapse;font-size:13px}th,td{padding:8px 6px;border-bottom:1px solid #e5e7eb;text-align:left;vertical-align:top}
  th{background:#f9fafb;font-size:11.5px;text-transform:uppercase;letter-spacing:.4px;color:#374151}td.n,th.n{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
  tfoot td{font-weight:700;border-top:2px solid #111;border-bottom:0}.small{font-size:11.5px;color:#6b7280}.catatan{margin-top:18px;font-size:12.5px;white-space:pre-line;color:#374151}
  .ttd{display:flex;justify-content:space-between;margin-top:40px;font-size:12.5px}.ttd>div{width:40%;text-align:center}.ttd .garis{border-top:1px solid #111;margin-top:56px;padding-top:4px}.ttd3>div{width:30%}
  .batal{max-width:600px;margin:60px auto;background:#fff;padding:32px;text-align:center;border-radius:12px}
  @media print{body{background:#fff}.bar{display:none}.sheet{box-shadow:none;margin:0;max-width:none;padding:0}@page{margin:14mm}}`;
  if (!d) return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Dokumen tidak ditemukan</title><style>${css}</style></head><body><div class="batal"><h2>Dokumen tidak ditemukan</h2><p>Link salah atau dokumen sudah dihapus.</p></div></body></html>`;
  if (d.dibatalkan) return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Dokumen dibatalkan</title><style>${css}</style></head><body><div class="batal"><h2>${esc(d.nomor)} sudah dibatalkan</h2><p>Minta dokumen yang baru ke pengirim.</p></div></body></html>`;
  if (d.jenis === 'LAPORAN') return halamanLaporan(d, unduh, css);   // v13.6: laporan keuangan (piutang / hutang / arus kas / pembayaran)
  const inv = d.jenis === 'INVOICE', isSo = d.jenis === 'SO', isSj = d.jenis === 'SJ', judul = inv ? 'INVOICE' : isSo ? 'SALES ORDER' : isSj ? 'SURAT JALAN' : 'PURCHASE ORDER', per = d.perusahaan || {}, pihak = d.pihak || {};
  const dasarTop = d.topHari ? (d.topDari === 'DOKUMEN' ? (d.jenis === 'PO' ? 'dari tanggal PO' : 'dari tanggal SO') : (d.jenis === 'PO' ? 'dari tanggal barang diterima' : 'dari tanggal barang dikirim')) : '';
  const adaBal = (d.baris || []).some((b) => b.bal > 0), adaUkuran = (d.baris || []).some((b) => b.ukuran);
  const baris = (d.baris || []).map((b, i) => `<tr><td>${i + 1}</td><td>${esc(b.nama)}${b.ukuran ? `<div class="small">Ukuran ${esc(b.ukuran)}</div>` : ''}${b.spesifikasi ? `<div class="small">${esc(b.spesifikasi)}</div>` : ''}</td>` +
    (adaBal ? `<td class="n">${kg(b.bal)}</td>` : '') + `<td class="n">${kg(b.qty)}</td>` + (isSj ? '' : `<td class="n">${rp(b.harga)}</td><td class="n">${rp(b.nilai)}</td>`) + `</tr>`).join('');
  const top = d.topHari ? d.topHari + ' hari ' + dasarTop : 'Tunai';
  const meta = isSj
    ? [['Nomor surat jalan', d.nomor], ['Tanggal', tglId(d.tanggal)], ['Tanggal kirim', tglId(d.tanggalKirim)], [d.sumber === 'DAUR' ? 'Referensi daur ulang' : 'Referensi SO', d.sumber === 'DAUR' ? d.ref : d.noSo], ['Kendaraan / sopir', d.pengangkut]]
    : inv
    ? [['Nomor invoice', d.nomor], ['Tanggal', tglId(d.tanggal)], ['Referensi SO', d.ref], ['Tanggal kirim', tglId(d.tanggalKirim)], ['Termin (TOP)', top], ['Jatuh tempo', tglId(d.jatuhTempo)]]
    : isSo
    ? [['Nomor SO', d.nomor], ['Tanggal SO', tglId(d.tanggalRef || d.tanggal)], ['Tanggal kirim', tglId(d.tanggalKirim)], ['Termin (TOP)', top], ['Jatuh tempo', tglId(d.jatuhTempo)]]
    : [['Nomor PO', d.nomor], ['Tanggal', tglId(d.tanggal)], ['Perkiraan datang', tglId(d.perkiraanDatang)], ['Termin (TOP)', top], ['Jatuh tempo', tglId(d.jatuhTempo)]];
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(judul)} ${esc(d.nomor)} — ${esc(per.nama || '')}</title><style>${css}</style></head><body>
<div class="bar"><b>${esc(judul)} ${esc(d.nomor)}</b><button id="btnPdf" onclick="unduhPdf()">⬇ Download PDF</button><button class="sec" onclick="window.print()">🖨 Cetak</button></div>
<div class="sheet" id="lembar">
  <div class="kop"><div><h1>${esc(per.nama || 'H-Plast')}</h1><div class="p">${esc([per.alamat, per.telp, per.email].filter(Boolean).join('\n'))}</div></div>
    <div style="text-align:right"><div style="font-size:20px;font-weight:800;color:#0f766e">${esc(judul)}</div><div class="small">${esc(d.nomor)}</div></div></div>
  <div class="meta"><div><div class="k">${esc(pihak.label || (inv ? 'Customer' : 'Supplier'))}</div><div class="v">${esc(pihak.nama || '')}</div>${isSj ? '<div class="k" style="margin-top:10px">Keterangan</div><div class="v" style="font-weight:500">Barang di bawah ini telah dikirim dalam keadaan baik dan lengkap. Mohon diperiksa dan ditandatangani oleh penerima.</div>' : ''}</div>
    <div>${meta.filter((m) => m[1]).map((m) => `<div class="k">${esc(m[0])}</div><div class="v">${esc(m[1])}</div>`).join('')}</div></div>
  <table><thead><tr><th>#</th><th>Item</th>${adaBal ? '<th class="n">Bal</th>' : ''}<th class="n">Kg</th>${isSj ? '' : '<th class="n">Harga / kg</th><th class="n">Jumlah</th>'}</tr></thead>
  <tbody>${baris}</tbody>
  <tfoot><tr><td colspan="2">Total${adaBal ? ` <span class="small">(1 bal = ${kg(d.kgPerBal)} kg)</span>` : ''}</td>${adaBal ? `<td class="n">${kg(d.totalBal)}</td>` : ''}<td class="n">${kg(d.totalKg)}</td>${isSj ? '' : `<td></td><td class="n">${rp(d.total)}</td>`}</tr></tfoot></table>
  ${inv && per.bank ? `<div class="catatan"><b>Pembayaran</b>\n${esc(per.bank)}</div>` : ''}
  ${d.catatan ? `<div class="catatan">${esc(d.catatan)}</div>` : ''}
  ${d.catatanBawah ? `<div class="catatan small">${esc(d.catatanBawah)}</div>` : ''}
  ${isSj
    ? `<div class="ttd ttd3"><div><div class="garis">Pengirim<br><span class="small">${esc(per.nama || '')} · ${esc(d.dibuatOleh || '')}</span></div></div><div><div class="garis">Sopir / ekspedisi<br><span class="small">${esc(d.pengangkut || '')}</span></div></div><div><div class="garis">Penerima<br><span class="small">${esc(pihak.nama || '')}</span></div></div></div>`
    : `<div class="ttd"><div><div class="garis">${esc(per.nama || '')}<br><span class="small">${esc(d.dibuatOleh || '')}</span></div></div><div><div class="garis">${esc(pihak.nama || '')}</div></div></div>`}
  <div class="small" style="margin-top:24px">Dibuat ${esc(d.waktu || '')} · ${isSj ? 'surat jalan / delivery order — bukan bukti tagihan' : esc(judul.toLowerCase()) + ' tanpa PPN'}</div>
</div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
<script>
var NAMA_PDF = ${JSON.stringify((judul + ' ' + d.nomor).replace(/[^A-Za-z0-9 _-]+/g, '-').replace(/\s+/g, '_') + '.pdf')};
function unduhPdf(){
  var b = document.getElementById('btnPdf');
  if (!window.html2pdf) { window.print(); return; }
  b.disabled = true; b.textContent = 'Menyiapkan PDF…';
  html2pdf().set({ margin: [10, 10, 12, 10], filename: NAMA_PDF, image: { type: 'jpeg', quality: 0.96 },
    html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' }, jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
    pagebreak: { mode: ['css', 'legacy'] } })
    .from(document.getElementById('lembar')).save()
    .then(function(){ b.disabled = false; b.textContent = '⬇ Download PDF'; })
    .catch(function(){ b.disabled = false; b.textContent = '⬇ Download PDF'; window.print(); });
}
${unduh ? "window.addEventListener('load', function(){ setTimeout(unduhPdf, 300); });" : ''}
</script>
</body></html>`;
}

/* ================= v13.6: halaman laporan keuangan (cetak / PDF) =================
   Bentuknya mengikuti rekap yang selama ini dibuat manual: piutang per customer dengan cicilan berwarna merah,
   arus kas sebagai tabel bernomor + rincian per kelompok. */
function tglPendekId(s) {
  if (!s) return '';
  const d = new Date(String(s).slice(0, 10) + 'T00:00:00');
  if (isNaN(d)) return String(s);
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: '2-digit' });
}
function angkaId(n) { return Math.round(Number(n) || 0).toLocaleString('id-ID'); }
function halamanLaporan(d, unduh, css) {
  const per = d.perusahaan || {}, x = d.data || {}, jenis = d.laporan;
  const cssLap = `.lap h2{font-size:15px;margin:22px 0 6px;display:flex;justify-content:space-between;gap:12px;align-items:baseline}.lap h2 small{font-size:11.5px;font-weight:500;color:#6b7280}
  .lap table{margin-bottom:6px;border:1px solid #9ca3af}.lap th,.lap td{border:1px solid #d1d5db;padding:6px 8px}.lap th{text-align:center}.lap td.c{text-align:center;white-space:nowrap}
  .lap tr.cicil td{color:#b91c1c}.lap tfoot td{border-top:2px solid #111}.lap .blok{break-inside:avoid;page-break-inside:avoid}
  .lap{min-width:756px}.ringkas{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin:4px 0 8px}.ringkas>div{border:1px solid #e5e7eb;border-radius:8px;padding:10px 12px}.ringkas .k{font-size:11px;color:#6b7280;text-transform:uppercase;letter-spacing:.4px}.ringkas .v{font-size:16px;font-weight:700;font-variant-numeric:tabular-nums}
  .ringkas .v.m{color:#b91c1c}.lap.lebar{min-width:1060px;max-width:1100px}.kop .small{white-space:pre-line}`;
  let sub = '', isi = '';
  if (jenis === 'UMUM') {
    /* v13.8: laporan per tab menu Laporan (Laporan.gs) — satu bentuk: ringkas + tabel + catatan */
    const sel = (v, f) => v === '' || v === null || v === undefined ? '' : f === 'tgl' ? esc(tglPendekId(v)) : f === 'kg' ? kg(v) : f === 'rp' ? angkaId(v) : f === 'pct' ? esc(String(v).replace('.', ',')) + ' %' : f === 'n' ? esc(Number(v).toLocaleString('id-ID')) : esc(v);
    const nilaiR = (r) => r.fmt === 'kg' ? kg(r.nilai) + ' kg' : r.fmt === 'rp' ? rp(r.nilai) : r.fmt === 'pct' ? esc(String(r.nilai).replace('.', ',')) + ' %' : esc(Number(r.nilai || 0).toLocaleString('id-ID'));
    const kanan = (f) => f === 'kg' || f === 'rp' || f === 'n' || f === 'pct';
    const rg = x.ringkas || [];
    sub = x.sub || '';
    isi = (rg.length ? `<div class="ringkas" style="grid-template-columns:repeat(${Math.min(rg.length, 4)},1fr)">` + rg.map((r) => `<div><div class="k">${esc(r.label)}</div><div class="v${Number(r.nilai) < 0 ? ' m' : ''}">${nilaiR(r)}</div></div>`).join('') + '</div>' : '') +
      (x.tabel || []).map((t) => {
        const kol = t.kolom || [];
        return `<div${(t.baris || []).length < 25 ? ' class="blok"' : ''}>${t.judul ? `<h2><span>${esc(t.judul)}</span></h2>` : ''}<table><thead><tr><th style="width:4%">No</th>` +
          kol.map((c) => `<th${kanan(c.fmt) ? ' class="n"' : ''}>${esc(c.label)}${c.fmt === 'rp' ? ' (Rp)' : ''}</th>`).join('') + '</tr></thead><tbody>' +
          ((t.baris || []).length ? t.baris.map((b, i) => `<tr><td class="c">${i + 1}</td>` + kol.map((c, j) => `<td${kanan(c.fmt) ? ' class="n"' : c.fmt === 'tgl' ? ' class="c"' : ''}${(c.fmt === 'kg' || c.fmt === 'rp') && Number(b[j]) < 0 ? ' style="color:#b91c1c"' : ''}>${sel(b[j], c.fmt)}</td>`).join('') + '</tr>').join('')
            : `<tr><td colspan="${kol.length + 1}" class="c">Tidak ada data pada saringan ini.</td></tr>`) + '</tbody>' +
          (t.total && (t.baris || []).length ? '<tfoot><tr><td></td>' + kol.map((c, j) => `<td${kanan(c.fmt) ? ' class="n"' : ''}>${j === 0 ? esc(t.total[0]) : sel(t.total[j], c.fmt)}</td>`).join('') + '</tr></tfoot>' : '') + '</table></div>';
      }).join('') +
      (x.catatan || []).map((c) => `<p class="small">${esc(c)}</p>`).join('');
  } else if (jenis === 'PIUTANG' || jenis === 'HUTANG') {
    const piu = jenis === 'PIUTANG', pihak = piu ? 'customer' : 'supplier', noLabel = piu ? 'Nomor SO' : 'Nomor PO';
    sub = 'Posisi per ' + tglId(x.per);
    isi = `<div class="ringkas"><div><div class="k">Total ${piu ? 'piutang' : 'hutang'}</div><div class="v">${rp(x.total)}</div></div><div><div class="k">Sudah lewat jatuh tempo</div><div class="v${x.lewat > 0 ? ' m' : ''}">${rp(x.lewat)}</div></div><div><div class="k">Uang muka ${piu ? 'dari customer' : 'ke supplier'}</div><div class="v">${rp(x.totalUangMuka)}</div></div></div>` +
      ((x.grup || []).length ? '' : `<p class="small">Tidak ada ${piu ? 'piutang' : 'hutang'}: semua barang yang sudah ${piu ? 'dikirim' : 'diterima'} sudah dibayar.</p>`) +
      (x.grup || []).map((g) => `<div class="blok"><h2><span>${esc(g.pihak)}</span><small>${g.lewat > 0 ? 'lewat jatuh tempo ' + rp(g.lewat) : ''}</small></h2>
        <table><thead><tr><th style="width:17%">Tanggal</th><th style="width:25%">${noLabel}</th><th>Keterangan</th><th class="n" style="width:22%">Jumlah (Rp)</th></tr></thead><tbody>` +
        g.dok.map((k) => `<tr><td class="c">${esc(tglPendekId(k.tanggal))}</td><td>${esc(k.no)}</td><td>${kg(k.kg)} kg · ${k.topHari ? 'tempo ' + esc(k.topHari) + ' hari' + (k.jatuhTempo ? ', jatuh tempo ' + esc(tglPendekId(k.jatuhTempo)) : '') : 'tunai'}${k.lewatTempo ? ' · <b style="color:#b91c1c">LEWAT</b>' : ''}</td><td class="n">${angkaId(k.nilai)}</td></tr>` +
          (k.cicilan || []).map((c) => `<tr class="cicil"><td class="c">${esc(tglPendekId(c.tanggal))}</td><td>${c.saldoAwal ? 'Saldo awal' : 'Pembayaran'} ${esc(k.no)}</td><td>${c.saldoAwal ? '' : esc(c.metode === 'TUNAI' ? 'tunai' : c.metode === 'GIRO' ? 'giro' : 'transfer')}</td><td class="n">(${angkaId(c.jumlah)})</td></tr>`).join('')).join('') +
        `</tbody><tfoot><tr><td colspan="3" style="text-align:center">Total ${esc(g.pihak)}</td><td class="n">${rp(g.total)}</td></tr></tfoot></table></div>`).join('') +
      ((x.uangMuka || []).length ? `<div class="blok"><h2><span>Uang muka ${piu ? 'dari customer' : 'ke supplier'}</span><small>sudah dibayar, barang belum ${piu ? 'dikirim' : 'diterima'}</small></h2>
        <table><thead><tr><th style="width:17%">Tanggal</th><th style="width:25%">${noLabel}</th><th>${piu ? 'Customer' : 'Supplier'}</th><th class="n" style="width:22%">Uang muka (Rp)</th></tr></thead><tbody>` +
        x.uangMuka.map((m) => `<tr><td class="c">${esc(tglPendekId(m.tanggal))}</td><td>${esc(m.no)}</td><td>${esc(m.pihak)}</td><td class="n">${angkaId(m.uangMuka)}</td></tr>`).join('') +
        `</tbody><tfoot><tr><td colspan="3" style="text-align:center">Total uang muka</td><td class="n">${rp(x.totalUangMuka)}</td></tr></tfoot></table></div>` : '') +
      `<p class="small">Piutang / hutang dihitung dari barang yang sudah ${piu ? 'dikirim' : 'diterima'} dikurangi pembayaran ${pihak} yang sudah dicatat.</p>`;
  } else if (jenis === 'KAS') {
    sub = tglId(x.dari) + ' sampai ' + tglId(x.sampai);
    isi = `<div class="ringkas"><div><div class="k">Uang masuk</div><div class="v">${rp(x.masuk)}</div></div><div><div class="k">Uang keluar</div><div class="v">${rp(x.keluar)}</div></div><div><div class="k">Selisih</div><div class="v${x.bersih < 0 ? ' m' : ''}">${rp(x.bersih)}</div></div></div>
      <table><thead><tr><th style="width:5%">No</th><th style="width:13%">Tanggal</th><th>Nama</th><th>Keterangan</th><th class="n" style="width:17%">Masuk (Rp)</th><th class="n" style="width:17%">Keluar (Rp)</th></tr></thead><tbody>` +
      ((x.baris || []).length ? x.baris.map((b, i) => `<tr><td class="c">${i + 1}</td><td class="c">${esc(tglPendekId(b.tanggal))}</td><td>${esc(b.pihak || '-')}</td><td>${esc([b.ref, b.jenis === 'LAIN' ? b.kelompok : '', b.keterangan].filter(Boolean).join(' · '))}</td><td class="n">${b.arah === 'MASUK' ? angkaId(b.jumlah) : ''}</td><td class="n">${b.arah === 'KELUAR' ? angkaId(b.jumlah) : ''}</td></tr>`).join('') : '<tr><td colspan="6" class="c">Tidak ada catatan pada rentang ini.</td></tr>') +
      `</tbody><tfoot><tr><td colspan="4" style="text-align:center">Total</td><td class="n">${rp(x.masuk)}</td><td class="n">${rp(x.keluar)}</td></tr></tfoot></table>
      <div class="blok"><h2><span>Rincian</span></h2><table><tbody>` +
      (x.rincian || []).map((r, i) => `<tr><td class="c" style="width:5%">${i + 1}</td><td>${esc(r.kelompok)}</td><td class="c" style="width:14%">${r.arah === 'MASUK' ? 'masuk' : 'keluar'}</td><td class="n" style="width:24%">${rp(r.jumlah)}</td></tr>`).join('') +
      `</tbody></table></div><p class="small">Berisi pembayaran SO dan PO yang dicatat, ditambah pendapatan dan pengeluaran lain. Saldo awal tidak dihitung.</p>`;
  } else if (jenis === 'REKAP_JUAL' || jenis === 'REKAP_BELI') {
    const jual = jenis === 'REKAP_JUAL', stBayar = { BELUM: 'belum dibayar', SEBAGIAN: 'dibayar sebagian', LUNAS: 'lunas', LEBIH: 'lunas', TANPA: '-' };
    sub = tglId(x.dari) + ' sampai ' + tglId(x.sampai);
    isi = `<div class="ringkas"><div><div class="k">Jumlah ${jual ? 'pengiriman' : 'penerimaan'}</div><div class="v">${(x.baris || []).length}</div></div><div><div class="k">Total kg</div><div class="v">${kg(x.totalKg)} kg</div></div><div><div class="k">Total nilai</div><div class="v">${rp(x.total)}</div></div></div>
      <table><thead><tr><th style="width:4%">No</th><th style="width:9%">Tanggal</th><th>${jual ? 'Customer' : 'Supplier'}</th><th style="width:13%">No. surat jalan</th><th style="width:13%">${jual ? 'No. SO' : 'No. PO'}</th><th>Keterangan</th><th class="n" style="width:13%">Jumlah (Rp)</th><th style="width:10%">Tempo</th><th style="width:10%">Bayar</th></tr></thead><tbody>` +
      ((x.baris || []).length ? x.baris.map((b, i) => `<tr><td class="c">${i + 1}</td><td class="c">${esc(tglPendekId(b.tanggal))}</td><td>${esc(b.pihak)}</td><td>${esc(b.nomor || '-')}</td><td>${esc(b.no)}</td><td>${(b.barang || []).map((g) => esc(g.nama) + ' ' + kg(g.kg) + ' kg').join('<br>')}</td><td class="n">${angkaId(b.jumlah)}</td><td class="c">${b.topHari ? 'Tempo ' + esc(b.topHari) + ' hari' : 'Cash'}</td><td class="c"${b.statusBayar === 'BELUM' || b.statusBayar === 'SEBAGIAN' ? ' style="color:#b91c1c"' : ''}>${esc(stBayar[b.statusBayar] || '-')}${b.lewatTempo ? '<br><b>lewat tempo</b>' : ''}</td></tr>`).join('')
        : `<tr><td colspan="9" class="c">Tidak ada barang ${jual ? 'keluar' : 'masuk'} pada rentang ini.</td></tr>`) +
      `</tbody><tfoot><tr><td colspan="5" style="text-align:center">Total</td><td>${kg(x.totalKg)} kg</td><td class="n">${rp(x.total)}</td><td colspan="2"></td></tr></tfoot></table>` +
      ((x.perBarang || []).length ? `<div class="blok"><h2><span>Rincian per barang</span></h2><table><thead><tr><th style="width:5%">No</th><th>Barang</th><th class="n" style="width:20%">Kg</th><th class="n" style="width:24%">Jumlah (Rp)</th></tr></thead><tbody>` +
        x.perBarang.map((g, i) => `<tr><td class="c">${i + 1}</td><td>${esc(g.nama)}</td><td class="n">${kg(g.kg)}</td><td class="n">${angkaId(g.jumlah)}</td></tr>`).join('') +
        `</tbody><tfoot><tr><td colspan="2" style="text-align:center">Total</td><td class="n">${kg(x.totalKg)}</td><td class="n">${rp(x.total)}</td></tr></tfoot></table></div>` : '') +
      (x.tanpaDokKg > 0 ? `<p class="small">Ada ${kg(x.tanpaDokKg)} kg ${jual ? 'barang keluar tanpa SO' : 'barang masuk tanpa PO'} pada rentang ini; tidak ada harganya sehingga tidak ikut di rekap.</p>` : '') +
      (x.returKg > 0 ? `<p class="small">Retur ${jual ? 'dari customer' : 'ke supplier'} pada rentang ini: ${kg(x.returKg)} kg (tidak mengurangi rekap).</p>` : '') +
      `<p class="small">Nilai = kg × harga ${jual ? 'SO' : 'PO / penerimaan'}. Status bayar per hari ini.</p>`;
  } else if (jenis === 'TAHUNAN') {
    const NB = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'], tt = x.total || {};
    sub = 'Tahun ' + esc(x.tahun);
    isi = `<div class="ringkas"><div><div class="k">Total penjualan</div><div class="v">${rp(tt.jual)}</div></div><div><div class="k">Total kg terjual</div><div class="v">${kg(tt.jualKg)} kg</div></div><div><div class="k">Total pembelian</div><div class="v">${rp(tt.beli)}</div></div></div>
      <table><thead><tr><th style="width:5%">No</th><th>Bulan</th><th class="n">Kg terjual</th><th class="n">Penjualan (Rp)</th><th class="n">Kg dibeli</th><th class="n">Pembelian (Rp)</th><th class="n">Uang masuk (Rp)</th><th class="n">Uang keluar (Rp)</th></tr></thead><tbody>` +
      (x.bulan || []).map((b, i) => `<tr><td class="c">${i + 1}.</td><td>${NB[i]}</td><td class="n">${b.jualKg ? kg(b.jualKg) : '-'}</td><td class="n">${b.jual ? angkaId(b.jual) : '-'}</td><td class="n">${b.beliKg ? kg(b.beliKg) : '-'}</td><td class="n">${b.beli ? angkaId(b.beli) : '-'}</td><td class="n">${b.masuk ? angkaId(b.masuk) : '-'}</td><td class="n">${b.keluar ? angkaId(b.keluar) : '-'}</td></tr>`).join('') +
      `</tbody><tfoot><tr><td colspan="2" style="text-align:center">Total</td><td class="n">${kg(tt.jualKg)}</td><td class="n">${angkaId(tt.jual)}</td><td class="n">${kg(tt.beliKg)}</td><td class="n">${angkaId(tt.beli)}</td><td class="n">${angkaId(tt.masuk)}</td><td class="n">${angkaId(tt.keluar)}</td></tr></tfoot></table>
      <p class="small">Penjualan = barang keluar × harga SO; pembelian = barang masuk dari PO × harga. Uang masuk / keluar = pembayaran yang dicatat (saldo awal tidak dihitung).</p>`;
  } else {
    const masuk = jenis === 'BAYAR_MASUK', met = (m) => m === 'TUNAI' ? 'tunai' : m === 'GIRO' ? 'giro' : 'transfer';
    sub = tglId(x.dari) + ' sampai ' + tglId(x.sampai);
    isi = `<table><thead><tr><th style="width:5%">No</th><th style="width:11%">Tanggal</th><th style="width:24%">${masuk ? 'Dari' : 'Dibayar ke'}</th><th>Keterangan</th><th style="width:9%">Cara</th><th class="n" style="width:17%">${masuk ? 'Masuk' : 'Keluar'} (Rp)</th></tr></thead><tbody>` +
      ((x.baris || []).length ? x.baris.map((b, i) => `<tr><td class="c">${i + 1}</td><td class="c">${esc(tglPendekId(b.tanggal))}</td><td>${esc(b.pihak || '-')}</td><td>${esc(b.jenis === 'LAIN' ? [b.kategori, b.keterangan].filter(Boolean).join(' · ') : ['Pembayaran ' + b.ref, b.isi, b.keterangan].filter(Boolean).join(' · '))}</td><td class="c">${esc(met(b.metode))}</td><td class="n">${angkaId(b.jumlah)}</td></tr>`).join('') : '<tr><td colspan="6" class="c">Tidak ada catatan pada rentang ini.</td></tr>') +
      `</tbody><tfoot><tr><td colspan="5" style="text-align:center">Total</td><td class="n">${rp(x.total)}</td></tr></tfoot></table>`;
  }
  const sr = x.saring || {}, NS = { BELUM: 'belum lunas saja', LUNAS: 'sudah lunas saja' }, NSum = { DOK: (jenis === 'BAYAR_MASUK' ? 'pembayaran SO' : 'pembayaran PO') + ' saja', LAIN: 'lain-lain saja' };
  const saringTeks = jenis === 'UMUM' ? (sr.teks || '') : [sr.pihak, NS[sr.status], sr.lewat ? 'hanya yang lewat jatuh tempo' : '', NSum[sr.sumber]].filter(Boolean).join(' · ');
  if (saringTeks) sub += '\nFilter: ' + saringTeks;
  const lebar = jenis === 'REKAP_JUAL' || jenis === 'REKAP_BELI' || jenis === 'TAHUNAN' || (jenis === 'UMUM' && !!x.lebar);
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=${lebar ? 1120 : 820}"><title>${esc(d.judul)} — ${esc(per.nama || '')}</title><style>${css}${cssLap}${lebar ? '@page{size:A4 landscape}' : ''}</style></head><body>
<div class="bar"><b>${esc(d.judul)}</b><button id="btnPdf" onclick="unduhPdf()">Download PDF</button><button class="sec" onclick="window.print()">Cetak</button></div>
<div class="sheet lap${lebar ? ' lebar' : ''}" id="lembar">
  <div class="kop"><div><h1>${esc(per.nama || 'H-Plast')}</h1><div class="p">${esc([per.alamat, per.telp, per.email].filter(Boolean).join('\n'))}</div></div>
    <div style="text-align:right"><div style="font-size:19px;font-weight:800;color:#0f766e">${esc(d.judul)}</div><div class="small">${esc(sub)}</div></div></div>
  ${isi}
  <div class="small" style="margin-top:20px">${esc(d.nomor)} · dibuat ${esc(d.waktu || '')} oleh ${esc(d.dibuatOleh || '')}</div>
</div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js"></script>
<script>
var NAMA_PDF = ${JSON.stringify((jenis === 'UMUM' ? d.judul + ' ' + d.tanggal + (sr.teks ? ' ' + sr.teks : '') : d.judul + ' ' + (jenis === 'PIUTANG' || jenis === 'HUTANG' ? x.per : jenis === 'TAHUNAN' ? '' : x.dari + '_' + x.sampai) + (sr.pihak ? ' ' + sr.pihak : '')).replace(/[^A-Za-z0-9 _-]+/g, '-').replace(/\s+/g, '_') + '.pdf')};
function unduhPdf(){
  var b = document.getElementById('btnPdf');
  if (!window.html2pdf) { window.print(); return; }
  b.disabled = true; b.textContent = 'Menyiapkan PDF…';
  html2pdf().set({ margin: [10, 10, 12, 10], filename: NAMA_PDF, image: { type: 'jpeg', quality: 0.96 },
    html2canvas: { scale: 2, useCORS: true, backgroundColor: '#ffffff' }, jsPDF: { unit: 'mm', format: 'a4', orientation: '${lebar ? 'landscape' : 'portrait'}' },
    pagebreak: { mode: ['css', 'legacy'] } })
    .from(document.getElementById('lembar')).save()
    .then(function(){ b.disabled = false; b.textContent = 'Download PDF'; })
    .catch(function(){ b.disabled = false; b.textContent = 'Download PDF'; window.print(); });
}
${unduh ? "window.addEventListener('load', function(){ setTimeout(unduhPdf, 300); });" : ''}
</script>
</body></html>`;
}
