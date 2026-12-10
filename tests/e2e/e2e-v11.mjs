/* E2E v11.1: PWA asli (docs/app, API → wrangler dev) → Worker lokal → Durable Object SQLite.
   Alur v11 (revamp akses, tanpa review): Yansen (PO) buat PO; staf terima barang → langsung final (tidak ada antrian);
   Bastari (PRODUKSI) isi laporan shift 2 mesin + opname produksi; Deny (SO) buat SO; staf kirim sesuai SO;
   staf lapor rusak → stok langsung turun; Manager batalkan laporan rusak; daur ulang; Admin rekonsiliasi;
   akses per modul ditegakkan di UI & server; staf tidak melihat Rp. Cek error console. */
/* Lingkungan lewat env — default = sandbox lama (/home/claude, /opt/pw-browsers). Di Mac semua diisi run-e2e-mac.sh (README → Mac):
   PW_DIR folder berisi node_modules/playwright atau playwright-core (default: cari dari folder skrip ini) · E2E_BROWSER chromium|webkit
   CHROME_PATH (chromium) · E2E_REDUCED_MOTION=1 → reducedMotion 'reduce' · APP_URL (default http://127.0.0.1:8090/)
   H2P_JS html2pdf.bundle.min.js lokal · E2E_OUT folder screenshot · E2E_TIMEOUT_S (default 600).
   Peramban & fetch Node hanya boleh ke 127.0.0.1/localhost: host lain lewat proxy mati (gagal), dicatat di akhir. */
import { createRequire } from 'module';
const ENV = process.env;
const need = createRequire(ENV.PW_DIR ? ENV.PW_DIR.replace(/\/*$/, '/') : import.meta.url);
const pw = (() => { try { return need('playwright'); } catch (e) { return need('playwright-core'); } })();
const APP = ENV.APP_URL || 'http://127.0.0.1:8090/';
const BROWSER = (ENV.E2E_BROWSER || 'chromium').toLowerCase();
const RM = /^(1|true|ya|reduce)$/i.test(ENV.E2E_REDUCED_MOTION || '');
const H2P = ENV.H2P_JS || '/home/claude/h2p/node_modules/html2pdf.js/dist/html2pdf.bundle.min.js';
const OUT = ENV.E2E_OUT || '/home/claude';
const LOKAL = /^(https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?(\/|$)|data:|blob:|about:)/;
setTimeout(() => { console.log('\nTIMEOUT: e2e > ' + (+ENV.E2E_TIMEOUT_S || 600) + ' dtk'); process.exit(3); }, 1000 * (+ENV.E2E_TIMEOUT_S || 600)).unref();
{ const f0 = globalThis.fetch; globalThis.fetch = (u, o) => LOKAL.test(String(u)) ? f0(u, o) : Promise.reject(new Error('E2E: fetch ke luar 127.0.0.1 diblok: ' + u)); }
const b = await pw[BROWSER].launch({ ...(BROWSER === 'chromium' ? { executablePath: ENV.CHROME_PATH || '/opt/pw-browsers/chromium-1194/chrome-linux/chrome' } : {}),
  proxy: { server: 'http://127.0.0.1:9', bypass: '127.0.0.1,localhost' } });
const CTX_EKSTRA = RM ? { reducedMotion: 'reduce' } : {};
const p = await b.newPage({ viewport: { width: 420, height: 940 }, deviceScaleFactor: 2, ...CTX_EKSTRA });
console.log('peramban:', BROWSER, b.version(), RM ? '· reducedMotion=reduce' : '', '· app', APP);
const errs = [], luar = new Set(); p.on('pageerror', e => errs.push('PAGEERROR: ' + e.message));
p.on('console', m => { if (m.type() !== 'error') return; const lu = (m.location() || {}).url || ''; if (lu && !LOKAL.test(lu)) { luar.add(lu); return; } errs.push('CONSOLE: ' + m.text()); });
p.on('requestfailed', r => { if (!LOKAL.test(r.url())) luar.add(r.url()); });
const api = [], mulai = new Map(); p.on('request', r => { if (r.url().includes('8787/exec')) mulai.set(r, Date.now()); });
p.on('response', r => { const q = r.request(); if (mulai.has(q)) { api.push({ fn: JSON.parse(q.postData()).fn, ms: Date.now() - mulai.get(q), status: r.status() }); mulai.delete(q); } });
const W = ms => p.waitForTimeout(ms);
const toasts = []; await p.exposeFunction('__toast', t => toasts.push(t));
let nativeDialog = 0, nativeDialogSebelum = 0; p.on('dialog', d => { nativeDialog++; d.accept('uji e2e'); });
/* v12.10: lembar dialog di dalam app — dijawab otomatis seperti dulu (kecuali window.__dlgManual) */
await p.addInitScript(() => { new MutationObserver(() => { const w = document.getElementById('dlgWrap'); if (!w || w.classList.contains('hide') || w.dataset.e2e || window.__dlgManual) return; w.dataset.e2e = '1'; setTimeout(() => { const i = document.getElementById('dlgInput'); if (i && !i.classList.contains('hide')) i.value = 'uji e2e'; document.getElementById('dlgOk').click(); delete w.dataset.e2e; }, 60); }).observe(document, { subtree: true, attributes: true, attributeFilter: ['class'] }); });
const SUF = ' ' + Date.now().toString(36).slice(-4);
const PNG = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AKp//2Q==';
let pass = 0, fail = 0; const ok = (l, c, e) => { c ? (pass++, console.log('  ✓', l)) : (fail++, console.log('  ✗', l, e === undefined ? '' : JSON.stringify(e))); };
async function login(nama, pin) { await p.evaluate(() => keluar()); await W(300); await p.selectOption('#identPilih', nama); await p.fill('#identPin', pin); await p.click('text=Simpan & mulai'); await p.waitForFunction((n) => S.ctx && S.ctx.user && S.ctx.user.nama === n, nama, { timeout: 15000 }); await W(600); return p.$eval('#hdrUser', e => e.textContent); }
const T = async (sel) => (await p.$eval(sel, e => e.textContent)).replace(/\s+/g, ' ').trim();
const hidden = (sel) => p.$eval(sel, e => e.classList.contains('hide'));
const rpc = (fn, args) => p.evaluate(([fn, args]) => panggil(fn, args.concat([S.ident])).then(r => ({ ok: true, r }), e => ({ ok: false, e: e.message })), [fn, args]);

/* v13.6: kartu SO / PO sekarang ringkas; rincian (baris, DO, dokumen, hapus) ada di balik "Detail".
   Uji lama memeriksa isi rincian → selama window.__bukaSemua = true semua kartu digambar terbuka.
   Blok v13.6 di bawah mematikannya dan membuka kartu dengan klik sungguhan. */
const pasangBuka = () => p.evaluate(() => { if (window.__susunAsli) return; window.__bukaSemua = true; window.__susunAsli = window.susunDaftar;
  window.__lipatAsli = window.rinciLipat; window.rinciLipat = function (k, isi) { if (window.__bukaSemua) (S.lipat = S.lipat || {})[k] = true; return window.__lipatAsli(k, isi); };
  window.susunDaftar = function (j) { const a = S[j + 'Semua']; if (window.__bukaSemua && a) { S[j + 'Buka'] = S[j + 'Buka'] || {}; a.urut.forEach(no => { S[j + 'Buka'][no] = true; }); } return window.__susunAsli(j); }; });
await p.goto(APP); await W(1500); await pasangBuka();
console.log('prefers-reduced-motion: reduce →', await p.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches));
await p.evaluate(() => { const o = window.toast; window.toast = (m, j) => { window.__toast(m); o(m, j); }; });
ok('app terbuka & konteks awal dimuat dari Worker', await p.evaluate(() => !!(S && typeof panggil === 'function')));
ok('tidak ada tab Review / tile menunggu di DOM', !(await p.$('#nav-review')) && !(await p.$('#v-review')) && !(await p.$('#sQueue')));

/* ---- Yansen: hanya PO ---- */
ok('login Yansen (SUPERVISOR, modul PO)', /Yansen/.test(await login('Yansen', '2211')));
ok('Yansen (PO + SO + GUDANG, v12.0.1): tile PO, SO, Perlu beli & semua tile gudang tampil; Admin tampil (tab Dokumen); Laporan tampil',
  !(await hidden('#tilePo')) && !(await hidden('#tileSo')) && (await p.$$eval('.mod-gudang', els => els.every(e => !e.classList.contains('hide')))) && !(await hidden('#nav-admin')) && !(await hidden('#segAdmDok')) && !(await hidden('#nav-report')));
await p.evaluate(() => { tampil('po'); segPo('baru'); }); await W(700);
await p.click('#poSupplier'); await W(200); await p.click('#poSupplier ~ .combo-list .combo-item'); await W(200);
await p.fill('#poTop', '30');
await p.click('#cb-po-0'); await p.type('#cb-po-0', 'Biji Plastik KW'); await W(300); await p.click('#cb-po-0 ~ .combo-list .combo-item'); await W(200);
await p.evaluate(() => { S.baris.po[0].qty = '1000'; S.baris.po[0].harga = '12000'; gambarBaris('po'); });
await p.evaluate(() => simpanPoUI()); await W(2500);
ok('PO tersimpan oleh Yansen (toast)', toasts.some(t => /PO tersimpan/i.test(t)), toasts.slice(-1));

/* v12: Yansen ubah pengaturan dokumen + dokumen PO */
const pg = (await rpc('simpanPengaturanDokumen', [{ kgPerBal: 25, perusahaan: { nama: 'PT Plastik Uji', alamat: 'Jl. Uji 1', bank: 'BCA 123 a.n. PT Plastik Uji' } }])).r;
ok('v12: Yansen simpan kop perusahaan + kg/bal', pg && pg.perusahaan.nama === 'PT Plastik Uji' && pg.kgPerBal === 25, pg);
const poRows = await p.evaluate(() => panggil('daftarPo', [S.ident, '', 30]));
const dpo = (await rpc('buatDokumen', [{ jenis: 'PO', ref: poRows[0].noPo }])).r;
ok('v12: dokumen PO dibuat oleh Yansen (nomor = No PO)', dpo && dpo.ok && dpo.nomor === poRows[0].noPo, dpo);
const poHtml = await (await fetch('http://127.0.0.1:8787/dok/' + dpo.token)).text();
ok('v12: halaman PO: PURCHASE ORDER + kop PT Plastik Uji + supplier', /PURCHASE ORDER/.test(poHtml) && /PT Plastik Uji/.test(poHtml) && /Supplier/.test(poHtml));const ysSo = await rpc('simpanSo', [{ customer: 'PT Nursery Hijau Lestari', tanggalKirim: new Date().toISOString().slice(0,10), topHari: 0, baris: [{ kode: 'FG-PB-KW', qty: 1, harga: 1000 }] }]);
ok('v12.0.1: Yansen BISA simpan SO (server)', ysSo.ok, ysSo.e);
if (ysSo.ok) await rpc('batalkanSo', [ysSo.r.ids[0], 'uji e2e Yansen']);
ok('Yansen: laporan nilai stok (dengan Rp) bisa dibuka', (await rpc('laporanNilaiStok', [])).ok);

/* ---- Yansen: penerimaan dari PO + foto → langsung final (gudang dikerjakan Yansen) ---- */
ok('tidak ada akun Staff Gudang bawaan lagi', !(await p.$$eval('#identPilih option', o => o.map(x => x.value))).includes('Staff Gudang'));
await p.evaluate(() => bukaMutasi('BELI_MASUK')); await W(800);
await p.click('#rcvPartner'); await W(200); await p.click('#rcvPartner ~ .combo-list .combo-item'); await W(600);
const poOpt = await p.$$eval('#rcvPoPilih option', o => o.map(x => x.value).filter(Boolean));
ok('PO terbuka muncul di pilihan penerimaan', poOpt.length >= 1, poOpt);
await p.selectOption('#rcvPoPilih', poOpt[0]); await W(300);
await p.fill('#rcvNoSJ', 'SJ/E2E/1');
await p.evaluate(() => { S.baris.rcv[0].qty = '1000'; gambarBaris('rcv'); });
/* v11.2: simpan TANPA foto dulu (operasional dulu, foto menyusul) */
await p.evaluate(() => simpanMutasiUI()); await W(2500);
ok('penerimaan 1000 kg tersimpan TANPA foto (v11.2)', toasts.some(t => /tersimpan/i.test(t)), toasts.slice(-1));
await W(1200);
const riw = await p.evaluate(() => panggil('riwayatInput', ['BELI_MASUK', 14, S.ident]));
ok('riwayat: entri tanpa foto → bolehFoto, tombol "+ Foto" tampil', riw[0].bolehFoto === true && !riw[0].foto && /\+ Foto/.test(await T('#rcvRiwayat')), riw[0]);
ok('beranda: banner "belum ada foto" muncul', (await p.evaluate(() => panggil('getKonteks', [S.ident]))).ringkasan.tanpaFoto >= 1);
const tf = await p.evaluate((png) => panggil('tambahFoto', [S.ctx && 0, png, S.ident]).catch(e => ({ err: e.message })), PNG);
ok('tambahFoto tanpa id ditolak rapi', tf && tf.err, tf);
const tf2 = await p.evaluate(([id, png]) => panggil('tambahFoto', [id, png, S.ident]), [riw[0].id, PNG]);
ok('+ Foto: foto menyusul tersimpan ke entri', tf2.ok && /\/foto\//.test(tf2.foto), tf2);
const riw2 = await p.evaluate(() => panggil('riwayatInput', ['BELI_MASUK', 14, S.ident]));
ok('riwayat: setelah + Foto tidak ada tombol lagi, foto ada', riw2[0].foto && riw2[0].bolehFoto === false);
const tf3 = await p.evaluate(([id, png]) => panggil('tambahFoto', [id, png, S.ident]).catch(e => ({ err: e.message })), [riw[0].id, PNG]);
ok('foto kedua tanpa opsi ganti ditolak (petunjuk "Ganti foto")', tf3 && /Ganti foto/.test(tf3.err), tf3);
/* v12.7: ganti foto lewat UI riwayat: tombol 🔁 Ganti foto → lembar pilihan Kamera/Galeri → file → tambahFoto({ganti:true}) */
await p.evaluate(() => { tampil('beli'); bukaMutasi('BELI_MASUK'); }); await W(1500);
ok('v12.7: riwayat menampilkan tombol "Ganti foto" untuk entri yang sudah berfoto', /Ganti foto/.test(await T('#rcvRiwayat')) && riw2[0].bolehGanti === true, riw2[0] && riw2[0].bolehGanti);
await p.evaluate(() => { window.confirm = () => true; });
await p.click('#rcvRiwayat button:has-text("Ganti foto")'); await W(400);
ok('v12.7: lembar pilihan sumber foto muncul (Kamera / Galeri)', (await p.$('#fotoSumber')) !== null && /Kamera/.test(await T('#fotoSumber')) && /Galeri/.test(await T('#fotoSumber')));
await p.click('#fotoSumber button[data-s="kamera"]'); await W(200);
ok('v12.7: pilih Kamera → input file dapat atribut capture; lembar tertutup', (await p.$eval('#entriFile', e => e.getAttribute('capture'))) === 'environment' && (await p.$('#fotoSumber')) === null);
const fotoLama = riw2[0].foto;
await p.setInputFiles('#entriFile', { name: 'ganti.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(PNG.split(',')[1], 'base64') }); await W(2500);
const riw3 = await p.evaluate(() => panggil('riwayatInput', ['BELI_MASUK', 14, S.ident]));
ok('v12.7: foto diganti → URL baru, toast "Foto diganti"', toasts.some(t => /Foto diganti/.test(t)) && riw3[0].foto && riw3[0].foto !== fotoLama, [fotoLama, riw3[0].foto]);
ok('v12.7: foto lama sudah tidak ada di server (404), foto baru ada (200)', (await fetch(fotoLama)).status === 404 && (await fetch(riw3[0].foto)).status === 200);
await p.evaluate(() => { tampil('beli'); bukaMutasi('BELI_MASUK'); }); await W(800);
await p.click('#rcvPhoto'); await W(300);
ok('v12.7: kotak foto di form → lembar pilihan Kamera/Galeri; Galeri → tanpa capture', (await p.$('#fotoSumber')) !== null && (await (async () => { await p.click('#fotoSumber button[data-s="galeri"]'); await W(200); return (await p.$eval('#rcvFile', e => e.hasAttribute('capture'))) === false; })()));
const bt = await p.evaluate((id) => panggil('batalkanEntriSendiri', [id, '', S.ident]).catch(e => ({ err: e.message })), riw[0].id);
ok('v11.2: batal tanpa alasan ditolak server', bt && /Alasan pembatalan wajib/.test(bt.err), bt);
ok('riwayat: status DISETUJUI langsung, Yansen boleh edit (manager gudang)', riw[0].status === 'DISETUJUI' && riw[0].bolehEdit === true && riw[0].kunci === '', riw[0]);
ok('Yansen tidak boleh isi laporan shift (tab + Isi laporan tersembunyi)', await (async () => { await p.evaluate(() => tampil('shift')); await W(800); return hidden('#segShiftNew'); })());

/* ---- Bastari: laporan shift blowing + cutting ---- */
ok('login Bastari (modul PRODUKSI)', /Bastari/.test(await login('Bastari', '4433')));
ok('Bastari: tile PO/SO/gudang tersembunyi, Admin tampil (opname produksi)', (await hidden('#tilePo')) && (await hidden('#tileSo')) && (await p.$$eval('.mod-gudang', els => els.every(e => e.classList.contains('hide')))) && !(await hidden('#nav-admin')));
await p.evaluate(() => tampil('shift')); await W(900);
await p.evaluate(() => segShift('new')); await W(800);
ok('form shift: 2 shift, dua bagian mesin aktif', (await p.$$eval('#shiftPilihWrap button', b => b.length)) === 2 && !(await hidden('#blowingBody')) && !(await hidden('#cuttingBody')));
await p.fill('#blowingOperator', 'Sri'); await p.keyboard.press('Enter'); await W(200);
await p.fill('#cuttingOperator', 'Rina'); await p.keyboard.press('Enter'); await W(200);
await p.click('#cb-ambil-0'); await p.type('#cb-ambil-0', 'Biji Plastik KW'); await W(300); await p.click('#cb-ambil-0 ~ .combo-list .combo-item'); await W(200);
await p.evaluate(() => { S.baris.ambil[0].qty = '250'; gambarBaris('ambil'); ringkasShift(); });
await (await p.$$('#blowingHasilLines input'))[0].fill('240'); await (await p.$$('#blowingBsLines input'))[0].fill('20');
await (await p.$$('#cuttingRollLines input'))[0].fill('236'); await (await p.$$('#cuttingHasilLines input'))[0].fill('235'); await (await p.$$('#cuttingBsLines input'))[0].fill('1'); await W(200);
await p.evaluate(() => simpanShiftUI()); await W(2500);
ok('laporan shift tersimpan oleh Bastari', toasts.some(t => /Laporan shift tersimpan/i.test(t)), toasts.slice(-1));
const kartu = await T('#shiftRows');
ok('kartu: Blowing Sri · Cutting Rina · pencatat Bastari', /Sri/.test(kartu) && /Rina/.test(kartu) && /Bastari/.test(kartu), kartu.slice(0, 200));

/* ---- v13.2: kartu laporan → layar LIHAT (tanpa kolom isian) → Edit laporan → Batal ubah / Simpan perubahan → Hapus (konfirmasi + alasan) ---- */
{
  const nApi = (fn) => api.filter(a => a.fn === fn).length;
  const jmlShift = async () => (await p.evaluate(() => panggil('daftarLaporanShift', [S.ident, 14, '']))).length;
  const n0 = await jmlShift();
  await p.click('#shiftRows .job .bb'); await W(1200);
  ok('v13.2: ketuk kartu → layar lihat; form tersembunyi; tab "Laporan" tetap menyala', !(await hidden('#shiftDetail')) && (await hidden('#shiftForm')) && (await hidden('#shiftList')) && (await p.$eval('#segShiftList', e => e.classList.contains('on'))) && !(await p.$eval('#segShiftNew', e => e.classList.contains('on'))));
  ok('v13.2: layar lihat tidak punya kolom isian sama sekali (tidak bisa salah tekan)', (await p.$$eval('#shiftDetail input, #shiftDetail textarea, #shiftDetail select, #shiftDetail [contenteditable]', e => e.length)) === 0);
  await p.screenshot({ path: OUT + '/v132-1-lihat.png', fullPage: true });
  const det = await T('#shiftDetail');
  ok('v13.2: layar lihat: tanda "Hanya lihat", Shift 1, operator, angka, tombol Edit laporan + Hapus laporan + Kembali', /Hanya lihat/.test(det) && /Shift 1/.test(det) && /Sri/.test(det) && /Rina/.test(det) && /240/.test(det) && /235/.test(det) && /Bastari/.test(det) && !!(await p.$('#btnEditShift')) && !!(await p.$('#btnHapusShift')) && !!(await p.$('#btnKembaliShift')), det.slice(0, 300));
  const nUbah0 = nApi('ubahLaporanShift');
  await p.click('#btnEditShift'); await W(600);
  ok('v13.2: Edit laporan → form + pita "Mode edit" (Shift 1), tombol "Simpan perubahan" / "Batal ubah", tab disembunyikan', !(await hidden('#shiftForm')) && (await hidden('#shiftDetail')) && !(await hidden('#shiftEditInfo')) && /Mode edit/.test(await T('#shiftEditInfo')) && /Shift 1/.test(await T('#shiftEditInfo')) && /bukan membuat laporan baru/.test(await T('#shiftEditInfo')) &&
     (await T('#btnSimpanShift')) === 'Simpan perubahan' && (await T('#btnTutupShift')) === 'Batal ubah' && (await hidden('#shiftSeg')) && (await T('#shiftFormT')) === 'Ubah laporan shift');
  await p.screenshot({ path: OUT + '/v132-2-edit.png', fullPage: true });
  ok('v13.2: form edit terisi angka laporan & bisa diubah', (await p.$eval('#blowingHasilLines input', e => e.value)) === '240' && !(await p.$eval('#blowingHasilLines input', e => e.disabled)) && (await p.$$eval('#blowingOpChips .chip', e => e.length)) === 1);
  await (await p.$$('#blowingHasilLines input'))[0].fill('999'); await W(100);
  await p.click('#btnTutupShift'); await W(500);
  ok('v13.2: Batal ubah → kembali ke layar lihat, angka lama (240), tidak ada yang tersimpan', !(await hidden('#shiftDetail')) && (await hidden('#shiftForm')) && /240/.test(await T('#shiftDetail')) && !/999/.test(await T('#shiftDetail')) && nApi('ubahLaporanShift') === nUbah0 && !(await hidden('#shiftSeg')));
  await p.click('#btnEditShiftAtas'); await W(500);
  await p.fill('#shiftCatatan', 'catatan e2e 13.2'); await p.click('#btnSimpanShift'); await W(2500);
  ok('v13.2: Simpan perubahan → "Perubahan tersimpan", kembali ke layar lihat laporan yang sama (catatan + riwayat perubahan), jumlah laporan tetap', toasts.slice(-1).some(t => /Perubahan tersimpan/.test(t)) && !(await hidden('#shiftDetail')) && /catatan e2e 13\.2/.test(await T('#shiftDetail')) && !!(await p.$('#shiftDetail .logedit')) && nApi('ubahLaporanShift') === nUbah0 + 1 && (await jmlShift()) === n0, [toasts.slice(-1), await jmlShift(), n0]);
  /* "+ Isi laporan" sesudah melihat / mengubah = form KOSONG (laporan lama tidak ikut terbawa) */
  await p.click('#segShiftNew'); await W(600);
  ok('v13.2: "+ Isi laporan" sesudah edit → form kosong: tanpa pita Mode edit, "Simpan laporan", operator & angka kosong', !(await hidden('#shiftForm')) && (await hidden('#shiftEditInfo')) && (await T('#btnSimpanShift')) === 'Simpan laporan' && (await T('#btnTutupShift')) === 'Batal' && (await p.$$eval('#blowingOpChips .chip', e => e.length)) === 0 && (await p.$eval('#blowingHasilLines input', e => e.value)) === '' && (await p.evaluate(() => S.shiftEdit === null)));
  /* laporan shift 2 (kecil) lalu dihapus lewat UI — dialog dijawab manual */
  await p.fill('#blowingOperator', 'Sri'); await p.keyboard.press('Enter'); await W(200);
  await p.evaluate(() => { toggleMesin('cutting', false); S.baris.ambil[0].kode = 'RM-BP-KW'; S.baris.ambil[0].qty = '2'; gambarBaris('ambil'); pilihShift('2'); });
  await (await p.$$('#blowingHasilLines input'))[0].fill('1'); await W(100);
  await p.click('#btnSimpanShift'); await W(2500);
  ok('v13.2: laporan shift 2 tersimpan (2 laporan)', (await jmlShift()) === n0 + 1, toasts.slice(-1));
  await p.evaluate(() => { window.__dlgManual = true; });
  await p.locator('#shiftRows .job').nth(1).locator('.bb').click(); await W(1200);
  ok('v13.2: laporan shift 2 terbuka di layar lihat', /Shift 2/.test(await T('#shiftDetailT')));
  const nBatal0 = nApi('batalkanLaporanShift');
  await p.click('#btnHapusShift'); await p.waitForSelector('#dlgWrap:not(.hide)'); await W(150);
  await p.screenshot({ path: OUT + '/v132-3-yakin.png' });
  const pesan1 = await p.$eval('#dlgPesan', e => e.textContent);
  ok('v13.2: Hapus laporan → "Yakin mau hapus laporan Shift 2 · …?" dengan tombol [Kembali] [Ya, hapus] (merah), belum minta alasan', /^Yakin mau hapus laporan Shift 2 · /.test(pesan1) && /Stok akan disesuaikan/.test(pesan1) && (await T('#dlgOk')) === 'Ya, hapus' && (await T('#dlgBatal')) === 'Kembali' && (await hidden('#dlgInput')) && (await p.$eval('#dlgOk', e => e.classList.contains('danger'))), pesan1);
  await p.click('#dlgBatal'); await W(300);
  ok('v13.2: Kembali → tidak ada yang dihapus, tetap di layar lihat', (await hidden('#dlgWrap')) && !(await hidden('#shiftDetail')) && nApi('batalkanLaporanShift') === nBatal0 && (await jmlShift()) === n0 + 1);
  await p.click('#btnHapusShift'); await p.waitForSelector('#dlgWrap:not(.hide)'); await W(150);
  await p.click('#dlgOk'); await W(300);
  await p.screenshot({ path: OUT + '/v132-4-alasan.png' });
  ok('v13.2: Ya, hapus → lembar alasan (wajib) dengan tombol [Kembali] [Hapus]', !(await hidden('#dlgWrap')) && !(await hidden('#dlgInput')) && /Kenapa laporan ini dihapus/.test(await T('#dlgPesan')) && (await T('#dlgOk')) === 'Hapus' && (await T('#dlgBatal')) === 'Kembali');
  await p.fill('#dlgInput', 'x'); await p.click('#dlgOk'); await W(300);
  ok('v13.2: alasan < 3 huruf → ditanya lagi, belum dihapus', !(await hidden('#dlgWrap')) && nApi('batalkanLaporanShift') === nBatal0);
  await p.fill('#dlgInput', 'salah shift (e2e)'); await p.click('#dlgOk'); await W(2500);
  ok('v13.2: alasan diisi → laporan dihapus, kembali ke daftar, tinggal laporan shift 1', toasts.slice(-1).some(t => /Laporan shift dihapus/.test(t)) && !(await hidden('#shiftList')) && (await jmlShift()) === n0 && nApi('batalkanLaporanShift') === nBatal0 + 1, toasts.slice(-1));
  await p.evaluate(() => { window.__dlgManual = false; });
  ok('v13.2: tombol dialog kembali ke "Batal" / "OK" untuk pertanyaan biasa', await p.evaluate(async () => { const j = tanya('uji'); await new Promise(r => setTimeout(r, 30)); const b = [document.getElementById('dlgBatal').textContent, document.getElementById('dlgOk').textContent, document.getElementById('dlgOk').classList.contains('danger')]; dlgJawab(false); await j; return b[0] === 'Batal' && b[1] === 'OK' && b[2] === false; }));
  await p.evaluate(() => tampil('home')); await W(400);
}
await p.evaluate(() => { tampil('admin'); segAdm('opprod'); }); await W(1200);
ok('Bastari: tab Opname produksi tampil; Opname gudang / SKU / Rekonsiliasi tersembunyi', !(await hidden('#segAdmOpprod')) && (await hidden('#segAdmOpname')) && (await hidden('#segAdmSku')) && (await hidden('#segAdmRekon')));
await p.evaluate(() => { opprodIsi('polybag', 'KW', '230'); opprodIsi('bs', 'KW', '20'); opprodIsi('biji', 'RM-BP-KW', '5'); opprodIsi('roll', 'KW', '4'); S.opprod.wip = '3'; opprodRingkas(); });
await p.evaluate(() => simpanOpprodUI()); await W(2500);
ok('opname produksi tersimpan (262 kg)', toasts.some(t => /Opname produksi tersimpan/.test(t) && /262/.test(t)), toasts.slice(-1));
ok('Bastari: opname gudang ditolak server', !(await rpc('siapkanOpname', [])).ok);
ok('Bastari: PO ditolak server', !(await rpc('simpanPo', [{ supplier: 'PT Sumber Biji Plastik', baris: [{ kode: 'RM-BP-KW', qty: 1, harga: 1 }] }])).ok);

/* ---- Deny: SO ---- */
ok('login Deny (modul SO)', /Deny/.test(await login('Deny', '3322')));
ok('Deny: tile SO tampil, PO tersembunyi', !(await hidden('#tileSo')) && (await hidden('#tilePo')));
await p.evaluate(() => { tampil('so'); segSo('baru'); }); await W(700);
await p.click('#soCustomer'); await W(200); await p.click('#soCustomer ~ .combo-list .combo-item'); await W(200);
await p.click('#cb-so-0'); await p.type('#cb-so-0', 'Polybag KW'); await W(300); await p.click('#cb-so-0 ~ .combo-list .combo-item'); await W(200);
/* v12: satuan bal — 4 bal × 25 kg = 100 kg */
ok('v12: baris SO punya pilihan satuan kg/bal', (await p.$$eval('#soLines select', s => s.length)) >= 1);
ok('v12.1: baris SO punya kolom ukuran, terisi dari master SKU saat pilih item', (await p.$('#uk-so-0')) !== null);
await p.evaluate(() => document.getElementById('soLines').scrollIntoView({ block: 'start' })); await W(200); await p.screenshot({ path: OUT + '/v1321-so-baris.png' });
ok('v13.2.1: urutan baris SO = barang → tersedia → ukuran → qty → harga', await p.evaluate(() => { const l = document.querySelector('#soLines .line'); if (!l) return false; const hs = document.getElementById('hs-so-0'), ukEl = document.getElementById('uk-so-0'), cbEl = document.getElementById('cb-so-0'); if (!/Tersedia/.test(hs.textContent) || !(cbEl.compareDocumentPosition(hs) & 4) || !(hs.compareDocumentPosition(ukEl) & 4)) return false; const el = [...l.querySelectorAll('input')].filter(x => !x.readOnly); const i = (f) => el.findIndex(f);
  const cb = i(x => x.id === 'cb-so-0'), uk = i(x => x.id === 'uk-so-0'), qty = i(x => x.placeholder === t('qty')), hrg = i(x => x.placeholder === t('lblHargaJual'));
  return cb === 0 && uk === 1 && qty === 2 && (hrg === 3 || (hrg === -1 && !lihatHpp())); }));
ok('v12.1: form SO punya pilihan TOP dihitung dari (kirim / tanggal SO)', (await p.$$eval('#soTopDari option', o => o.map(x => x.value).join())) === 'KIRIM,DOKUMEN');
await p.evaluate(() => { S.baris.so[0].qty = '4'; S.baris.so[0].satuan = 'bal'; S.baris.so[0].harga = '25000'; S.baris.so[0].ukuran = '30 x 50'; gambarBaris('so'); });
await p.selectOption('#soTopDari', 'DOKUMEN');
ok('v12: hint "= 100 kg (4 bal × 25 kg)" tampil', /100 kg/.test(await T('#hs-so-0')), await T('#hs-so-0'));
ok('v12.0.1: kolom TOP SO terisi 0 (bukan placeholder kosong)', (await p.$eval('#soTop', e => e.value)) === '0');
await p.fill('#soTop', '14');
await p.evaluate(() => simpanSoUI()); await W(2500);
ok('SO tersimpan oleh Deny', toasts.some(t => /SO tersimpan/i.test(t)), toasts.slice(-1));
const soRows = await p.evaluate(() => panggil('daftarSo', [S.ident, '', 30]));
ok('v12: SO tersimpan dalam kg (4 bal → 100 kg)', soRows[0].qty === 100, soRows[0]);
ok('v12.1: SO menyimpan ukuran baris & TOP dari tanggal SO', soRows[0].ukuran === '30 x 50' && soRows[0].topDari === 'DOKUMEN', soRows[0]);
/* v12: invoice dari SO */
await p.evaluate(() => segSo('list')); await W(1200);
ok('v12: tombol Invoice tampil di kartu SO', /Invoice/.test(await T('#soBody')));
await p.evaluate((no) => bukaDok('INVOICE', no), soRows[0].noSo); await W(1200);
await p.fill('#dokCatatan', 'Terima kasih');
await p.evaluate(() => buatDokUI()); await W(2500);
ok('v12: invoice dibuat (nomor INV/…/001, link tampil)', /INV\/\d{4}\/\d{2}\/001/.test(await T('#dokHasil')) && /\/dok\/[a-z0-9]{24}$/.test(await p.$eval('#dokHasil input', e => e.value)), (await T('#dokHasil')).slice(0, 160));
const dokUrl = await p.$eval('#dokHasil input', e => e.value);
const dokHtml = await (await fetch(dokUrl)).text();
ok('v12: halaman /dok/<token> tampil: INVOICE, customer, 4 bal / 100 kg, total Rp 2.500.000, tanpa PPN', /INVOICE/.test(dokHtml) && /Bal/.test(dokHtml) && /2\.500\.000/.test(dokHtml) && /tanpa PPN/.test(dokHtml) && /Terima kasih/.test(dokHtml), dokHtml.length);
ok('v12: token salah → 404', (await fetch(dokUrl.replace(/[a-z0-9]{24}$/, 'zzzzzzzzzzzzzzzzzzzzzzzz'))).status === 404);
await p.evaluate(() => bukaWa(-1)); await W(1500);
ok('v12: form WA terbuka dengan pesan + link', !(await hidden('#waWrap')) && /\/dok\//.test(await p.$eval('#waPesan', e => e.value)));
await p.fill('#waNomor', '0812 3456 7890'); await p.fill('#waNama', 'Pak Budi Nursery');
await p.evaluate(() => { window.__waUrl = ''; window.open = function(u){ window.__waUrl = u; return null; }; });
await p.evaluate(() => bukaWaUI()); await W(2000);
const waUrl = await p.evaluate(() => window.__waUrl);
ok('v12: Buka WhatsApp → wa.me/6281234567890 dengan teks + link', /^https:\/\/wa\.me\/6281234567890\?text=/.test(waUrl) && /dok%2F/.test(waUrl), waUrl.slice(0, 80));
ok('v12: kontak tersimpan ke daftar', ((await rpc('daftarKontakWa', [])).r || []).some(k => k.nomor === '6281234567890' && /Budi/.test(k.nama)));
await p.evaluate(() => tutupDok());
/* v12.1: dokumen SO + download PDF */
await p.evaluate((no) => bukaDok('SO', no), soRows[0].noSo); await W(1200);
ok('v12.1: modal dokumen SO: nomor = No SO', (await p.$eval('#dokNomor', e => e.value)) === soRows[0].noSo);
await p.evaluate(() => buatDokUI()); await W(2500);
const soDocUrl = await p.$eval('#dokHasil input', e => e.value);
const soHtml = await (await fetch(soDocUrl)).text();
ok('v12.1: halaman dokumen SO: SALES ORDER, ukuran 30 x 50, TOP dari tanggal SO, tombol Download PDF', /SALES ORDER/.test(soHtml) && /Ukuran 30 x 50/.test(soHtml) && /dari tanggal SO/.test(soHtml) && /Download PDF/.test(soHtml) && /html2pdf/.test(soHtml));
{
  const pc = await b.newContext({ acceptDownloads: true, ...CTX_EKSTRA }); const pp = await pc.newPage();
  /* sandbox tidak bisa ke cdnjs — sajikan html2pdf 0.10.1 yang sama dari npm */
  await pp.route('https://cdnjs.cloudflare.com/**', r => r.fulfill({ path: H2P, contentType: 'application/javascript' }));
  const dl = pp.waitForEvent('download', { timeout: 25000 }).catch(() => null);
  await pp.goto(soDocUrl + '?unduh=1');
  const d = await dl;
  ok('v12.1: ?unduh=1 → file PDF terunduh (' + (d ? d.suggestedFilename() : 'tidak ada') + ')', !!d && /^SALES_ORDER_.*\.pdf$/.test(d.suggestedFilename()));
  await pc.close();
}
await p.evaluate(() => tutupDok());
/* v12.2: gabung / pisah SO langsung di daftar SO */
ok('v12.2/12.7: input foto default tanpa capture (galeri bisa dipilih); capture hanya dipasang saat pilih Kamera', (await p.$$eval('input[type=file]', i => i.filter(x => x.hasAttribute('capture') && x.id !== 'entriFile').length)) === 0);
await p.evaluate(() => { tampil('so'); segSo('baru'); }); await W(700);
await p.click('#soCustomer'); await W(200); await p.click('#soCustomer ~ .combo-list .combo-item'); await W(200);
await p.click('#cb-so-0'); await p.type('#cb-so-0', 'Polybag KW'); await W(300); await p.click('#cb-so-0 ~ .combo-list .combo-item'); await W(200);
await p.evaluate(() => { S.baris.so[0].qty = '50'; S.baris.so[0].harga = '25000'; S.baris.so[0].ukuran = '45 x 45'; gambarBaris('so'); });
await p.evaluate(() => simpanSoUI()); await W(2500);
const soRows2 = await p.evaluate(() => panggil('daftarSo', [S.ident, '', 30]));
const noA = soRows[0].noSo, noB = soRows2.find(r => r.noSo !== noA).noSo;
await p.evaluate(() => segSo('aktif')); await W(1200);
ok('v12.2: tombol "Pilih SO" ada di halaman daftar SO (2 SO terbuka)', /Pilih SO/.test(await T('#soBody')) && (await p.$$eval('#soBody .rev', r => r.length)) === 2);
await p.click('#soBody button:has-text("Pilih SO")'); await W(300);
ok('v12.2: mode pilih → checkbox di tiap kartu, tombol Gabung nonaktif sebelum 2 dipilih', (await p.$$eval('#soBody .rev input[type=checkbox]', c => c.length)) === 2 && (await p.$eval('#btnGabungSo', b => b.disabled)) === true);
await p.click('#so-' + noA + ' input[type=checkbox]'); await W(200); await p.click('#so-' + noB + ' input[type=checkbox]'); await W(300);
ok('v12.2: 2 SO dipilih → tombol Gabung aktif', (await p.$eval('#btnGabungSo', b => b.disabled)) === false && /2 SO dipilih/.test(await T('#soBody')));
await p.screenshot({ path: OUT + '/s122-pilih.png', fullPage: false });
await p.click('#btnGabungSo'); await W(2500);
const soG = await p.evaluate(() => panggil('daftarSo', [S.ident, '', 30]));
ok('v12.2: Gabung → satu nomor SO (' + noA + ') dengan 2 baris, toast tampil', toasts.some(t => /SO digabung/.test(t)) && soG.every(r => r.noSo === noA) && soG.length === 2 && (await p.$$eval('#soBody .rev', r => r.length)) === 1, soG.map(r => r.noSo));
ok('v12.2: invoice lama SO yang digabung tetap aktif (nomor tujuan), kartu punya tombol Pisah', /Pisah/.test(await T('#soBody')));
await p.click('#soBody button:has-text("Pisah")'); await W(400);
ok('v12.2: mode pisah → checkbox per baris, tombol Pisah nonaktif sebelum dipilih', (await p.$$eval('#soBody .listrow input[type=checkbox]', c => c.length)) === 2 && (await p.$eval('#btnPisahSo', b => b.disabled)) === true);
await p.click('#soBody .listrow input[type=checkbox]'); await W(300);
ok('v12.2: 1 baris dipilih → tombol "Pisah ke SO baru" aktif', (await p.$eval('#btnPisahSo', b => b.disabled)) === false);
await p.screenshot({ path: OUT + '/s122-pisah.png', fullPage: false });
await p.click('#btnPisahSo'); await W(2500);
const soP = await p.evaluate(() => panggil('daftarSo', [S.ident, '', 30]));
ok('v12.2: Pisah → SO baru ' + noA + '-P2 (1 baris) + SO asal (1 baris)', toasts.some(t => /dipindah ke/.test(t)) && soP.some(r => r.noSo === noA + '-P2') && soP.filter(r => r.noSo === noA).length === 1 && (await p.$$eval('#soBody .rev', r => r.length)) === 2, soP.map(r => r.noSo));
await p.evaluate(() => tampil('home')); await W(1500);
ok('v12.2: beranda "Kirim hari ini": satu baris per SO (bukan per item), ada jumlah item', (await p.$$eval('#kirimHariIni .hist', h => h.length)) === (await p.evaluate(() => S.ctx.soHariIni.length)) && /item/i.test(await T('#kirimHariIni')), await T('#kirimHariIni'));
/* v12.4: SO 18 baris lewat form sungguhan; baris #8 tanpa harga → pesan menyebut baris, disorot; lalu lengkap → tersimpan 18 baris */
await p.evaluate(() => { tampil('so'); segSo('baru'); }); await W(700);
await p.click('#soCustomer'); await W(200); await p.click('#soCustomer ~ .combo-list .combo-item'); await W(200);
for (let i = 0; i < 18; i++) {
  if (i > 0) { await p.click('#soBody button:has-text("+ Item")'); await W(120); }
  await p.click('#cb-so-' + i); await p.type('#cb-so-' + i, 'Polybag KW'); await W(200); await p.click('#cb-so-' + i + ' ~ .combo-list .combo-item'); await W(120);
  const nums = await (await p.$$('#soLines .line'))[i].$$('input[type=number]');
  await nums[0].fill(String(25 + i)); if (i !== 7) await nums[1].fill('20000');
  await p.fill('#uk-so-' + i, (10 + i) + ' x ' + (20 + i));
}
await p.evaluate(() => simpanSoUI()); await W(800);
ok('v12.4: 18 baris, #8 tanpa harga → pesan "Baris #8 (Polybag KW): harga belum diisi", baris disorot', toasts.some(t => /Baris #8 \(Polybag KW\): harga belum diisi/.test(t)) && (await p.$eval('#soLines .line:nth-child(8)', e => e.style.outline)) !== '', toasts.slice(-1));
const soSebelum = await p.evaluate(() => panggil('daftarSo', [S.ident, '', 30]));
const nums8 = await (await p.$$('#soLines .line'))[7].$$('input[type=number]'); await nums8[1].fill('20000');
await p.evaluate(() => simpanSoUI()); await W(3500);
const so18 = await p.evaluate(() => panggil('daftarSo', [S.ident, '', 30]));
ok('v12.4: setelah harga #8 diisi → SO 18 baris tersimpan sekaligus', toasts.some(t => /SO tersimpan/.test(t)) && so18.filter(r => r.noSo === so18[0].noSo).length === 18 && so18.length === soSebelum.length + 18, [so18.length, soSebelum.length]);

/* bersihkan: batalkan 18 baris itu supaya cek berikutnya tidak terganggu */
for (const r of so18.filter(x => x.noSo === so18[0].noSo)) await p.evaluate((id) => panggil('batalkanSo', [id, 'uji e2e 18 baris', S.ident]), r.id);
await W(500);
/* v12.3: tambah item ke SO terbuka langsung dari kartu */
await p.evaluate(() => { tampil('so'); segSo('aktif'); }); await W(1200);
ok('v12.3: kartu SO terbuka punya tombol "+ Item"', /\+ Item/.test(await T('#soBody')));
await p.evaluate((no) => soTambahItem(no), noA); await W(400);
ok('v12.3: form tambah item muncul di dalam kartu (baris item kosong siap diisi)', (await p.$('#soTambah-' + noA + ' #soLines')) !== null && (await p.$('#cb-so-0')) !== null);
await p.click('#cb-so-0'); await p.type('#cb-so-0', 'Polybag Super'); await W(300); await p.click('#cb-so-0 ~ .combo-list .combo-item'); await W(200);
await p.evaluate(() => { S.baris.so[0].qty = '30'; S.baris.so[0].harga = '27000'; S.baris.so[0].ukuran = '50 x 70'; gambarBaris('so'); });
await p.click('#btnTambahKeSo'); await W(2500);
const soT = await p.evaluate(() => panggil('daftarSo', [S.ident, '', 30]));
ok('v12.3: item ditambahkan ke ' + noA + ' (2 baris, item baru 30 kg ukuran 50 x 70, tanggal kirim ikut SO)', toasts.some(t => /ditambahkan ke/.test(t)) && soT.filter(r => r.noSo === noA).length === 2 && soT.some(r => r.noSo === noA && r.qty === 30 && r.ukuran === '50 x 70' && r.tanggalKirim === soT.find(x => x.noSo === noA && x.qty !== 30).tanggalKirim), soT.filter(r => r.noSo === noA));
/* Deny: Admin → Dokumen (lihat saja) */
await p.evaluate(() => { tampil('admin'); segAdm('dok'); }); await W(1200);
ok('v12: Deny lihat Pengaturan dokumen (readonly) + kontak', /Pengaturan dokumen/.test(await T('#admBody')) && /Budi/.test(await T('#admBody')) && (await p.$eval('#pengKgBal', e => e.readOnly)) === true);
ok('Deny: PO ditolak server', !(await rpc('simpanPo', [{ supplier: 'PT Sumber Biji Plastik', baris: [{ kode: 'RM-BP-KW', qty: 1, harga: 1 }] }])).ok);

/* ---- Yansen (GUDANG): v13 alur kirim — 1. SO · 2. Buat DO (cetak / WA) · 3. Kirim + foto DO yang sudah ditandatangani; lapor rusak ---- */
await login('Yansen', '2211');
const so = await p.evaluate(() => panggil('soTerbuka', [S.ident]));
ok('Yansen melihat SO terbuka', so.length >= 1, so[0]);
ok('v13: i18n — setiap kunci T.id ada di T.en', await p.evaluate(() => Object.keys(T.id).filter(k => !(k in T.en)).length === 0), await p.evaluate(() => Object.keys(T.id).filter(k => !(k in T.en))));
ok('v13: konteks: bisaKirim + bisaSj; tile "DO siap kirim" & "Belum foto DO" tampil di beranda (0)', (await p.evaluate(() => S.ctx.bisaKirim === true && S.ctx.bisaSj === true)) && !(await hidden('#tileSiapKirim')) && !(await hidden('#tileBelumFoto')) && (await T('#sSiapKirim')).trim() === '0', [await T('#sSiapKirim'), await T('#sBelumFoto')]);
ok('v13: soTerbuka membawa dijadwalkan = 0 & sisaRencana = sisa (belum ada DO)', so.every(x => x.dijadwalkan === 0 && x.sisaRencana === x.sisa), so[0]);
const barisKirim = so.find(x => x.sisaRencana >= 100), noKirim = barisKirim.noSo, idsSo = so.filter(x => x.noSo === noKirim).map(x => x.id), nBaris = idsSo.length;
/* v12.2 → v13: tekan SO di beranda / kartu SO → form Buat DO dengan semua baris SO itu terisi (bukan lagi form barang keluar) */
await p.evaluate((ids) => bukaKirimSo(ids), idsSo.join(',')); await W(1200);
ok('v13: tekan SO → layar DO (mode JUAL_DO): judul "Buat DO (surat jalan)", ' + nBaris + ' baris SO terisi, tanpa kotak foto & no. SJ, kolom kendaraan, tombol Simpan DO + Batal',
  (await p.evaluate(() => S.modeExt === 'JUAL_DO')) && /Buat DO/.test(await T('#rcvJudul')) && !(await hidden('#rcvForm')) && (await p.evaluate(() => S.baris.rcv.filter(b => b.idSo).length)) === nBaris
  && (await hidden('#rcvFotoWrap')) && (await hidden('#rcvSJWrap')) && !(await hidden('#rcvPengangkutWrap')) && (await T('#btnSimpanRcv')).trim() === 'Simpan DO' && !(await hidden('#btnBatalDo')), [await T('#rcvJudul'), await T('#btnSimpanRcv')]);
const hariIni = await p.evaluate(() => hariIniStr());
ok('v13: tanggal rencana kirim: label "rencana", default hari ini, max +90 hari', /rencana/i.test(await T('#rcvTanggalLabel')) && (await p.$eval('#rcvTanggal', e => e.value)) === hariIni && (await p.$eval('#rcvTanggal', e => e.max)) > hariIni, [await T('#rcvTanggalLabel'), await p.$eval('#rcvTanggal', e => e.max)]);
/* v12.5: pilihan SO per NOMOR — berlaku di form DO; Batal menutup form */
await p.evaluate(() => tutupFormDo()); await W(200);
ok('v13: Batal → form DO tertutup, daftar DO tetap tampil; v13.1: tombol atas "Buat DO" + "Kirim langsung" tampil lagi', (await hidden('#rcvForm')) && !(await hidden('#doBawah')) && !(await hidden('#doAtas')) && /Buat DO/.test(await T('#doAtas')) && /Kirim langsung/.test(await T('#doAtas')), await T('#doAtas'));
await p.evaluate(() => bukaFormDo()); await W(1200);
ok('v13.1: form DO terbuka → tombol atas disembunyikan (tidak ada "Buat DO" ganda yang mengosongkan isian)', await hidden('#doAtas'));
const soOpt = await p.$$eval('#rcvSoPilih option', o => o.map(x => x.value).filter(Boolean));
ok('v12.5: pilihan SO di form DO per nomor SO (value SO:<no>), bukan per baris', soOpt.length >= 1 && soOpt.every(v => v.indexOf('SO:') === 0) && soOpt.length === new Set(so.map(x => x.noSo)).size, soOpt);
await p.selectOption('#rcvSoPilih', 'SO:' + noKirim); await W(500);
ok('v13.1: kotak "Dari sales order" tetap menampilkan SO yang dipilih (bukan kembali ke placeholder)', (await p.$eval('#rcvSoPilih', e => e.value)) === 'SO:' + noKirim, await p.$eval('#rcvSoPilih', e => e.value));
ok('v12.5: pilih SO → semua ' + nBaris + ' ukuran terisi, customer terisi, panel "n/n ukuran ikut dikirim" tampil', (await p.evaluate(() => S.baris.rcv.filter(b => b.idSo).length)) === nBaris && (await p.evaluate(() => comboNama('rcvPartner'))) === barisKirim.customer && (new RegExp(nBaris + '/' + nBaris)).test(await T('#rcvSoInfo')), await T('#rcvSoInfo'));
if (nBaris >= 2) {
  await p.evaluate(() => hapusBaris('rcv', 0)); await W(200);
  ok('v12.5: ✕ satu ukuran → panel (n−1)/n + tombol Centang semua', (new RegExp((nBaris - 1) + '/' + nBaris)).test(await T('#rcvSoInfo')) && /Centang semua/.test(await T('#rcvSoInfo')), await T('#rcvSoInfo'));
  await p.click('#rcvSoInfo button:has-text("Centang semua")'); await W(300);
  ok('v12.5: Centang semua → semua ukuran kembali terisi', (await p.evaluate(() => S.baris.rcv.filter(b => b.idSo).length)) === nBaris);
}
await p.click('#rcvSoInfo button:has-text("Kosongkan")'); await W(300);
ok('v12.5: Kosongkan → tidak ada baris SO, panel hilang; v13.1: kotak SO kembali ke placeholder', (await p.evaluate(() => S.baris.rcv.filter(b => b.idSo).length)) === 0 && (await hidden('#rcvSoInfo')) && (await p.$eval('#rcvSoPilih', e => e.value)) === '');
/* Buat DO: satu baris SO, 100 kg, kendaraan diisi */
await p.evaluate((ids) => bukaKirimSo(ids), idsSo.join(',')); await W(1200);
await p.evaluate((id) => { S.baris.rcv = S.baris.rcv.filter(b => b.idSo === id); S.baris.rcv[0].qty = '100'; gambarBaris('rcv'); gambarSoInfo(); }, barisKirim.id);
await p.fill('#rcvPengangkut', 'B 1234 XYZ · Pak Udin');
await p.evaluate(() => simpanMutasiUI()); await W(2500);
ok('v13: Simpan DO → toast "DO tersimpan · SJ/YYYY/MM/001"; banner hasil: nomor, 100 kg, tombol Cetak DO + Kirim; form tertutup', toasts.some(t => /DO tersimpan · SJ\/\d{4}\/\d{2}\/001/.test(t)) && /SJ\/\d{4}\/\d{2}\/001/.test(await T('#doHasil')) && /100 kg/.test(await T('#doHasil')) && /Cetak DO/.test(await T('#doHasil')) && /Kirim/.test(await T('#doHasil')) && (await hidden('#rcvForm')), [toasts.slice(-1), (await T('#doHasil')).slice(0, 160)]);
ok('v13: stok polybag KW TETAP 235 setelah Simpan DO — stok belum bergerak', (await p.evaluate(() => panggil('laporanStok', [S.ident]))).daftar.find(x => x.kode === 'FG-PB-KW').gbj === 235);
const doSiap = await p.evaluate(() => panggil('daftarKiriman', [S.ident, 'siap', 'CUSTOMER']));
ok('v13: daftarKiriman siap: 1 DO DISIAPKAN 100 kg, nomor SJ, token dokumen, noSo, bolehKirim/Ubah/Batal', doSiap.length === 1 && doSiap[0].status === 'DISIAPKAN' && doSiap[0].totalKg === 100 && /^SJ\//.test(doSiap[0].noSuratJalan) && !!doSiap[0].token && doSiap[0].noSo === noKirim && doSiap[0].bolehKirim && doSiap[0].bolehUbah && doSiap[0].bolehBatal, doSiap[0]);
const daftarDo = await T('#doDaftar');
ok('v13: tab Siap kirim: kartu DO (nomor, rencana, kendaraan, Cetak DO / Ubah DO / Batalkan DO, tombol Kirim besar); counter 1', /SJ\//.test(daftarDo) && /B 1234 XYZ/.test(daftarDo) && /Cetak DO/.test(daftarDo) && /Ubah DO/.test(daftarDo) && /Batalkan DO/.test(daftarDo) && (await T('#cntDoSiap')).trim() === '1' && !!(await p.$('#doDaftar .btn.besar')), daftarDo.slice(0, 200));
await p.screenshot({ path: OUT + '/v13-do-siap.png', fullPage: true });
const soSesudah = await p.evaluate(() => panggil('soTerbuka', [S.ident]));
ok('v13: soTerbuka: baris yang dijadwalkan → dijadwalkan 100, sisaRencana = sisa − 100', soSesudah.some(x => x.id === barisKirim.id && x.dijadwalkan === 100 && x.sisaRencana === x.sisa - 100), soSesudah.find(x => x.id === barisKirim.id));
await p.evaluate(() => { tampil('so'); segSo('aktif'); }); await W(1500);
const kartuSoT = await T('#so-' + noKirim);
ok('v13: kartu SO: blok DO (nomor · 100 kg · rencana · Cetak DO · Kirim) + "dijadwalkan 100 kg"; tombol Kirim per baris hilang', /SJ\//.test(kartuSoT) && /100 kg/.test(kartuSoT) && /Cetak DO/.test(kartuSoT) && /dijadwalkan 100 kg/.test(kartuSoT) && (await p.$$('#so-' + noKirim + ' .do-baris button:has-text("Kirim")')).length === 1 && (await p.$$('#so-' + noKirim + ' .btnrow button:has-text("Kirim")')).length === 0, kartuSoT.slice(0, 300));
const adaSisa = soSesudah.some(x => x.noSo === noKirim && x.sisaRencana > 0);
ok('v13.1: kartu SO: "Buat DO · kg" dan "Kirim · kg" (langsung) sejajar untuk sisa yang belum dijadwalkan; Dokumen SO + Invoice tetap ada', (adaSisa ? (await p.$$('#so-' + noKirim + ' .do-aksi button.do-kirim')).length === 1 && (await p.$$('#so-' + noKirim + ' .do-aksi button.do-buat')).length === 1 : (await p.$$('#so-' + noKirim + ' .do-aksi')).length === 0) && /Dokumen SO/.test(kartuSoT) && /Invoice/.test(kartuSoT), [adaSisa, kartuSoT.slice(0, 200)]);
await p.screenshot({ path: OUT + '/v13-so-do.png', fullPage: true });
await p.evaluate(() => { tampil('home'); muatKonteks(true); }); await W(1500);
ok('v13: beranda: tile DO siap kirim = 1' + ((await p.evaluate((no) => (S.ctx.soHariIni || []).some(g => g.noSo === no), noKirim)) ? '; kartu Kirim hari ini punya tombol Kirim (DO siap)' : ''), (await T('#sSiapKirim')).trim() === '1' && ((await p.evaluate((no) => !(S.ctx.soHariIni || []).some(g => g.noSo === no), noKirim)) || /Kirim/.test(await T('#kirimHariIni'))), [await T('#sSiapKirim'), (await T('#kirimHariIni')).slice(0, 120)]);
/* 2. Cetak / WA — dokumen DO sudah ada sejak DO dibuat (mode lihat: tanpa form, hanya PDF / Cetak / WA) */
await p.evaluate(() => bukaKiriman('siap')); await W(1200);
await p.click('#doDaftar button:has-text("Cetak DO")'); await W(1500);
ok('v13: Cetak DO → modal dokumen mode lihat: form tersembunyi, judul = nomor DO · customer, daftar punya surat jalan', !(await hidden('#dokWrap')) && (await hidden('#dokForm')) && /SJ\//.test(await T('#dokJudul')) && /SJ\//.test(await T('#dokDaftar')), [await T('#dokJudul'), (await T('#dokDaftar')).slice(0, 200)]);
const sjUrl = await p.evaluate((tok) => urlDok(tok), doSiap[0].token);
const sjHtml = await (await fetch(sjUrl)).text();
ok('v13: halaman /dok DO (draft): SURAT JALAN, Referensi SO, kendaraan, kg tanpa harga, 3 tanda tangan, bukan bukti tagihan', /SURAT JALAN/.test(sjHtml) && /Referensi SO/.test(sjHtml) && /B 1234 XYZ/.test(sjHtml) && !/Harga \/ kg/.test(sjHtml) && !/Rp /.test(sjHtml) && /Sopir \/ ekspedisi/.test(sjHtml) && /Penerima/.test(sjHtml), sjHtml.length);
await p.evaluate(() => bukaWa(0)); await W(800);
ok('v12.9/v13: pesan WA surat jalan menyebut nomor + 100 kg + link', /surat jalan SJ\//.test(await p.$eval('#waPesan', e => e.value)) && /100 kg/.test(await p.$eval('#waPesan', e => e.value)), await p.$eval('#waPesan', e => e.value));
await p.evaluate(() => tutupWa()); await p.evaluate(() => tutupDok()); await W(300);
/* 3. Kirim: qty sebenarnya + tanggal + foto DO yang sudah ditandatangani (kamera / galeri / buat-cetak DO) */
await p.evaluate((id) => bukaKirimDo(id), doSiap[0].id); await W(1500);
ok('v13: lembar Kirim: qty 100 + stok 235 kg, tanggal kirim hari ini, kendaraan dari DO, kotak "Upload foto DO", tombol "Kirim · foto menyusul" + Cetak DO', !(await hidden('#kirimWrap')) && (await p.$eval('#kirim-q-0', e => e.value)) === '100' && /235 kg/.test(await T('#kirimBody')) && (await p.$eval('#kirimTanggal', e => e.value)) === hariIni && (await p.$eval('#kirimPengangkut', e => e.value)) === 'B 1234 XYZ · Pak Udin' && /Upload foto DO/.test(await T('#kirimBody')) && /foto menyusul/.test(await T('#btnKirimDo')) && /Cetak DO/.test(await T('#kirimBody')), (await T('#kirimBody')).slice(0, 300));
await p.screenshot({ path: OUT + '/v13-kirim.png', fullPage: true });
await p.evaluate(() => pilihFotoKirim()); await W(400);
ok('v13: kotak foto DO → pilihan Kamera / Galeri / "Buat / cetak DO"', /Kamera/.test(await T('#fotoSumber')) && /Galeri/.test(await T('#fotoSumber')) && /Buat \/ cetak DO/.test(await T('#fotoSumber')), await T('#fotoSumber'));
await p.click('#fotoSumber button:has-text("Buat / cetak DO")'); await W(1200);
ok('v13: "Buat / cetak DO" dari lembar Kirim → modal dokumen DO terbuka di atas lembar Kirim', !(await hidden('#dokWrap')) && !(await hidden('#kirimWrap')) && /SJ\//.test(await T('#dokJudul')) && (await p.$('#fotoSumber')) === null);
await p.evaluate(() => tutupDok()); await W(200);
await p.setInputFiles('#kirimFile', { name: 'do-ttd.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(PNG.split(',')[1], 'base64') }); await W(1500);
ok('v13: foto DO dipilih (input file) → kotak terisi, tombol jadi "Kirim"', (await p.$eval('#kirimPhoto', e => e.className)) === 'photo filled' && (await T('#btnKirimDo')).trim() === 'Kirim' && (await p.evaluate(() => !!S.foto.kirim)), [await p.$eval('#kirimPhoto', e => e.className), await T('#btnKirimDo')]);
await p.evaluate(() => kirimDoUI()); await W(3000);
ok('v13: Kirim → toast "Terkirim · SJ/…/001 · 100 kg"; banner Terkirim + Cetak DO + Tutup', toasts.some(t => /Terkirim · SJ\/\d{4}\/\d{2}\/001/.test(t)) && /Terkirim/.test(await T('#kirimBody')) && /Cetak DO/.test(await T('#kirimBody')) && /Tutup/.test(await T('#kirimBody')), [toasts.slice(-1), (await T('#kirimBody')).slice(0, 200)]);
await p.evaluate(() => tutupKirim()); await W(800);
const rk1 = (await p.evaluate(() => panggil('riwayatInput', ['JUAL_KELUAR', 14, S.ident])))[0];
ok('pengiriman sesuai SO tersimpan & final; v13: no. surat jalan = nomor DO, idKiriman terisi, foto ada, bukan kandidat surat jalan baru', rk1.status === 'DISETUJUI' && /^SJ\/\d{4}\/\d{2}\/001$/.test(rk1.noSuratJalan) && !!rk1.idKiriman && !!rk1.foto && rk1.bolehSj === false, rk1);
ok('stok polybag KW 235 − 100 = 135 — baru bergerak saat Kirim', (await p.evaluate(() => panggil('laporanStok', [S.ident]))).daftar.find(x => x.kode === 'FG-PB-KW').gbj === 135);
ok('v13: setelah kirim: tab Siap kirim kosong, counter kosong; riwayat barang keluar: kepala "Kiriman" dengan nomor DO + tombol Cetak DO', /Belum ada DO/.test(await T('#doDaftar')) && (await T('#cntDoSiap')).trim() === '' && /Kiriman/.test(await T('#rcvRiwayat')) && /SJ\/\d{4}\/\d{2}\/001/.test(await T('#rcvRiwayat')) && /Cetak DO/.test(await T('#rcvRiwayat')), [(await T('#doDaftar')).slice(0, 80), (await T('#rcvRiwayat')).slice(0, 200)]);
await p.evaluate(() => segDo('dikirim')); await W(1200);
ok('v13: tab Sudah dikirim: kartu DO "dikirim", foto DO ada, tombol Ganti foto DO + Cetak DO', /dikirim/.test(await T('#doDaftar')) && /foto DO ada/.test(await T('#doDaftar')) && /Ganti foto DO/.test(await T('#doDaftar')) && /Cetak DO/.test(await T('#doDaftar')), (await T('#doDaftar')).slice(0, 200));
await p.screenshot({ path: OUT + '/v13-dikirim.png', fullPage: true });
/* v13: DO kedua untuk sisa SO → Ubah DO (nomor tetap, dokumen dibuat ulang) → Batalkan DO (alasan wajib lewat lembar in-app) */
const sisaR = soSesudah.filter(x => x.noSo === noKirim && x.sisaRencana > 0);
if (sisaR.length) {
  await p.evaluate(() => bukaFormDo()); await W(800);
  await p.selectOption('#rcvSoPilih', 'SO:' + noKirim); await W(500);
  ok('v13: pilih SO di form DO → hanya sisa yang belum dijadwalkan yang masuk (' + sisaR.length + ' baris, qty = sisaRencana)', (await p.evaluate(() => S.baris.rcv.filter(b => b.idSo).length)) === sisaR.length && (await p.evaluate(() => S.baris.rcv.filter(b => b.idSo).map(b => parseFloat(b.qty)).sort().join(','))) === sisaR.map(x => x.sisaRencana).sort().join(','), await p.evaluate(() => S.baris.rcv));
  await p.evaluate(() => simpanMutasiUI()); await W(2500);
  const doB = await p.evaluate(() => panggil('daftarKiriman', [S.ident, 'siap', 'CUSTOMER']));
  ok('v13: DO kedua tersimpan (nomor …/002)', doB.length === 1 && /\/002$/.test(doB[0].noSuratJalan), doB[0]);
  await p.evaluate((id) => ubahDoUI(id), doB[0].id); await W(1500);
  ok('v13: Ubah DO → form terisi: judul "Ubah DO · nomor", baris & kendaraan dari DO', /Ubah DO/.test(await T('#rcvJudul')) && (await p.evaluate(() => S.baris.rcv.length)) === doB[0].baris.length && (await p.evaluate(() => comboNama('rcvPartner'))) === doB[0].tujuan, await T('#rcvJudul'));
  await p.evaluate(() => { S.baris.rcv[0].qty = String(Math.max(1, parseFloat(S.baris.rcv[0].qty) - 1)); gambarBaris('rcv'); });
  await p.fill('#rcvPengangkut', 'B 9 ABC');
  await p.evaluate(() => simpanMutasiUI()); await W(2500);
  const doB2 = await p.evaluate(() => panggil('daftarKiriman', [S.ident, 'siap', 'CUSTOMER']));
  ok('v13: DO diubah: toast, nomor tetap, total −1 kg, kendaraan baru, dokumen DO dibuat ulang (token baru)', toasts.some(t => /DO diubah/.test(t)) && doB2[0].noSuratJalan === doB[0].noSuratJalan && doB2[0].totalKg === doB[0].totalKg - 1 && doB2[0].pengangkut === 'B 9 ABC' && doB2[0].token !== doB[0].token, [doB[0], doB2[0]]);
  nativeDialogSebelum = nativeDialog;
  await p.evaluate((id) => batalDoUI(id), doB2[0].id); await W(2500);
  ok('v13: Batalkan DO → alasan lewat lembar in-app (bukan prompt), DO hilang dari Siap kirim, sisaRencana SO kembali', nativeDialog === nativeDialogSebelum && toasts.some(t => /DO dibatalkan/.test(t)) && (await p.evaluate(() => panggil('daftarKiriman', [S.ident, 'siap', 'CUSTOMER']))).length === 0 && (await p.evaluate(() => panggil('soTerbuka', [S.ident]))).filter(x => x.noSo === noKirim && x.sisaRencana > 0).length === sisaR.length, toasts.slice(-2));
}

/* v13.1: Kirim LANGSUNG dari kartu SO (langkah Buat DO dilewati) — surat jalan dibuat otomatis, stok bergerak saat Kirim */
const sisaL = (await p.evaluate(() => panggil('soTerbuka', [S.ident]))).filter(x => x.noSo === noKirim && x.sisaRencana > 0);
if (sisaL.length) {
  const kgL = sisaL.reduce((a, x) => a + x.sisaRencana, 0);
  const stokMap0 = Object.fromEntries((await p.evaluate(() => panggil('laporanStok', [S.ident]))).daftar.map(x => [x.kode, x.gbj]));
  await p.evaluate(() => { tampil('so'); segSo('aktif'); }); await W(1500);
  ok('v13.1: kartu SO: tombol "Kirim · ' + kgL + ' kg" (langsung) di samping "Buat DO · ' + kgL + ' kg"', (await p.$$('#so-' + noKirim + ' .do-aksi button.do-kirim')).length === 1 && (new RegExp('Kirim · ' + String(kgL).replace('.', '[.,]') + ' kg')).test(await T('#so-' + noKirim)) && (new RegExp('Buat DO · ' + String(kgL).replace('.', '[.,]') + ' kg')).test(await T('#so-' + noKirim)), (await T('#so-' + noKirim)).slice(0, 300));
  await p.click('#so-' + noKirim + ' .do-aksi button.do-kirim'); await W(1200);
  ok('v13.1: lembar Kirim langsung: ' + sisaL.length + ' baris (qty = sisa), tanpa nomor DO, keterangan "dibuat otomatis", tombol "Buat / cetak DO" + "Kirim · foto menyusul"', !(await hidden('#kirimWrap')) && (await p.evaluate(() => S.kirim && S.kirim.langsung === true ? S.kirim.baris.length : -1)) === sisaL.length && /dibuat otomatis/.test(await T('#kirimSub')) && /Buat \/ cetak DO/.test(await T('#kirimBody')) && /foto menyusul/.test(await T('#btnKirimDo')), (await T('#kirimSub')) + ' | ' + (await T('#kirimBody')).slice(0, 200));
  await p.screenshot({ path: OUT + '/v131-kirim-langsung.png', fullPage: true });
  const barisK = await p.evaluate(() => S.kirim.baris.map(b => ({ kode: b.kode, qty: b.qty, idSo: b.idSo })));
  let idxL = 0; barisK.forEach((b, i) => { if ((stokMap0[b.kode] || 0) > (stokMap0[barisK[idxL].kode] || 0)) idxL = i; });   // kirim ukuran yang stoknya ada; ukuran lain diisi 0 (tidak ikut)
  const kodeL = barisK[idxL].kode, kgKirim = barisK[idxL].qty, idSoL = barisK[idxL].idSo, stokL0 = stokMap0[kodeL] || 0;
  await p.evaluate((idx) => { S.kirim.baris.forEach((b, i) => { if (i !== idx) document.getElementById('kirim-q-' + i).value = '0'; }); }, idxL);
  await p.fill('#kirimPengangkut', 'B 131 LG · Pak Udin');
  await p.setInputFiles('#kirimFile', { name: 'do-langsung.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(PNG.split(',')[1], 'base64') }); await W(1500);
  ok('v13.1: foto dipilih di lembar Kirim langsung → tombol "Kirim"', (await T('#btnKirimDo')).trim() === 'Kirim');
  const nT1 = toasts.length;
  await p.evaluate(() => kirimDoUI()); await W(3500);
  const dikL = (await p.evaluate(() => panggil('daftarKiriman', [S.ident, 'dikirim', 'CUSTOMER']))).find(d => d.pengangkut === 'B 131 LG · Pak Udin');
  ok('v13.1: Kirim langsung → toast Terkirim + nomor SJ baru; DO langsung "dikirim" dengan foto + token (Cetak DO), ' + kgKirim + ' kg; stok −' + kgKirim + '; Siap kirim tetap kosong', toasts.slice(nT1).some(t => /Terkirim · SJ\//.test(t)) && !!dikL && dikL.status === 'DIKIRIM' && !!dikL.foto && !!dikL.token && dikL.totalKg === kgKirim && dikL.noSo === noKirim && ((await p.evaluate(() => panggil('laporanStok', [S.ident]))).daftar.find(x => x.kode === kodeL) || { gbj: 0 }).gbj === stokL0 - kgKirim && (await p.evaluate(() => panggil('daftarKiriman', [S.ident, 'siap', 'CUSTOMER']))).length === 0, [toasts.slice(nT1), dikL]);
  ok('v13.1: banner Terkirim + Cetak DO di lembar; halaman /dok DO langsung = SURAT JALAN dengan Referensi SO', /Terkirim/.test(await T('#kirimBody')) && /Cetak DO/.test(await T('#kirimBody')) && /SURAT JALAN/.test(await (await fetch(await p.evaluate((tok) => urlDok(tok), dikL.token))).text()));
  await p.evaluate(() => tutupKirim()); await W(300);
  const soL = (await p.evaluate(() => panggil('daftarSo', [S.ident, 'SEMUA', 100]))).filter(x => x.noSo === noKirim);
  ok('v13.1: SO: DO langsung tercantum di kartu (nomor, dikirim, foto); baris yang dikirim SELESAI', soL.some(x => (x.kiriman || []).some(d => d.nomor === dikL.noSuratJalan && d.status === 'DIKIRIM' && d.foto)) && soL.some(x => x.id === idSoL && x.status === 'SELESAI'), soL.map(x => [x.id, x.status, (x.kiriman || []).length]));
  const rkL = (await p.evaluate(() => panggil('riwayatInput', ['JUAL_KELUAR', 14, S.ident]))).find(r => r.idKiriman === dikL.id);
  ok('v13.1: riwayat barang keluar: baris OUT dari kirim langsung punya no. SJ = nomor DO + idKiriman + foto', !!rkL && rkL.noSuratJalan === dikL.noSuratJalan && !!rkL.foto, rkL);
}

await p.evaluate(() => tampil('rusak')); await W(800);
await p.click('#cb-rusak-0'); await p.type('#cb-rusak-0', 'Biji Plastik KW'); await W(300); await p.click('#cb-rusak-0 ~ .combo-list .combo-item'); await W(200);
await p.evaluate(() => { S.baris.rusak[0].qty = '5'; gambarBaris('rusak'); });
await p.fill('#rusakPenyebab', 'karung bocor');
await p.evaluate(() => simpanRusakUI()); await W(2500);
ok('laporan rusak tersimpan — stok langsung turun (750 − 5 = 745)', toasts.some(t => /stok sudah dikurangi/.test(t)) && (await p.evaluate(() => panggil('laporanStok', [S.ident]))).daftar.find(x => x.kode === 'RM-BP-KW').gbj === 745, toasts.slice(-1));
ok('riwayat rusak: DISETUJUI, Yansen (manager gudang) punya tombol batal', /Disetujui/.test(await T('#rusakRiwayat')) && (await p.$$('#rusakRiwayat .btn.ghost[aria-label]')).length > 0);

/* ---- daur ulang BS: v13 — Buat DO (BS ke chassen) → Kirim TANPA foto (foto menyusul) → tab Belum foto DO → Foto DO ---- */
await p.evaluate(() => tampil('daur')); await W(1000);
ok('v13: layar daur ulang: tab Siap kirim / Di chassen / Belum foto DO / Selesai + tombol "Buat DO (BS ke chassen)"; Siap kirim kosong', !(await hidden('#segDaurSiap')) && !(await hidden('#segDaurFoto')) && !(await hidden('#btnBuatDoDaur')) && /Belum ada DO/.test(await T('#daurSiap')), (await T('#daurSiap')).slice(0, 120));
await p.click('#btnBuatDoDaur'); await W(600);
ok('v13: form DO daur: judul BS ke chassen, tanpa kotak foto & no. SJ, ada tanggal rencana + kendaraan, tombol Simpan DO', /BS ke chassen/.test(await T('#daurNew h2')) && (await p.$('#daurPhoto')) === null && (await p.$('#daurNoSJ')) === null && !!(await p.$('#daurPengangkut')) && (await T('#btnKirimDaur')).trim() === 'Simpan DO', [await T('#daurNew h2'), await T('#btnKirimDaur')]);
await p.click('#daurVendor'); await p.type('#daurVendor', 'CV Chassen Mitra' + SUF); await W(300); await p.click('#daurVendor ~ .combo-list .combo-tambah'); await W(1200);
await p.click('#cb-daur-0'); await p.type('#cb-daur-0', 'BS KW'); await W(300); await p.click('#cb-daur-0 ~ .combo-list .combo-item'); await W(200);
await p.evaluate(() => { S.baris.daur[0].qty = '20'; gambarBaris('daur'); });
await p.fill('#daurPengangkut', 'L 300 · Pak Joko');
const bsSebelum = (await p.evaluate(() => panggil('laporanStok', [S.ident]))).daftar.find(x => x.kode === 'SCR-BS-KW').gbj;
await p.evaluate(() => simpanDoDaurUI()); await W(2500);
const dSiap = await p.evaluate(() => panggil('daftarKiriman', [S.ident, 'siap', 'DAUR']));
ok('v13: DO daur tersimpan: toast, tab Siap kirim 1 DO 20 kg (jenis DAUR, nomor …/00N), stok BS belum bergerak', toasts.some(t => /DO tersimpan · SJ\//.test(t)) && dSiap.length === 1 && dSiap[0].jenis === 'DAUR' && dSiap[0].totalKg === 20 && /^SJ\//.test(dSiap[0].noSuratJalan) && (await p.evaluate(() => panggil('laporanStok', [S.ident]))).daftar.find(x => x.kode === 'SCR-BS-KW').gbj === bsSebelum && /Kirim/.test(await T('#daurSiap')) && (await T('#cntDaurSiap')).trim() === '1', [dSiap[0], (await T('#daurSiap')).slice(0, 160)]);
await p.screenshot({ path: OUT + '/v13-daur-siap.png', fullPage: true });
await p.evaluate((id) => bukaKirimDo(id), dSiap[0].id); await W(1500);
ok('v13: lembar Kirim DO daur: qty 20, stok BS ' + bsSebelum + ' kg, kendaraan, tombol "Kirim · foto menyusul"', (await p.$eval('#kirim-q-0', e => e.value)) === '20' && (new RegExp(String(bsSebelum).replace('.', '[.,]') + ' kg')).test(await T('#kirimBody')) && (await p.$eval('#kirimPengangkut', e => e.value)) === 'L 300 · Pak Joko' && /foto menyusul/.test(await T('#btnKirimDo')), (await T('#kirimBody')).slice(0, 200));
await p.evaluate(() => kirimDoUI()); await W(3000);
const dur = await p.evaluate(() => panggil('daftarDaurUlang', [S.ident]));
ok('v13: kirim ke chassen TANPA foto diterima — banner foto menyusul; Daur_Ulang BERJALAN dengan idKiriman; stok BS −20', toasts.some(t => /Terkirim · SJ\//.test(t)) && /menyusul/i.test(await T('#kirimBody')) && dur.length >= 1 && dur[0].status === 'BERJALAN' && !!dur[0].idKiriman && (await p.evaluate(() => panggil('laporanStok', [S.ident]))).daftar.find(x => x.kode === 'SCR-BS-KW').gbj === bsSebelum - 20, [dur[0], (await T('#kirimBody')).slice(0, 160)]);
await p.evaluate(() => tutupKirim()); await W(800);
await p.evaluate(() => segDaur('belumFoto')); await W(1200);
const ctxBf = await p.evaluate(() => panggil('getKonteks', [S.ident]).then(c => c.ringkasan));
ok('v13: tab Belum foto DO (daur): 1 kiriman dengan tombol Foto DO; counter 1; ringkasan beranda belumFotoSj = 1, siapKirim = 0', /Foto DO/.test(await T('#daurFoto')) && (await T('#cntDaurFoto')).trim() === '1' && ctxBf.belumFotoSj === 1 && ctxBf.siapKirim === 0, [ctxBf, (await T('#daurFoto')).slice(0, 160)]);
await p.screenshot({ path: OUT + '/v13-daur-belum-foto.png', fullPage: true });
const dbf = await p.evaluate(() => panggil('daftarKiriman', [S.ident, 'belumFoto', 'DAUR']));
await p.evaluate((id) => { S.fotoDoTarget = { id: id, ganti: false }; }, dbf[0].id);
await p.setInputFiles('#doFile', { name: 'sj-chassen.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(PNG.split(',')[1], 'base64') }); await W(3000);
const dDik = await p.evaluate(() => panggil('daftarKiriman', [S.ident, 'dikirim', 'DAUR']));
ok('v13: Foto DO menyusul (fotoSj) → toast, tab Belum foto kosong, kiriman punya foto', toasts.some(t => /Foto DO tersimpan/.test(t)) && /Semua kiriman sudah ada foto/.test(await T('#daurFoto')) && dDik.length === 1 && !!dDik[0].foto, [toasts.slice(-1), dDik[0]]);
/* v12.9 → v13: surat jalan BS ke chassen = dokumen DO dari kiriman (dibuat saat DO), halaman /dok: Jasa daur ulang, vendor, Referensi daur ulang */
const sjdHtml = await (await fetch(await p.evaluate((tok) => urlDok(tok), dDik[0].token))).text();
ok('v13: halaman DO daur ulang: SURAT JALAN, Jasa daur ulang, vendor, Referensi daur ulang, kendaraan', /SURAT JALAN/.test(sjdHtml) && /Jasa daur ulang/.test(sjdHtml) && /Chassen Mitra/.test(sjdHtml) && /Referensi daur ulang/.test(sjdHtml) && /L 300/.test(sjdHtml), sjdHtml.length);
await p.evaluate(() => segDaur('list')); await W(1500);
ok('v13: kartu Di chassen: BERJALAN 20 kg, tombol Cetak DO (dokumen kiriman, bukan surat jalan baru)', /20 kg/.test(await T('#daurList')) && /Cetak DO/.test(await T('#daurList')) && !/Surat jalan/.test(await T('#daurList')), (await T('#daurList')).slice(0, 200));
/* v13.1: Kirim BS LANGSUNG (tanpa Buat DO) dari layar daur ulang → lembar Kirim → tanpa foto → Belum foto DO */
await p.evaluate(() => segDaur('siap')); await W(800);
ok('v13.1: layar daur: dua tombol sejajar — "Buat DO (BS ke chassen)" + "Kirim BS langsung"', !(await hidden('#btnBuatDoDaur')) && !(await hidden('#btnKirimDaurLangsung')) && /Kirim BS langsung/.test(await T('#daurAtas')), await T('#daurAtas'));
await p.click('#btnKirimDaurLangsung'); await W(600);
ok('v13.1: form mode Kirim BS langsung: judul "Kirim BS ke chassen", tanpa tanggal rencana, tombol "Lanjut ke Kirim"; tombol atas disembunyikan', /Kirim BS ke chassen/.test(await T('#daurDoJudul')) && (await hidden('#daurTanggalWrap')) && (await T('#btnKirimDaur')).trim() === 'Lanjut ke Kirim' && (await hidden('#btnBuatDoDaur')) && (await hidden('#btnKirimDaurLangsung')), [await T('#daurDoJudul'), await T('#btnKirimDaur')]);
await p.evaluate((nm) => { pasangCombo($('daurVendor'), Object.assign({}, $('daurVendor')._combo, { nilai: nm })); }, 'CV Chassen Mitra' + SUF); await W(300);   // vendor yang sama dengan DO daur sebelumnya
await p.click('#cb-daur-0'); await p.type('#cb-daur-0', 'BS KW'); await W(300); await p.click('#cb-daur-0 ~ .combo-list .combo-item'); await W(200);
await p.evaluate(() => { S.baris.daur[0].qty = '8'; gambarBaris('daur'); });
const bsL0 = (await p.evaluate(() => panggil('laporanStok', [S.ident]))).daftar.find(x => x.kode === 'SCR-BS-KW').gbj;
await p.evaluate(() => simpanDoDaurUI()); await W(800);
ok('v13.1: Lanjut ke Kirim → lembar Kirim langsung (DAUR): qty 8, stok BS, tombol "Kirim · foto menyusul"', !(await hidden('#kirimWrap')) && (await p.evaluate(() => !!(S.kirim && S.kirim.langsung && S.kirim.jenis === 'DAUR'))) && (await p.$eval('#kirim-q-0', e => e.value)) === '8' && (new RegExp(String(bsL0).replace('.', '[.,]') + ' kg')).test(await T('#kirimBody')) && /foto menyusul/.test(await T('#btnKirimDo')), (await T('#kirimBody')).slice(0, 200));
await p.screenshot({ path: OUT + '/v131-daur-kirim-langsung.png', fullPage: true });
const nT2 = toasts.length;
await p.evaluate(() => kirimDoUI()); await W(3500);
const durL = (await p.evaluate(() => panggil('daftarDaurUlang', [S.ident]))).filter(d => d.status === 'BERJALAN');
ok('v13.1: Kirim BS langsung tanpa foto → Terkirim + foto menyusul; Daur_Ulang BERJALAN baru dengan idKiriman; stok BS −8; layar pindah ke tab Belum foto DO', toasts.slice(nT2).some(t => /Terkirim · SJ\//.test(t)) && durL.length === 2 && durL.every(d => d.idKiriman) && (await p.evaluate(() => panggil('laporanStok', [S.ident]))).daftar.find(x => x.kode === 'SCR-BS-KW').gbj === bsL0 - 8 && (await p.evaluate(() => S.daurTab)) === 'belumFoto', [durL.length, toasts.slice(nT2)]);
await p.evaluate(() => tutupKirim()); await W(800);
ok('v13.1: tab Belum foto DO (daur) berisi kiriman langsung dengan tombol Foto DO; tombol atas tampil lagi; form tertutup', /Foto DO/.test(await T('#daurFoto')) && !(await hidden('#btnKirimDaurLangsung')) && (await hidden('#daurNew')), (await T('#daurFoto')).slice(0, 160));
await p.evaluate(() => keluar()); await W(600);
ok('v13: keluar() mengosongkan daftar DO / lembar Kirim / daftar daur', await p.evaluate(() => ['doDaftar', 'doHasil', 'kirimBody', 'daurSiap', 'daurFoto'].every(id => !document.getElementById(id).innerHTML) && document.getElementById('kirimWrap').classList.contains('hide')));
await login('Yansen', '2211');
await p.evaluate(() => tutupDok());
await p.screenshot({ path: OUT + '/v11-yansen.png', fullPage: true });

/* ---- Manager: batalkan laporan rusak, laporan, SKU ---- */
ok('login manager', /Manager ·/.test(await login('Manager', '1357')));
ok('manager: semua tile tampil (PO, SO, gudang, rusak), Admin tampil', !(await hidden('#tilePo')) && !(await hidden('#tileSo')) && !(await hidden('#tileRusak')) && !(await hidden('#nav-admin')));
await p.evaluate(() => tampil('rusak')); await W(1000);
ok('manager melihat tombol batal di riwayat rusak', (await p.$$('#rusakRiwayat .btn.ghost[aria-label]')).length > 0);
await p.click('#rusakRiwayat .btn.ghost[aria-label]'); await W(2000);
ok('laporan rusak dibatalkan → stok kembali 750', (await p.evaluate(() => panggil('laporanStok', [S.ident]))).daftar.find(x => x.kode === 'RM-BP-KW').gbj === 750);
/* v12.6: opname bertanggal di Admin → Opname gudang */
await p.evaluate(() => { tampil('admin'); segAdm('opname'); }); await W(1500);
ok('v12.6: form opname punya tanggal posisi (default hari ini, max hari ini)', (await p.$eval('#opTanggal', e => e.value)) === (await p.evaluate(() => hariIniStr())) && (await p.$eval('#opTanggal', e => e.max)) === (await p.evaluate(() => hariIniStr())));
const sysNow = await p.evaluate(() => S.opname.items.find(i => i.kode === 'RM-BP-KW').sistem);
const kemarin = await p.evaluate(() => { const d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); });
await p.fill('#opTanggal', kemarin); await p.$eval('#opTanggal', e => e.dispatchEvent(new Event('change'))); await W(1500);
const sysKemarin = await p.evaluate(() => S.opname.items.find(i => i.kode === 'RM-BP-KW').sistem);
ok('v12.6: ganti tanggal → kemarin: banner "posisi akhir" tampil, sistem biji KW = 0 (semua transaksi e2e hari ini) vs sekarang ' + sysNow, (await p.$eval('#opTanggal', e => e.value)) === kemarin && /posisi stok akhir/.test(await T('#admBody')) && sysKemarin === 0 && sysNow > 0, [sysNow, sysKemarin]);
const idxKw = await p.evaluate(() => S.opname.items.findIndex(i => i.kode === 'RM-BP-KW'));
await p.fill('#opr-' + idxKw + ' input', '20'); await p.evaluate(() => simpanOpnameUI()); await W(2500);
ok('v12.6: opname bertanggal kemarin: fisik 20 vs sistem 0 → +20, stok sekarang ' + sysNow + ' + 20', toasts.some(t => /Opname tersimpan|tersimpan/i.test(t) && /\+20/.test(t)) && (await p.evaluate(() => panggil('laporanStok', [S.ident]))).daftar.find(x => x.kode === 'RM-BP-KW').gbj === sysNow + 20, toasts.slice(-1));
ok('v12.6: riwayat opname menampilkan "posisi <tanggal>"', (new RegExp('posisi ' + kemarin)).test(await T('#opRiwayat')));
await p.evaluate(() => { tampil('report'); segRep('nilai'); }); await W(1200);
const nilai = await T('#repBody');
ok('nilai stok rata-rata (Rp) tampil untuk manager', /Rp\s?\d/.test(nilai), nilai.slice(0, 120));
await p.screenshot({ path: OUT + '/v11-mgr.png', fullPage: true });

/* ---- Admin: rekonsiliasi ---- */
ok('login Admin', /Admin/.test(await login('Admin', '1234')));
await p.evaluate(() => { tampil('admin'); segAdm('rekon'); }); await W(1500);
const rk = await T('#admBody');
ok('rekonsiliasi: keluar gudang 250, dihitung 262', /Rekonsiliasi produksi/.test(rk) && /250 kg/.test(rk) && /262 kg/.test(rk), rk.slice(0, 300));
await p.evaluate(() => { tampil('admin'); segAdm('user'); }); await W(1200);
const users = await T('#admBody');
ok('daftar pengguna: Yansen PO · Deny SO · Bastari PRODUKSI (chip akses)', /Yansen.*PO/.test(users) && /Deny.*SO/.test(users) && /Bastari.*PRODUKSI/.test(users), users.slice(0, 300));
await p.evaluate(() => bukaUser(S.users.findIndex(u => u.nama === 'Yansen'))); await W(300);
ok('form pengguna: checkbox akses, PO + SO + GUDANG + KEUANGAN tercentang (v12.0.1, v13.6)', (await p.$$eval('.userAksesCb:checked', c => c.map(x => x.value))).sort().join() === 'GUDANG,KEUANGAN,PO,SO');
await p.evaluate(() => tutupUser());

/* ---- v12.10 "fluid": ikon garis (tanpa emoji), laporan KPI + grafik SVG + tooltip, lembar dialog di dalam app, kesalahan isian di kolom ---- */
await login('Admin', '1234'); await W(800);
const emojiTerlihat = () => p.evaluate(() => { const re = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2460}-\u{24FF}]/u, out = [], w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while ((n = w.nextNode())) { const el = n.parentElement; if (!el || el.closest('#testBanner,#demoBanner,script,style') || !el.getClientRects().length) continue; if (re.test(n.textContent)) out.push(n.textContent.trim().slice(0, 40)); } return out; });
ok('v12.10: beranda tanpa emoji (ikon garis dari satu set)', (await emojiTerlihat()).length === 0 && (await p.$$eval('#v-home .action .ico svg use', e => e.length)) >= 6, await emojiTerlihat());
await p.click('#nav-report'); await W(300); await p.evaluate(() => segRep('produksi'));
await p.waitForFunction(() => !document.querySelector('#repBody .load')); await W(1400);
ok('v12.10: Laporan Produksi → 5 kartu KPI + grafik harian SVG', (await p.$$eval('#repBody .kpi', e => e.length)) === 5 && !!(await p.$('#repBody .grafik svg')), await p.$$eval('#repBody .kpi', e => e.length));
{ const g = await p.$('#repBody .grafik svg'); await g.scrollIntoViewIfNeeded(); await W(300); const bb = await g.boundingBox();
  await p.mouse.move(bb.x + bb.width * 0.97, bb.y + bb.height * 0.5); await W(300);
  ok('v12.10: arahkan ke grafik → tooltip (kg / tanggal) + garis bantu', await p.evaluate(() => { const t = document.querySelector('.tip.on'), x = document.querySelector('#repBody .grafik .xh'); return !!t && /kg|shift/.test(t.textContent) && x && getComputedStyle(x).opacity === '1'; }));
  await p.mouse.move(5, 5); await W(200); }
for (const [tab, n] of [['stok', 3], ['beli', 3], ['jual', 3]]) {   /* v13.3: stok = kartu angka per kategori (awal: Bahan baku) */
  await p.evaluate((t) => segRep(t), tab); await p.waitForFunction(() => !document.querySelector('#repBody .load')); await W(900);
  const k = await p.$$eval('#repBody .kpi', e => e.length);
  ok('v12.10: Laporan ' + tab + ' → kartu KPI' + (tab === 'stok' ? '' : ' + grafik 30 hari'), k >= n && (tab === 'stok' || !!(await p.$('#repBody .grafik svg'))), k);
}
await p.evaluate(() => { tampil('so'); segSo('aktif'); }); await W(1200);
if (await p.$('#soBody .btn.ghost')) {
  await p.evaluate(() => { window.__dlgManual = true; });
  await p.click('#soBody .btn.ghost >> nth=0'); await p.waitForSelector('#dlgWrap:not(.hide)'); await W(150);
  ok('v13.2: Batalkan SO → dulu "Yakin mau membatalkan SO …?" [Kembali] [Ya, batalkan]', /^Yakin mau membatalkan SO SO-/.test(await T('#dlgPesan')) && (await T('#dlgOk')) === 'Ya, batalkan' && (await T('#dlgBatal')) === 'Kembali' && (await hidden('#dlgInput')), await T('#dlgPesan'));
  await p.click('#dlgOk'); await p.waitForSelector('#dlgInput:not(.hide)'); await W(150);
  ok('v12.10: … lalu lembar alasan di dalam app (kata-kata sama, isian terfokus)', (await T('#dlgPesan')) === (await p.evaluate(() => t('alasanBatalSo'))) && (await p.evaluate(() => document.activeElement && document.activeElement.id === 'dlgInput')) && (await T('#dlgOk')) === 'Batalkan', await T('#dlgPesan'));
  await p.fill('#dlgInput', 'ab'); await p.click('#dlgOk'); await W(250);
  ok('v12.10: alasan < 3 huruf → ditanya lagi + "alasan wajib"', !(await hidden('#dlgWrap')) && (await p.$eval('#dlgPesan', e => e.textContent)) === (await p.evaluate(() => t('alasanBatalSo') + '\n' + t('alasanWajib'))));
  await p.click('#dlgBatal'); await W(300);
  ok('v12.10: Kembali → lembar tertutup, SO tidak dibatalkan', (await hidden('#dlgWrap')) && !toasts.slice(-1).some(t => /dibatalkan/i.test(t)));
  await p.evaluate(() => { window.__dlgManual = false; });
}
await p.evaluate(() => { segSo('baru'); }); await W(500);
await p.click('#btnSimpanSo'); await W(400);
ok('v12.10: simpan SO kosong → kolom customer ditandai + pesan di bawahnya (toast tetap)', await p.evaluate(() => document.getElementById('soCustomer').classList.contains('salah') && !!document.querySelector('#v-so .salah-msg')) && toasts.length > 0);
await p.fill('#soCustomer', 'x'); await W(150);
ok('v12.10: mulai mengetik → tanda salah hilang', await p.evaluate(() => !document.getElementById('soCustomer').classList.contains('salah')));
await p.click('#nav-home'); await W(500);

/* ---- peran STAF masih bisa dibuat Admin: tidak lihat Rp ---- */
ok('Admin membuat akun STAF baru', (await rpc('simpanPengguna', [{ nama: 'Gudang Uji', peran: 'STAF', pin: '9999', aktif: true }])).ok);
await login('Gudang Uji', '9999');
ok('STAF baru: tile gudang tampil, PO/SO/Admin tidak, tidak ada Rp', (await p.$$eval('.mod-gudang', els => els.every(e => !e.classList.contains('hide')))) && (await hidden('#tilePo')) && (await hidden('#nav-admin')) && !/Rp\s?\d/.test(await T('body')));
ok('STAF baru: nilai stok ditolak server', !(await rpc('laporanNilaiStok', [])).ok);
await p.reload(); await W(2500); await pasangBuka();
ok('setelah reload: sesi tetap & stok dari SQLite', await p.evaluate(() => S.ctx && S.ctx.stok['FG-PB-KW'] && S.ctx.stok['FG-PB-KW'].gbj === 135));

/* ---- v13.3 (Max 13 Nov): Laporan → Stok dipisah per kategori; satu SKU BS untuk semua kualitas ---- */
{
  ok('v13.3: login Admin', /Admin/.test(await login('Admin', '1234')));
  await p.evaluate(() => { tampil('report'); segRep('stok'); }); await p.waitForSelector('#stokSeg'); await W(400);
  const stokNama = () => p.$$eval('#repBody .stokrow .nm', e => e.map(x => x.textContent));
  ok('v13.3: Stok punya 4 bagian (Bahan baku, Roll, Barang jadi, BS); awal = Bahan baku', (await p.$$eval('#stokSeg button', b => b.map(x => x.textContent).join('|'))) === 'Bahan baku|Roll|Barang jadi|BS' && (await p.$eval('#stokSeg-BAHAN_BAKU', e => e.classList.contains('on'))) && (await T('#stokJudul')) === 'Stok bahan baku');
  const bahan = await stokNama();
  ok('v13.3: Bahan baku hanya bahan baku (biji, tanpa polybag/roll/BS)', bahan.some(n => /Biji Plastik/.test(n)) && !bahan.some(n => /Polybag|Roll|BS/.test(n)), bahan);
  await p.click('#stokSeg-BARANG_JADI'); await W(300);
  const jadi = await stokNama();
  ok('v13.3: Barang jadi = polybag saja', (await T('#stokJudul')) === 'Stok barang jadi' && jadi.length > 0 && jadi.every(n => /Polybag/.test(n)), jadi);
  await p.click('#stokSeg-ROLL'); await W(300);
  const roll = await stokNama();
  ok('v13.3: Roll = roll saja', (await T('#stokJudul')) === 'Stok roll' && roll.length > 0 && roll.every(n => /Roll/.test(n)), roll);
  await p.click('#stokSeg-SCRAP'); await W(300);
  const bs0 = await stokNama();
  ok('v13.3: BS = scrap saja; total stok BS di kartu angka', (await T('#stokJudul')) === 'Stok BS' && bs0.length > 0 && bs0.every(n => /BS/.test(n)) && !!(await p.$('#repBody .kpi')), bs0);
  await p.click('#repBody .stokrow'); await W(300);
  ok('v13.3: ketuk barang → rincian asal angka tetap ada', !(await hidden('#repBody .neraca')));
  /* satu SKU BS: buat SCR-BS, gabungkan BS per kualitas (gabungItem lewat /admin/jalankan, sama seperti di live), hapus SKU lama */
  ok('v13.3: Admin membuat SKU SCR-BS (scrap tanpa kualitas)', (await rpc('simpanSku', [{ kode: 'SCR-BS', nama: 'BS (KW + Super + Super Plus)', kategori: 'SCRAP' }])).ok);
  const jalankan = async (fn, args) => (await fetch('http://127.0.0.1:8787/admin/jalankan', { method: 'POST', headers: { 'X-Admin-Key': 'uji-lokal' }, body: JSON.stringify({ fn, args }) })).json();
  const gb = [];
  for (const k of ['SCR-BS-KW', 'SCR-BS-SUP', 'SCR-BS-SPL']) gb.push(await jalankan('gabungItem', [k, 'SCR-BS']));
  ok('v13.3: gabungItem ×3 ke SCR-BS lewat /admin/jalankan', gb.every(g => g.ok), gb.map(g => g.error || (g.data && g.data.total)));
  const hp = [];
  for (const k of ['SCR-BS-KW', 'SCR-BS-SUP', 'SCR-BS-SPL']) hp.push(await p.evaluate((k) => panggil('hapusSku', [k, S.ident, 'digabung ke SCR-BS']).then(r => ({ ok: true, r }), e => ({ ok: false, e: e.message })), k));   /* alasan sesudah ident */
  ok('v13.3: SKU BS lama dihapus permanen', hp.every(h => h.ok && h.r.dihapus), hp);
  const mg = await jalankan('migrasiSkema', []);
  ok('v13.3: migrasiSkema (seperti sesudah impor / deploy) tidak menghidupkan lagi SKU BS lama', mg.ok && !(await p.evaluate(() => panggil('daftarSku', [S.ident]))).some(s => /^SCR-BS-/.test(s.kode)));
  ok('v13.3: login Bastari', /Bastari/.test(await login('Bastari', '4433')));
  await p.evaluate(() => tampil('shift')); await W(700);
  await p.evaluate(() => segShift('new')); await W(700);
  ok('v13.3: form shift: SATU baris BS per mesin (bukan per kualitas), judul tanpa "per kualitas"', (await p.$$eval('#blowingBsLines .line', e => e.length)) === 1 && (await p.$$eval('#cuttingBsLines .line', e => e.length)) === 1 && /^BS blowing kg$/.test(await T('#secBsBlowingT')) && /BS \(KW \+ Super \+ Super Plus\)/.test(await T('#blowingBsLines')));
  const kemarin = await p.evaluate(() => { const d = new Date(); d.setDate(d.getDate() - 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); });
  await p.evaluate((tg) => { document.getElementById('shiftTanggal').value = tg; pilihShift('1'); toggleMesin('cutting', false); }, kemarin);
  await p.fill('#blowingOperator', 'Sri'); await p.keyboard.press('Enter'); await W(200);
  await p.evaluate(() => { S.baris.ambil[0].kode = 'RM-BP-KW'; S.baris.ambil[0].qty = '120'; gambarBaris('ambil'); ringkasShift(); });
  await (await p.$$('#blowingHasilLines input'))[0].fill('110'); await p.fill('#blowingBsLines input', '7'); await W(150);
  ok('v13.3: ringkasan blowing menghitung BS satu baris (7 kg)', /BS 7 kg/.test((await T('#blowingRingkas')).replace(/\s+/g, ' ')), await T('#blowingRingkas'));
  await p.click('#btnSimpanShift'); await W(2500);
  const lap = await p.evaluate((tg) => panggil('daftarLaporanShift', [S.ident, 14, tg]).then(r => r.find(x => x.shift === '1')), kemarin);
  ok('v13.3: tersimpan: satu baris BS SCR-BS 7 kg tanpa kualitas', !!lap && lap.blowing.bs.length === 1 && lap.blowing.bs[0].kode === 'SCR-BS' && lap.blowing.bs[0].kualitas === '' && lap.blowing.bs[0].qty === 7, lap && lap.blowing.bs);
  await p.evaluate((id) => bukaShift(id), lap.id); await W(1200);
  ok('v13.3: layar lihat menulis nama BS baru + 7 kg', /BS \(KW \+ Super \+ Super Plus\)\s*7 kg/.test(await T('#shiftDetail')));
  await p.click('#btnEditShift'); await W(600);
  ok('v13.3: Edit: satu baris BS berisi 7', (await p.$$eval('#blowingBsLines input', e => e.length)) === 1 && (await p.$eval('#blowingBsLines input', e => e.value)) === '7');
  await p.click('#btnTutupShift'); await W(400);
  await p.evaluate(() => { tampil('report'); segRep('stok'); }); await p.waitForSelector('#stokSeg'); await W(300);
  await p.click('#stokSeg-SCRAP'); await W(300);
  ok('v13.3: Stok BS tinggal satu SKU: BS (KW + Super + Super Plus)', JSON.stringify(await stokNama()) === JSON.stringify(['BS (KW + Super + Super Plus)']), await stokNama());
  await p.screenshot({ path: OUT + '/v133-stok-bs.png' });
}

/* ---- v13.4 (Max 26–27 Nov): biaya jasa chassen diisi PER KG; kartu susut = yang tidak bisa dipakai lagi; stok minus di nilai stok ---- */
{
  const FOTO_SJ = { name: 'sj-terima.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(PNG.split(',')[1], 'base64') };
  const ambilDaur = (id) => p.evaluate((id) => panggil('ambilDaurUlang', [id, S.ident]), id);
  const fmt = (v) => p.evaluate((v) => n2(v), v);
  ok('v13.4: login Manager', /Manager/.test(await login('Manager', '1357')));
  await p.evaluate(() => { if (window.__toastKait) return; const o = window.toast; window.toast = (m, j) => { window.__toast(m); o(m, j); }; window.__toastKait = 1; });   /* halaman sempat di-reload: pasang lagi pencatat toast */
  await p.evaluate(() => tampil('daur')); await W(900);
  await p.evaluate(() => segDaur('list')); await W(1500);
  const jalan = (await p.evaluate(() => panggil('daftarDaurUlang', [S.ident]))).filter(d => d.status === 'BERJALAN').sort((a, b) => b.scrapKg - a.scrapKg);
  ok('v13.4: dua batch masih di chassen (20 kg dan 8 kg)', jalan.length === 2 && jalan[0].scrapKg === 20 && jalan[1].scrapKg === 8, jalan.map(d => d.scrapKg));
  const [A, B] = jalan.map(d => d.id);
  await p.click('#daurList .job[onclick*="' + A + '"]');
  await p.waitForFunction(() => !document.getElementById('daurFinish').classList.contains('hide')); await W(300);
  ok('v13.4: form terima: kolom biaya jasa PER KG (label + placeholder Rp / kg), total belum tampil', !(await hidden('#daurJasaWrap')) && /per kg biji yang kembali/.test(await T('#daurJasaWrap label')) && (await p.$eval('#daurJasa', e => e.placeholder)) === 'Rp / kg' && (await T('#daurJasaTotal')) === '', await T('#daurJasaWrap'));
  await p.fill('#daurJasa', '3500'); await W(150);
  ok('v13.4: harga per kg diisi, kg belum → total belum tampil', (await T('#daurJasaTotal')) === '');
  await p.fill('#daurHasilLines input[type=number]', '18'); await W(250);
  ok('v13.4: kg diisi → total dihitung otomatis: 18 kg × Rp 3.500 = Rp 63.000', /18 kg × Rp 3\.500 = Rp 63\.000/.test(await T('#daurJasaTotal')), await T('#daurJasaTotal'));
  await p.screenshot({ path: OUT + '/v134-terima-chassen.png', fullPage: true });
  await p.setInputFiles('#daurFinFile', FOTO_SJ); await W(1500);
  await p.click('#btnTerimaDaur'); await p.waitForFunction(() => !document.getElementById('daurHasil').classList.contains('hide'), null, { timeout: 15000 }); await W(400);
  const sA = await ambilDaur(A);
  ok('v13.4: tersimpan sebagai TOTAL 63.000 (18 × 3.500); HPP biji = (nilai scrap + jasa) ÷ 18; layar hasil menulis biaya jasa Rp 63.000', sA.status === 'SELESAI' && sA.hasilKg === 18 && sA.hpp.jasa === 63000 && sA.hpp.perKg === Math.round((sA.hpp.nilaiScrap + 63000) / 18) && /Rp 63\.000/.test(await T('#daurHasil')), sA.hpp);
  await p.click('#daurHasil button'); await W(1500);
  /* salah ketik TOTAL di kolom per kg → ditanya dulu */
  await p.click('#daurList .job[onclick*="' + B + '"]');
  await p.waitForFunction(() => !document.getElementById('daurFinish').classList.contains('hide')); await W(300);
  ok('v13.4: form kedua mulai kosong (harga & total batch sebelumnya tidak terbawa)', (await p.$eval('#daurJasa', e => e.value)) === '' && (await T('#daurJasaTotal')) === '');
  await p.fill('#daurHasilLines input[type=number]', '7'); await p.fill('#daurJasa', '24500'); await W(200);
  await p.setInputFiles('#daurFinFile', FOTO_SJ); await W(1500);
  await p.evaluate(() => { window.__dlgManual = true; });
  await p.click('#btnTerimaDaur'); await W(500);
  ok('v13.4: harga per kg di atas Rp 20.000 → ditanya dulu, menyebut harga per kg dan totalnya', !(await hidden('#dlgWrap')) && /Rp 24\.500 per kg/.test(await T('#dlgPesan')) && /Rp 171\.500/.test(await T('#dlgPesan')) && /PER KG, bukan total/.test(await T('#dlgPesan')), await T('#dlgPesan'));
  await p.click('#dlgBatal'); await W(900);
  ok('v13.4: Batal → tidak ada yang tersimpan, form tetap terbuka', (await ambilDaur(B)).status === 'BERJALAN' && !(await hidden('#daurFinish')) && (await hidden('#dlgWrap')));
  await p.fill('#daurJasa', '3500'); await W(200);
  ok('v13.4: diperbaiki jadi 3.500 → total 7 kg × Rp 3.500 = Rp 24.500', /7 kg × Rp 3\.500 = Rp 24\.500/.test(await T('#daurJasaTotal')), await T('#daurJasaTotal'));
  /* v13.6: setiap simpan bertanya dulu "lanjut atau tidak" — di sini dijawab dengan klik sungguhan (mode dialog manual masih menyala) */
  await p.click('#btnTerimaDaur'); await p.waitForSelector('#dlgWrap:not(.hide)'); await W(150);
  ok('v13.6: simpan → ditanya dulu "Simpan? Stok langsung berubah." [Tidak] [Ya, lanjut]', (await T('#dlgPesan')) === (await p.evaluate(() => t('ykStok'))) && (await T('#dlgOk')) === 'Ya, lanjut' && (await T('#dlgBatal')) === 'Tidak' && (await hidden('#dlgInput')), [await T('#dlgPesan'), await T('#dlgOk'), await T('#dlgBatal')]);
  await p.click('#dlgBatal'); await W(900);
  ok('v13.6: "Tidak" → tidak ada yang tersimpan, form tetap terbuka, tombol aktif lagi, tanpa pesan galat', (await ambilDaur(B)).status === 'BERJALAN' && !(await hidden('#daurFinish')) && (await p.$eval('#btnTerimaDaur', b => !b.disabled)) && (await hidden('#dlgWrap')));
  await p.click('#btnTerimaDaur'); await p.waitForSelector('#dlgWrap:not(.hide)'); await W(150); await p.click('#dlgOk');
  await p.waitForFunction(() => !document.getElementById('daurHasil').classList.contains('hide'), null, { timeout: 15000 }); await W(400);
  const sB = await ambilDaur(B);
  ok('v13.4: harga wajar → tersimpan tanpa pertanyaan: total 24.500', sB.status === 'SELESAI' && sB.hpp.jasa === 24500 && (await hidden('#dlgWrap')), sB.hpp);
  await p.evaluate(() => { window.__dlgManual = false; });
  await p.click('#daurHasil button'); await W(800);
  /* ubah biaya jasa belakangan (tab Selesai) — juga per kg */
  await p.evaluate(() => segDaur('done')); await p.waitForSelector('[id="dur-' + A + '"]'); await W(400);
  ok('v13.4: kartu Selesai menulis biaya jasa total + per kg', /Rp 63\.000\s*Rp 3\.500\/kg/.test(await T('[id="dur-' + A + '"]')), (await T('[id="dur-' + A + '"]')).slice(0, 260));
  await p.click('[id="dur-' + A + '"] button[onclick^="bukaJasaUI"]'); await W(400);
  ok('v13.4: Isi biaya jasa: kolom per kg terisi 3500 dan totalnya tampil', (await p.$eval('[id="jasaIn-' + A + '"]', e => e.value)) === '3500' && /per kg biji yang kembali/.test(await T('[id="jasa-' + A + '"] label')) && /18 kg × Rp 3\.500 = Rp 63\.000/.test(await T('[id="jasaTot-' + A + '"]')), await T('[id="jasa-' + A + '"]'));
  await p.fill('[id="jasaIn-' + A + '"]', '4000'); await W(200);
  ok('v13.4: ganti jadi 4000 → total 18 kg × Rp 4.000 = Rp 72.000', /18 kg × Rp 4\.000 = Rp 72\.000/.test(await T('[id="jasaTot-' + A + '"]')), await T('[id="jasaTot-' + A + '"]'));
  const nT = toasts.length;
  await p.click('[id="jasa-' + A + '"] button'); await W(2200);
  const sA2 = await ambilDaur(A);
  ok('v13.4: tersimpan total 72.000, HPP dihitung ulang, toast', sA2.hpp.jasa === 72000 && sA2.hpp.perKg === Math.round((sA2.hpp.nilaiScrap + 72000) / 18) && toasts.slice(nT).some(t => /Biaya jasa tersimpan/.test(t)), [sA2.hpp, toasts.slice(nT)]);

  /* kartu susut di Laporan → Laba bulanan (bulan berjalan) */
  await p.evaluate(() => { tampil('report'); segRep('bulanan'); }); await p.waitForSelector('#kartuSusut'); await W(500);
  const blnIni = await p.evaluate(() => bulanStr(new Date()));
  if ((await p.evaluate(() => S.bulananBulan)) !== blnIni) { await p.click('#repBody .calnav[aria-label="next"]'); await p.waitForFunction((b) => S.bulananBulan === b && !!document.getElementById('kartuSusut'), blnIni); await W(600); }
  const lb = (await rpc('laporanBulanan', [blnIni])).r, su = lb.susut, ks = await T('#kartuSusut');
  ok('v13.4: Laba bulanan dibuka di bulan berjalan; server: susut daur ulang (20 − 18) + (8 − 7) = 3 kg dari 28 kg, 2 batch', (await p.evaluate(() => S.bulananBulan)) === blnIni && su.daurKg === 3 && su.daurScrapKg === 28 && su.daurHasilKg === 25 && su.daurBatch === 2 && su.daurPersen === 10.71, su);
  ok('v13.4: kartu susut: judul baru + bagian BS (bukan susut) + bagian Tidak bisa dipakai lagi', /^Susut bulan ini/.test(ks) && /BS dari laporan shift \(didaur ulang, bukan susut\)/.test(ks) && /Total BS/.test(ks) && /Rata-rata BS per shift/.test(ks) && /Tidak bisa dipakai lagi/.test(ks) && /= Hilang di produksi/.test(ks) && /\+ Susut daur ulang di chassen/.test(ks) && /BS dikirim 28 kg − biji kembali 25 kg/.test(await T('#susutDaurRinci')) && /^Bahan masuk blowing/.test((await p.$$eval('#kartuSusut .kv span:first-child', e => e.map(x => x.textContent)))[4]) && /= Total susut/.test(ks), ks.slice(0, 500));
  ok('v13.4: angka kartu = server (total, persen, BS, hilang di produksi, daur ulang)',
    (await T('#kartuSusut .big')).replace(/\s/g, '') === (await fmt(su.totalKg)).replace(/\s/g, '') + 'kg' && (await T('#susutPersen')) === (await fmt(su.persen)) + '%' &&
    (await T('#susutBs')).indexOf((await fmt(su.bsKg)) + ' kg · ' + (await fmt(su.bsPersen)) + '%') === 0 &&
    (await T('#susutHilang')) === (await fmt(su.produksiKg)) + ' kg · ' + (await fmt(su.produksiPersen)) + '%' &&
    (await T('#susutDaur')) === '3 kg · 10,71%' && su.totalKg === Math.round((su.produksiKg + su.daurKg) * 100) / 100,
    [await T('#kartuSusut .big'), await T('#susutPersen'), await T('#susutBs'), await T('#susutHilang'), await T('#susutDaur'), su]);
  ok('v13.4: selisih stock opname TIDAK masuk susut: baris info terpisah hanya kalau bulan ini ada opname', su.sesiOpname > 0 ? /tidak dihitung sebagai susut/.test(await T('#susutOpname')) : (await p.$('#susutOpname')) === null, su.sesiOpname);
  ok('v13.4: kartu susut tidak melebar dari layar HP (420 px)', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1 && document.getElementById('kartuSusut').getBoundingClientRect().right <= window.innerWidth + 1));
  await (await p.$('#kartuSusut')).screenshot({ path: OUT + '/v134-kartu-susut.png' });
  await p.screenshot({ path: OUT + '/v134-laba-bulanan.png', fullPage: true });

  /* stok minus tampil apa adanya di Nilai stok (tidak lagi di-nol-kan) */
  const tgl3 = await p.evaluate(() => { const d = new Date(); d.setDate(d.getDate() - 3); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); });
  const stokPg = await p.evaluate(() => (S.ctx.stok['RM-PG-KW'] || { gbj: 0 }).gbj);
  const shM = await rpc('simpanLaporanShift', [{ tanggal: tgl3, shift: '2', blowing: { operator: ['Sri'], ambil: [{ kode: 'RM-PG-KW', qty: stokPg + 5 }], hasil: [{ kualitas: 'KW', qty: stokPg + 4 }], bs: [] } }]);
  ok('v13.4: laporan shift memakai pigmen 5 kg lebih banyak dari stok (server menerima, stok jadi −5)', shM.ok, shM.e);
  await p.evaluate(() => segRep('nilai')); await p.waitForSelector('#repBody .batang'); await W(600);
  const nv = (await rpc('laporanNilaiStok', [])).r, neg = nv.daftar.filter(d => d.qty < 0);
  const barisMinus = await p.$$eval('#repBody .bt', rows => rows.filter(r => r.querySelector('.pill.bad')).map(r => ({ nama: r.querySelector('.bt1 b').textContent, gaya: r.querySelector('.v').getAttribute('style') || '', nilai: r.querySelector('.v').textContent, meta: r.querySelector('.m').textContent })));
  ok('v13.4: nilai stok: Pigmen KW −5 kg tampil dengan tanda "stok minus", nilai minus berwarna merah', neg.length >= 1 && neg.some(d => d.kode === 'RM-PG-KW' && d.qty === -5 && d.nilai < 0) && barisMinus.length === neg.length && barisMinus.every(r => /stok minus/.test(r.nama) && /danger/.test(r.gaya)) && barisMinus.some(r => /Pigmen KW/.test(r.nama) && /-5 kg/.test(r.meta) && /^Rp -/.test(r.nilai)), [neg, barisMinus]);
  ok('v13.4: total nilai stok di layar = server (stok minus mengurangi total)', (await p.$eval('#repBody .kpi [data-naik]', e => e.getAttribute('data-naik'))) === String(nv.total.nilai) && Math.abs(nv.total.nilai - nv.daftar.reduce((a, d) => a + d.nilai, 0)) <= nv.daftar.length, [await p.$eval('#repBody .kpi [data-naik]', e => e.getAttribute('data-naik')), nv.total]);
  await p.screenshot({ path: OUT + '/v134-nilai-stok.png', fullPage: true });
  ok('v13.4: batalkan lagi laporan shift uji (stok pigmen kembali)', (await rpc('batalkanLaporanShift', [shM.r.id, 'uji e2e stok minus'])).ok && (await p.evaluate(() => panggil('laporanStok', [S.ident]).then(r => (r.daftar.find(x => x.kode === 'RM-PG-KW') || { gbj: 0 }).gbj))) === stokPg);
}

/* ---- v13.5 (Max 8 Des): PO / SO yang sudah selesai bisa diubah dan dihapus; barang baris yang belum jalan bisa diganti ---- */
{
  const SUPX = 'Supplier Biji Plastik (ganti nama)', CUSX = 'Customer Polybag 1 (ganti nama)';
  const nFn = (fn) => api.filter(a => a.fn === fn).length;
  const stokNow = (k) => p.evaluate((k) => panggil('laporanStok', [S.ident]).then(r => { const x = r.daftar.find(i => i.kode === k); return x ? x.gbj : 0; }), k);
  const dlgYa = async () => { await p.waitForSelector('#dlgWrap:not(.hide)'); await W(120); const t1 = await T('#dlgPesan'); await p.click('#dlgOk'); return t1; };
  const dlgAlasan = async (teks) => { await p.waitForSelector('#dlgInput:not(.hide)'); await p.fill('#dlgInput', teks); await p.click('#dlgOk'); };
  ok('v13.5: login Yansen (PO + SO + Gudang)', /Yansen/.test(await login('Yansen', '2211')));
  const po = (await rpc('simpanPo', [{ supplier: SUPX, tanggal: hariIni, topHari: 0, baris: [{ kode: 'RM-BP-KW', qty: 200, harga: 12000 }] }])).r;
  const rcv = await p.evaluate(([sup, idPo]) => panggil('simpanPenerimaan', [{ jenis: 'MASUK', supplier: sup, noSuratJalan: 'SJ/E2E/135', baris: [{ kode: 'RM-BP-KW', qty: 200, idPo: idPo }], ident: S.ident }]), [SUPX, po.ids[0]]);
  ok('v13.5: PO 200 kg diterima penuh (SELESAI)', !!rcv && rcv.ok && (await p.evaluate((id) => panggil('daftarPo', [S.ident, 'SEMUA', 30]).then(r => r.find(x => x.id === id).status), po.ids[0])) === 'SELESAI');
  await p.evaluate(() => tampil('po')); await W(700); await p.evaluate(() => segPo('selesai')); await p.waitForSelector('[id="po-' + po.noPo + '"]'); await W(400);
  const kartuPoSel = '[id="po-' + po.noPo + '"]';
  ok('v13.5: kartu PO selesai sekarang punya Ubah + Batalkan per baris dan tombol Hapus PO', !!(await p.$(kartuPoSel + ' button[onclick^="poEditBaris"]')) && !!(await p.$(kartuPoSel + ' button[onclick^="batalPoUI"]')) && /Hapus PO/.test(await T(kartuPoSel + ' button[onclick^="hapusPoUI"]')));
  await p.click(kartuPoSel + ' button[onclick^="poEditBaris"]'); await W(300);
  ok('v13.5: form ubah baris yang sudah diterima: tanpa pilihan barang, ada catatan harga ikut penerimaan', !(await p.$('[id="pe-kode-' + po.ids[0] + '"]')) && /penerimaan PO ini yang sudah masuk/.test(await T('[id="por-' + po.ids[0] + '"]')));
  await p.fill('[id="pe-harga-' + po.ids[0] + '"]', '12500'); const nT0 = toasts.length;
  await p.click('[id="pe-btn-' + po.ids[0] + '"]'); await W(1800);
  ok('v13.5: harga PO selesai diubah 12.500 → tersimpan, toast', toasts.slice(nT0).some(t => /tersimpan/i.test(t)) && (await p.evaluate((id) => panggil('daftarPo', [S.ident, 'SEMUA', 30]).then(r => r.find(x => x.id === id).harga), po.ids[0])) === 12500, toasts.slice(nT0));
  await p.screenshot({ path: OUT + '/v135-po-selesai.png', fullPage: true });
  /* Hapus PO selesai: popup menyebut penerimaan ikut batal → alasan → PO DIBATALKAN, stok turun 200 */
  const kw0 = await stokNow('RM-BP-KW');
  await p.evaluate(() => { window.__dlgManual = true; });
  await p.click(kartuPoSel + ' button[onclick^="hapusPoUI"]');
  const pesanPo = await dlgYa();
  ok('v13.5: Hapus PO → "Yakin mau hapus PO …?" + penerimaan 200 kg ikut dibatalkan', /^Yakin mau hapus PO /.test(pesanPo) && /Sudah diterima 200 kg/.test(pesanPo) && /Penerimaannya ikut dibatalkan/.test(pesanPo), pesanPo);
  const nH0 = toasts.length; await dlgAlasan('PO dobel (e2e)'); await W(2200);
  await p.evaluate(() => { window.__dlgManual = false; });
  ok('v13.5: PO dihapus: toast, baris DIBATALKAN, stok KW −200', toasts.slice(nH0).some(t => /PO dihapus/.test(t) && /200 kg ikut dibatalkan/.test(t)) && (await p.evaluate((id) => panggil('daftarPo', [S.ident, 'SEMUA', 30]).then(r => r.find(x => x.id === id).status), po.ids[0])) === 'DIBATALKAN' && Math.abs((await stokNow('RM-BP-KW')) - (kw0 - 200)) < 0.01, [toasts.slice(nH0), kw0]);
  /* SO: baris belum dikirim → ganti barang; SO dengan kiriman → Hapus SO */
  const so = (await rpc('simpanSo', [{ customer: CUSX, tanggalKirim: hariIni, topHari: 0, baris: [{ kode: 'FG-PB-KW', qty: 40, harga: 20000 }, { kode: 'FG-PB-SUP', qty: 25, harga: 22000 }] }])).r;
  const kr = (await rpc('kirimLangsung', [{ jenis: 'CUSTOMER', tujuan: CUSX, tanggalKirim: hariIni, baris: [{ kode: 'FG-PB-KW', qty: 40, idSo: so.ids[0] }] }])).r;
  ok('v13.5: SO 2 baris, baris 1 dikirim penuh lewat Kirim langsung', !!kr && kr.ok && !!so);
  await p.evaluate(() => tampil('so')); await W(700); await p.evaluate(() => segSo('aktif')); await p.waitForSelector('[id="so-' + so.noSo + '"]'); await W(400);
  const kartuSoSel = '[id="so-' + so.noSo + '"]';
  ok('v13.6: tab Belum dikirim: kartu SO utuh (baris yang sudah dan yang belum dikirim) + Hapus SO; pill "Dikirim sebagian"', /Hapus SO/.test(await T(kartuSoSel + ' button[onclick^="hapusSoUI"]')) && !!(await p.$('[id="sor-' + so.ids[0] + '"]')) && !!(await p.$('[id="sor-' + so.ids[1] + '"]')) && /Dikirim sebagian/.test(await T(kartuSoSel + ' .rk-atas')));
  ok('v13.5: baris SO yang sudah SELESAI punya Ubah + Batalkan', !!(await p.$('[id="sor-' + so.ids[0] + '"] button[onclick^="soEditBaris"]')) && !!(await p.$('[id="sor-' + so.ids[0] + '"] button[onclick^="batalSoUI"]')));
  await p.evaluate(() => segSo('selesai')); await W(1200);
  ok('v13.6: SO yang baru dikirim sebagian tidak ada di tab Sudah dikirim', !(await p.$(kartuSoSel)));
  await p.evaluate(() => segSo('aktif')); await p.waitForSelector(kartuSoSel); await W(300);
  await p.click('[id="sor-' + so.ids[1] + '"] button[onclick^="soEditBaris"]'); await W(300);
  ok('v13.5: form ubah baris belum dikirim punya pilihan barang (Polybag Super terpilih)', (await p.$eval('[id="se-kode-' + so.ids[1] + '"]', e => e.options[e.selectedIndex].textContent)) === 'Polybag Super');
  await p.selectOption('[id="se-kode-' + so.ids[1] + '"]', 'FG-PB-SPL'); await p.click('[id="se-btn-' + so.ids[1] + '"]'); await W(1800);
  const sesudahGanti = await p.evaluate((id) => panggil('daftarSo', [S.ident, 'SEMUA', 30]).then(r => r.find(x => x.id === id)), so.ids[1]);
  ok('v13.5: barang diganti Polybag Super → Polybag Super Plus, tercatat di riwayat ubah', sesudahGanti.kode === 'FG-PB-SPL' && /barang: Polybag Super → Polybag Super Plus/.test(sesudahGanti.logEdit), [sesudahGanti.kode, sesudahGanti.logEdit]);
  await p.waitForSelector(kartuSoSel + ' button[onclick^="hapusSoUI"]'); await W(300);
  const fg0 = await stokNow('FG-PB-KW');
  await p.evaluate(() => { window.__dlgManual = true; });
  await p.click(kartuSoSel + ' button[onclick^="hapusSoUI"]');
  const pesanSo = await dlgYa();
  ok('v13.5: Hapus SO → popup menyebut 2 baris dan pengiriman 40 kg ikut dibatalkan', /^Yakin mau hapus SO /.test(pesanSo) && /Semua 2 baris SO ini dibatalkan/.test(pesanSo) && /Sudah dikirim 40 kg/.test(pesanSo), pesanSo);
  await p.screenshot({ path: OUT + '/v135-hapus-so.png' });
  const nS0 = toasts.length; await dlgAlasan('SO dobel (e2e)'); await W(2200);
  await p.evaluate(() => { window.__dlgManual = false; });
  const soSesudah = await p.evaluate((no) => panggil('daftarSo', [S.ident, 'SEMUA', 30]).then(r => r.filter(x => x.noSo === no).map(x => x.status)), so.noSo);
  const doSesudah = await p.evaluate((id) => panggil('ambilKiriman', [id, S.ident]).then(k => k.status).catch(e => e.message), kr.id);
  ok('v13.5: SO dihapus: semua baris DIBATALKAN, DO-nya ikut DIBATALKAN, stok polybag KW kembali 40', toasts.slice(nS0).some(t => /SO dihapus/.test(t)) && soSesudah.every(s => s === 'DIBATALKAN') && doSesudah === 'DIBATALKAN' && Math.abs((await stokNow('FG-PB-KW')) - (fg0 + 40)) < 0.01, [toasts.slice(nS0), soSesudah, doSesudah, fg0]);
  ok('v13.5: layar PO & SO tidak melebar di HP', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
  /* Deny (SO saja): hapus SO yang sudah dikirim ditolak server */
  ok('v13.5: login Deny (SO saja)', /Deny/.test(await login('Deny', '3322')));
  const so2 = (await rpc('simpanSo', [{ customer: CUSX, tanggalKirim: hariIni, topHari: 0, baris: [{ kode: 'FG-PB-KW', qty: 10, harga: 20000 }] }])).r;
  await login('Yansen', '2211');
  await rpc('kirimLangsung', [{ jenis: 'CUSTOMER', tujuan: CUSX, tanggalKirim: hariIni, baris: [{ kode: 'FG-PB-KW', qty: 10, idSo: so2.ids[0] }] }]);
  await login('Deny', '3322');
  const hd = await p.evaluate((no) => panggil('hapusSo', [no, 'coba Deny', S.ident, { ikutPengiriman: true }]).then(r => ({ ok: true, r }), e => ({ ok: false, e: e.message })), so2.noSo);   /* ident bukan argumen terakhir */
  ok('v13.5: Deny tidak bisa menghapus SO yang sudah dikirim (perlu akses Gudang)', !hd.ok && /akses Gudang/.test(hd.e), hd);
  await login('Yansen', '2211');
  ok('v13.5: Yansen menghapus SO itu (bersih-bersih uji)', await p.evaluate((no) => panggil('hapusSo', [no, 'bersih uji e2e', S.ident, { ikutPengiriman: true }]).then(r => r.ok, () => false), so2.noSo));
}

/* ================= v13.6: kartu ringkas, langkah berikutnya di kartu, pembayaran SO / PO, saringan, keuangan ================= */
{
  const SUP6 = 'Supplier Biji Plastik (ganti nama)', CUS6 = 'Customer Polybag 1 (ganti nama)';
  const kemarin = await p.evaluate(() => { const d = new Date(hariIniStr() + 'T00:00:00'); d.setDate(d.getDate() - 1); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); });
  const BUKTI = { name: 'bukti-transfer.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(PNG.split(',')[1], 'base64') };
  const lebarPas = () => p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
  ok('v13.6: login Yansen (PO + SO + GUDANG + KEUANGAN)', /Yansen/.test(await login('Yansen', '2211')));
  ok('v13.6: konteks Yansen: bisaKeuangan, lihat bayar SO & PO; tile Keuangan tampil di beranda', await p.evaluate(() => S.ctx.bisaKeuangan === true && S.ctx.lihatBayarSo === true && S.ctx.lihatBayarPo === true) && !(await hidden('#tileKas')));
  const po6 = (await rpc('simpanPo', [{ supplier: SUP6, tanggal: hariIni, topHari: 30, perkiraanDatang: kemarin, baris: [{ kode: 'RM-BP-KW', qty: 300, harga: 12000 }] }])).r;
  const so6 = (await rpc('simpanSo', [{ customer: CUS6, tanggalKirim: kemarin, topHari: 14, baris: [{ kode: 'FG-PB-KW', qty: 50, harga: 20000 }] }])).r;
  ok('v13.6: PO 300 kg (jadwal datang kemarin) dan SO 50 kg (jadwal kirim kemarin) dibuat', !!po6 && !!po6.noPo && !!so6 && !!so6.noSo, [po6, so6]);
  await p.evaluate(() => { window.__bukaSemua = false; S.soBuka = null; S.poBuka = null; });
  const kPo = '[id="po-' + po6.noPo + '"]', kSo = '[id="so-' + so6.noSo + '"]';

  /* ---- PO: kartu ringkas → Detail → Terima barang → bayar → perjalanan ---- */
  await p.click('#tilePo'); await W(500); await p.click('#segPoAktif'); await p.waitForSelector(kPo); await W(400);
  ok('v13.6: tab PO memakai kata yang jelas: Belum diterima · Sudah diterima · Semua', (await T('#segPoAktif')) === 'Belum diterima' && (await T('#segPoSelesai')) === 'Sudah diterima' && (await T('#segPoSemua')) === 'Semua');
  const ringkasPo = await T(kPo);
  ok('v13.6: kartu PO ringkas: nomor, supplier, jadwal datang, TOP 30 hari, 300 kg, nilai, "Belum diterima", "Belum dibayar", "Lewat jadwal datang"; rincian tertutup',
    ringkasPo.includes(po6.noPo) && ringkasPo.includes(SUP6) && /Datang/.test(ringkasPo) && /TOP 30 hari/.test(ringkasPo) && /300 kg/.test(ringkasPo) && /Rp 3\.600\.000/.test(ringkasPo) && /Belum diterima/.test(ringkasPo) && /Belum dibayar/.test(ringkasPo) && /Lewat jadwal datang/.test(ringkasPo) &&
    !(await p.$(kPo + ' .rinci')) && !(await p.$('[id="por-' + po6.ids[0] + '"]')) && !(await p.$(kPo + ' button[onclick^="hapusPoUI"]')), ringkasPo.slice(0, 300));
  ok('v13.6: langkah berikutnya ada di kartu PO: "Terima barang · 300 kg" dan "Catat pembayaran ke supplier"', /Terima barang · 300 kg/.test(await T(kPo + ' .langkah')) && /Catat pembayaran ke supplier/.test(await T(kPo + ' .langkah')), await T(kPo + ' .langkah'));
  await p.screenshot({ path: OUT + '/v136-po-ringkas.png', fullPage: false });
  await p.click(kPo + ' .rk-detail'); await W(350);
  ok('v13.6: tombol Detail → rincian terbuka (baris PO, Ubah / Batalkan, Hapus PO); tombol jadi "Tutup detail"', !!(await p.$('[id="por-' + po6.ids[0] + '"]')) && !!(await p.$(kPo + ' button[onclick^="hapusPoUI"]')) && !!(await p.$(kPo + ' button[onclick^="poEditBaris"]')) && /Tutup detail/.test(await T(kPo + ' .rk-detail')) && (await p.$eval(kPo + ' .rk-detail', b => b.getAttribute('aria-expanded'))) === 'true');
  await p.click(kPo + ' .rk-detail'); await W(350);
  ok('v13.6: Tutup detail → kembali ringkas', !(await p.$(kPo + ' .rinci')) && /Detail/.test(await T(kPo + ' .rk-detail')));
  await p.click(kPo + ' .langkah button[onclick^="bukaTerimaPo"]'); await p.waitForFunction((id) => S.view === 'beli' && S.baris.rcv.some(b => b.idPo === id), po6.ids[0], { timeout: 8000 }); await W(300);
  ok('v13.6: Terima barang dari kartu PO → form penerimaan terbuka, supplier dan baris PO sudah terisi', (await p.evaluate(() => S.modeExt)) === 'BELI_MASUK' && (await p.evaluate(() => comboNama('rcvPartner'))) === SUP6 && (await p.evaluate((no) => S.baris.rcv.length === 1 && S.baris.rcv[0].noPo === no && S.baris.rcv[0].kode === 'RM-BP-KW', po6.noPo)));
  await p.screenshot({ path: OUT + '/v136-terima-dari-po.png', fullPage: false });
  await p.fill('#rcvLines input[type=number]', '120'); await p.fill('#rcvNoSJ', 'SJ/E2E/136'); await p.setInputFiles('#rcvFile', BUKTI); await W(1200);
  const nT1 = toasts.length;
  await p.click('#btnSimpanRcv'); await p.waitForFunction(() => S.view === 'po', null, { timeout: 15000 }); await p.waitForSelector(kPo); await W(500);
  ok('v13.6: simpan penerimaan 120 kg → kembali ke daftar PO; kartu jadi "Diterima sebagian", sisa "Terima barang · 180 kg"', toasts.slice(nT1).some(t => /Tersimpan/i.test(t)) && /Diterima sebagian/.test(await T(kPo + ' .rk-atas')) && /Terima barang · 180 kg/.test(await T(kPo + ' .langkah')) && /Diterima 120 kg/i.test(await T(kPo + ' .rk-sub')), [toasts.slice(nT1), await T(kPo)]);
  await p.click(kPo + ' .langkah button[onclick^="bukaBayar"]'); await p.waitForSelector('#bayarWrap:not(.hide)'); await W(300);
  ok('v13.6: lembar "Catat pembayaran ke supplier": nilai, sudah dibayar, sisa; tombol cepat Lunas / Setengah; bukti opsional', (await T('#bayarJudul')) === 'Catat pembayaran ke supplier' && /Rp 3\.600\.000/.test(await T('#bayarBody .jl-ring')) && /Lunas · Rp 3\.600\.000/.test(await T('#bayarBody .by-cepat')) && /Setengah · Rp 1\.800\.000/.test(await T('#bayarBody .by-cepat')) && /opsional/.test(await T('#bayarBody')));
  await p.click('#btnSimpanBayar'); await W(300);
  ok('v13.6: jumlah kosong → ditolak di form, tidak ada yang dikirim', !(await hidden('#bayarWrap')) && (await p.evaluate((no) => panggil('perjalananDok', ['PO', no, S.ident]).then(d => d.pembayaran.length), po6.noPo)) === 0);
  await p.fill('#byJumlah', '1000000'); await W(150);
  ok('v13.6: jumlah yang diketik dibaca ulang sebagai rupiah (Rp 1.000.000)', /Rp 1\.000\.000/.test(await T('#byTerbaca')));
  await p.click('#byBuktiWrap button.photo'); await p.waitForSelector('#fotoSumber'); await W(200);
  ok('v13.6: tombol bukti → pilihan Kamera / Galeri (sama seperti foto lain di app)', /Kamera/.test(await T('#fotoSumber')) && /Galeri/.test(await T('#fotoSumber')));
  { const [fc] = await Promise.all([p.waitForEvent('filechooser'), p.click('#fotoSumber button[data-s="galeri"]')]); await fc.setFiles(BUKTI); await W(1200); }
  ok('v13.6: foto bukti transfer terpasang di form (boleh diganti / dihapus)', !!(await p.$('#byBuktiWrap .photo.filled img')) && /Hapus foto/.test(await T('#byBuktiWrap')));
  await p.evaluate(() => { window.__dlgManual = true; });
  await p.click('#btnSimpanBayar'); await p.waitForSelector('#dlgWrap:not(.hide)'); await W(150);
  ok('v13.6: simpan pembayaran → ditanya dulu "Simpan pembayaran ini?" [Tidak] [Ya, lanjut]', (await T('#dlgPesan')) === 'Simpan pembayaran ini?' && (await T('#dlgOk')) === 'Ya, lanjut' && (await T('#dlgBatal')) === 'Tidak');
  const nT2 = toasts.length; await p.click('#dlgOk'); await p.waitForSelector('#bayarWrap.hide', { state: 'attached', timeout: 15000 }); await W(1500);
  await p.evaluate(() => { window.__dlgManual = false; });
  ok('v13.6: pembayaran Rp 1.000.000 tersimpan → kartu PO "Dibayar sebagian", "dibayar Rp 1.000.000"', toasts.slice(nT2).some(t => /Pembayaran tersimpan · Rp 1\.000\.000/.test(t)) && /Dibayar sebagian/.test(await T(kPo + ' .rk-pills')) && /dibayar Rp 1\.000\.000/.test(await T(kPo + ' .rk-sub')), [toasts.slice(nT2), await T(kPo)]);
  await p.click(kPo + ' .rk-kaki button[onclick^="bukaJalan"]'); await p.waitForSelector('#jalanBody .jalan'); await W(500);
  const jalanPo = await T('#jalanBody');
  ok('v13.6: perjalanan PO: Dibuat → Pembayaran: Dibayar sebagian (Rp 1.000.000 dari Rp 3.600.000, Transfer, foto bukti) → Barang diterima: Diterima sebagian (120 dari 300 kg) → Selesai: belum',
    /PERJALANAN/.test(jalanPo) && /Dibuat/.test(jalanPo) && /Pembayaran: Dibayar sebagian/.test(jalanPo) && /Rp 1\.000\.000 dari Rp 3\.600\.000/.test(jalanPo) && /Transfer/.test(jalanPo) && /Barang diterima: Diterima sebagian/.test(jalanPo) && /120 dari 300 kg/.test(jalanPo) && /Belum selesai/.test(jalanPo) && /Sisa belum dibayar/.test(jalanPo) &&
    (await p.$$('#jalanBody a.bukti img')).length >= 1 && (await p.$$eval('#jalanBody .jalan > li', l => l.map(x => x.className).join('|'))) === 'ok|kini|awas|', [jalanPo.slice(0, 400), await p.$$eval('#jalanBody .jalan > li', l => l.map(x => x.className).join('|'))]);
  ok('v13.6: foto bukti benar-benar termuat dari server (/foto/…)', await p.$eval('#jalanBody a.bukti img', i => new Promise(r => { if (i.complete) return r(i.naturalWidth > 0 && /\/foto\//.test(i.src)); i.onload = () => r(/\/foto\//.test(i.src)); i.onerror = () => r(false); })));
  await p.screenshot({ path: OUT + '/v136-perjalanan-po.png', fullPage: false });
  const idBayarPo = await p.evaluate(() => S.jalan.data.pembayaran[0].id);
  await p.click('#jalanBody button[onclick^="ubahBayarUI"]'); await p.waitForSelector('#bayarWrap:not(.hide)'); await W(300);
  ok('v13.6: Ubah pembayaran: banner "Mode ubah", jumlah lama terisi', /Mode ubah/.test(await T('#bayarBody')) && (await p.$eval('#byJumlah', e => e.value)) === '1000000' && (await T('#bayarJudul')) === 'Ubah pembayaran');
  await p.fill('#byJumlah', '1200000'); const nT3 = toasts.length; await p.click('#btnSimpanBayar'); await p.waitForSelector('#bayarWrap.hide', { state: 'attached', timeout: 15000 }); await W(1500);
  ok('v13.6: jumlah diubah jadi Rp 1.200.000 → perjalanan & kartu ikut berubah, tercatat siapa yang mengubah', toasts.slice(nT3).some(t => /Perubahan tersimpan|tersimpan/i.test(t)) && /Rp 1\.200\.000 dari Rp 3\.600\.000/.test(await T('#jalanBody')) && (await p.evaluate((no) => panggil('perjalananDok', ['PO', no, S.ident]).then(d => d.bayar.dibayar === 1200000 && d.bayar.sisa === 2400000), po6.noPo)), [toasts.slice(nT3), (await T('#jalanBody')).slice(0, 300)]);
  await p.evaluate(() => { window.__dlgManual = true; });
  await p.click('#jalanBody button[onclick^="batalBayarUI"]');
  await p.waitForSelector('#dlgWrap:not(.hide)'); await W(150);
  ok('v13.6: Batalkan pembayaran → "Yakin mau membatalkan …?" dulu', /^Yakin mau/.test(await T('#dlgPesan')) && /Rp 1\.200\.000/.test(await T('#dlgPesan')), await T('#dlgPesan'));
  await p.click('#dlgOk'); await p.waitForSelector('#dlgInput:not(.hide)'); await p.fill('#dlgInput', 'salah PO (e2e)'); const nT4 = toasts.length; await p.click('#dlgOk'); await W(2200);
  await p.evaluate(() => { window.__dlgManual = false; });
  ok('v13.6: pembayaran dibatalkan dengan alasan: tetap terlihat (dicoret) di perjalanan, PO kembali "Belum dibayar"', toasts.slice(nT4).some(t => /Pembayaran dibatalkan/.test(t)) && /Pembayaran: Belum dibayar/.test(await T('#jalanBody')) && /salah PO \(e2e\)/.test(await T('#jalanBody')) && !!(await p.$('[id="kas-' + idBayarPo + '"].batal')), [toasts.slice(nT4), (await T('#jalanBody')).slice(0, 300)]);
  await p.click('#jalanWrap .x2'); await W(300);
  ok('v13.6: layar PO tidak melebar di HP (420 px)', await lebarPas());

  /* ---- SO: DP sebelum barang dikirim, saringan, Kirim barang dari kartu ---- */
  await p.click('#nav-home'); await W(500); await p.click('#tileSo'); await W(500); await p.click('#segSoAktif'); await p.waitForSelector(kSo); await W(400);
  ok('v13.6: tab SO memakai kata yang jelas: Belum dikirim · Sudah dikirim · Semua', (await T('#segSoAktif')) === 'Belum dikirim' && (await T('#segSoSelesai')) === 'Sudah dikirim' && (await T('#segSoSemua')) === 'Semua');
  const ringkasSo = await T(kSo);
  ok('v13.6: kartu SO ringkas: nomor, customer, tanggal kirim, TOP 14 hari, 50 kg, nilai, "Belum dikirim", "Belum dibayar", "Lewat jadwal kirim"; rincian tertutup',
    ringkasSo.includes(so6.noSo) && ringkasSo.includes(CUS6) && /Kirim/.test(ringkasSo) && /TOP 14 hari/.test(ringkasSo) && /50 kg/.test(ringkasSo) && /Rp 1\.000\.000/.test(ringkasSo) && /Belum dikirim/.test(ringkasSo) && /Belum dibayar/.test(ringkasSo) && /Lewat jadwal kirim/.test(ringkasSo) &&
    !(await p.$(kSo + ' .rinci')) && !(await p.$('[id="sor-' + so6.ids[0] + '"]')), ringkasSo.slice(0, 300));
  ok('v13.6: langkah berikutnya ada di kartu SO: "Kirim barang · 50 kg" dan "Catat pembayaran"', /Kirim barang · 50 kg/.test(await T(kSo + ' .langkah')) && /Catat pembayaran/.test(await T(kSo + ' .langkah')), await T(kSo + ' .langkah'));
  await p.screenshot({ path: OUT + '/v136-so-ringkas.png', fullPage: false });
  await p.click(kSo + ' .langkah button[onclick^="bukaBayar"]'); await p.waitForSelector('#bayarWrap:not(.hide)'); await W(300);
  await p.click('#bayarBody .by-cepat button >> nth=1'); await W(150);
  ok('v13.6: tombol "Setengah" mengisi Rp 500.000', (await p.$eval('#byJumlah', e => e.value)) === '500000');
  await p.selectOption('#byMetode', 'TUNAI'); await p.fill('#byKet', 'DP e2e');
  const nT5 = toasts.length; await p.click('#btnSimpanBayar'); await p.waitForSelector('#bayarWrap.hide', { state: 'attached', timeout: 15000 }); await W(1500);
  ok('v13.6: DP Rp 500.000 TANPA bukti dan SEBELUM barang dikirim → tersimpan; kartu "Belum dikirim" + "Dibayar sebagian"', toasts.slice(nT5).some(t => /Pembayaran tersimpan · Rp 500\.000/.test(t)) && /Belum dikirim/.test(await T(kSo + ' .rk-atas')) && /Dibayar sebagian/.test(await T(kSo + ' .rk-pills')), [toasts.slice(nT5), await T(kSo)]);
  const hitung = (id) => p.$eval('#soSaring button[onclick*="' + id + '"] .cnt', e => +e.textContent);
  ok('v13.6: saringan di atas daftar SO: Belum dibayar · Lewat jatuh tempo · Belum dikirim · Lewat jadwal kirim · Tanggal, masing-masing dengan jumlah', /Belum dibayar/.test(await T('#soSaring')) && /Lewat jatuh tempo/.test(await T('#soSaring')) && /Belum dikirim/.test(await T('#soSaring')) && /Lewat jadwal kirim/.test(await T('#soSaring')) && /Tanggal/.test(await T('#soSaring')) && (await hitung('belumBayar')) >= 1 && (await hitung('lewatJalan')) >= 1, await T('#soSaring'));
  await p.click('#soSaring button[onclick*="lewatJalan"]'); await W(400);
  ok('v13.6: saringan "Lewat jadwal kirim" → hanya SO yang jadwalnya sudah lewat (SO uji ada), tab pindah ke Semua', !!(await p.$(kSo)) && (await p.$$eval('#soBody .rev', r => r.length)) === (await hitung('lewatJalan')) && (await p.$eval('#segSoSemua', b => b.classList.contains('on'))) && (await p.$eval('#soSaring button[onclick*="lewatJalan"]', b => b.classList.contains('on') && b.getAttribute('aria-pressed') === 'true')));
  await p.click('#soSaring button[onclick*="belumBayar"]'); await W(400);
  ok('v13.6: saringan "Belum dibayar" → semua kartu yang tampil masih punya sisa tagihan', !!(await p.$(kSo)) && (await p.$$eval('#soBody .rev', r => r.length)) === (await hitung('belumBayar')) && (await p.$$eval('#soBody .rev .rk-pills', r => r.every(x => /Belum dibayar|Dibayar sebagian/.test(x.textContent)))));
  await p.click('#soSaring button[onclick^="bukaTglSaring"]'); await W(300);
  await p.selectOption('#soTglDasar', 'jalan'); await p.fill('#soTglDari', hariIni); await p.dispatchEvent('#soTglDari', 'change'); await W(400);
  ok('v13.6: rentang tanggal (jadwal kirim mulai hari ini) → SO uji yang jadwalnya kemarin tidak tampil', !(await p.$(kSo)) && !!(await p.$('#soTglDari')));
  await p.fill('#soTglDari', kemarin); await p.dispatchEvent('#soTglDari', 'change'); await p.fill('#soTglSampai', kemarin); await p.dispatchEvent('#soTglSampai', 'change'); await W(400);
  ok('v13.6: rentang tanggal kemarin s.d. kemarin → SO uji tampil lagi', !!(await p.$(kSo)));
  await p.screenshot({ path: OUT + '/v136-so-saringan.png', fullPage: false });
  await p.click('#soBody .rentang .x2'); await W(300);
  await p.evaluate(() => segSo('selesai')); await W(900);
  ok('v13.6: pindah tab → saringan cepat dilepas; SO uji (belum dikirim) tidak ada di "Sudah dikirim"', !(await p.$(kSo)) && (await p.evaluate(() => S.soSaring)) === '');
  await p.evaluate(() => segSo('aktif')); await p.waitForSelector(kSo); await W(300);
  await p.click(kSo + ' .langkah button[onclick^="bukaKirimLangsungSo"]'); await p.waitForSelector('#kirimWrap:not(.hide)'); await W(500);
  ok('v13.6: "Kirim barang" di kartu SO → lembar Kirim terbuka, 1 baris 50 kg', (await p.evaluate(() => S.kirim && S.kirim.langsung === true && S.kirim.baris.length === 1 && S.kirim.baris[0].qty === 50)) === true);
  const nT6 = toasts.length; await p.click('#btnKirimDo'); await p.waitForFunction(() => /Terkirim|terkirim/.test(document.getElementById('kirimBody').textContent), null, { timeout: 15000 }); await W(600);
  await p.evaluate(() => tutupKirim()); await W(1500);
  await p.evaluate(() => segSo('selesai')); await p.waitForSelector(kSo); await W(400);
  ok('v13.6: sesudah dikirim → SO pindah ke "Sudah dikirim", tetap "Dibayar sebagian" + tombol "Catat pembayaran" (piutang Rp 500.000)', /Sudah dikirim/.test(await T(kSo + ' .rk-atas')) && /Dibayar sebagian/.test(await T(kSo + ' .rk-pills')) && /Catat pembayaran/.test(await T(kSo + ' .langkah')) && !/Kirim barang/.test(await T(kSo + ' .langkah')), await T(kSo));
  await p.click(kSo + ' .rk-kaki button[onclick^="bukaJalan"]'); await p.waitForSelector('#jalanBody .jalan'); await W(500);
  ok('v13.6: perjalanan SO: DP tunai Rp 500.000 · Barang dikirim: Sudah dikirim (50 dari 50 kg, nomor surat jalan) · tombol Catat pembayaran', /Tunai/.test(await T('#jalanBody')) && /DP e2e/.test(await T('#jalanBody')) && /Barang dikirim: Sudah dikirim/.test(await T('#jalanBody')) && /50 dari 50 kg/.test(await T('#jalanBody')) && /SJ\//.test(await T('#jalanBody')) && /Catat pembayaran/.test(await T('#jalanBody .langkah')), (await T('#jalanBody')).slice(0, 500));
  await p.screenshot({ path: OUT + '/v136-perjalanan-so.png', fullPage: false });
  await p.click('#jalanBody .langkah button[onclick^="bukaBayar"]'); await p.waitForSelector('#bayarWrap:not(.hide)'); await W(300);
  await p.fill('#byJumlah', '900000'); await p.evaluate(() => { window.__dlgManual = true; });
  await p.click('#btnSimpanBayar'); await p.waitForSelector('#dlgWrap:not(.hide)'); await W(150);
  ok('v13.6: bayar lebih besar dari sisa → ditanya dulu, menyebut sisa Rp 500.000', /lebih besar dari sisa/.test(await T('#dlgPesan')) && /Rp 500\.000/.test(await T('#dlgPesan')), await T('#dlgPesan'));
  await p.click('#dlgBatal'); await W(500);
  ok('v13.6: "Tidak" → tidak tersimpan, form tetap terbuka', !(await hidden('#bayarWrap')) && (await p.evaluate((no) => panggil('perjalananDok', ['SO', no, S.ident]).then(d => d.bayar.dibayar), so6.noSo)) === 500000);
  await p.evaluate(() => { window.__dlgManual = false; });
  await p.click('#bayarBody .by-cepat button >> nth=0'); await W(150);
  const nT7 = toasts.length; await p.click('#btnSimpanBayar'); await p.waitForSelector('#bayarWrap.hide', { state: 'attached', timeout: 15000 }); await W(1500);
  ok('v13.6: pelunasan lewat tombol "Lunas" → perjalanan: Pembayaran: Lunas, Selesai: "Lunas dan barang sudah lengkap."; kartu "Lunas" tanpa tombol bayar', toasts.slice(nT7).some(t => /Pembayaran tersimpan · Rp 500\.000/.test(t)) && /Pembayaran: Lunas/.test(await T('#jalanBody')) && /Lunas dan barang sudah lengkap/.test(await T('#jalanBody')) && (await p.$$eval('#jalanBody .jalan > li', l => l.every(x => x.classList.contains('ok')))) && /Lunas/.test(await T(kSo + ' .rk-pills')) && !(await p.$(kSo + ' .langkah')), [(await T('#jalanBody')).slice(0, 300), await T(kSo)]);
  await p.click('#jalanWrap .x2'); await W(300);
  ok('v13.6: layar SO tidak melebar di HP (420 px)', await lebarPas());

  /* ---- Keuangan: pengeluaran / pendapatan lain + laporan PDF ---- */
  await p.click('#nav-home'); await W(500); await p.click('#tileKas'); await p.waitForSelector('#btnKasKeluar'); await W(900);
  ok('v13.6: layar Keuangan: tab Lain-lain + Laporan, tombol "+ Pengeluaran lain" / "+ Pendapatan lain", keterangan tanpa persetujuan', (await T('#segKasLain')) === 'Lain-lain' && (await T('#segKasLap')) === 'Laporan' && /Pengeluaran lain/.test(await T('#btnKasKeluar')) && /Pendapatan lain/.test(await T('#btnKasMasuk')) && /tanpa persetujuan/.test(await T('#kasBody')));
  await p.click('#btnKasKeluar'); await p.waitForSelector('#bayarWrap:not(.hide)'); await W(300);
  ok('v13.6: form Pengeluaran lain: kategori (daftar dari pengaturan), dibayar ke, jumlah, tanggal, cara bayar, bukti opsional', (await T('#bayarJudul')) === 'Pengeluaran lain' && (await p.$$eval('#byKatList option', o => o.map(x => x.value))).includes('Listrik & air') && !!(await p.$('#byPihak')) && !!(await p.$('#byBuktiWrap')));
  await p.fill('#byJumlah', '750000'); await p.click('#btnSimpanBayar'); await W(300);
  ok('v13.6: kategori kosong → ditolak di form', !(await hidden('#bayarWrap')));
  await p.fill('#byKategori', 'Listrik & air'); await p.fill('#byPihak', 'PLN'); await p.fill('#byKet', 'tagihan Des (e2e)');
  const nT8 = toasts.length; await p.click('#btnSimpanBayar'); await p.waitForSelector('#bayarWrap.hide', { state: 'attached', timeout: 15000 }); await W(1500);
  ok('v13.6: pengeluaran lain Rp 750.000 tersimpan tanpa bukti & tanpa persetujuan → langsung ada di daftar', toasts.slice(nT8).some(t => /tersimpan · Rp 750\.000/.test(t)) && /Listrik & air/.test(await T('#kasIsi')) && /PLN/.test(await T('#kasIsi')) && /− Rp 750\.000/.test(await T('#kasIsi')), [toasts.slice(nT8), (await T('#kasIsi')).slice(0, 300)]);
  await p.click('#btnKasMasuk'); await p.waitForSelector('#bayarWrap:not(.hide)'); await W(300);
  await p.fill('#byKategori', 'Penjualan BS / afval'); await p.fill('#byJumlah', '200000'); await p.setInputFiles('#bayarFile', BUKTI); await W(1200);
  await p.click('#btnSimpanBayar'); await p.waitForSelector('#bayarWrap.hide', { state: 'attached', timeout: 15000 }); await W(1500);
  ok('v13.6: pendapatan lain Rp 200.000 dengan bukti tersimpan; ringkasan atas menulis pendapatan & pengeluaran lain', /\+ Rp 200\.000/.test(await T('#kasIsi')) && /Pendapatan lain/.test(await T('#kasIsi .kpis')) && /Pengeluaran lain/.test(await T('#kasIsi .kpis')), (await T('#kasIsi')).slice(0, 300));
  await p.screenshot({ path: OUT + '/v136-kas-lain.png', fullPage: false });
  await p.click('#kasIsi .kas-baris >> nth=0'); await p.waitForSelector('#jalanWrap:not(.hide)'); await W(400);
  ok('v13.6: rincian catatan lain-lain hanya untuk dilihat; Ubah / Batalkan / bukti lewat tombolnya', /Rincian catatan/.test(await T('#jalanJudul')) && !(await p.$('#jalanBody input')) && !!(await p.$('#jalanBody button[onclick^="ubahBayarUI"]')) && !!(await p.$('#jalanBody button[onclick^="batalBayarUI"]')) && /Dicatat oleh/.test(await T('#jalanBody')));
  await p.click('#jalanWrap .x2'); await W(300);
  await p.click('#segKasLap'); await p.waitForSelector('#lapJenis'); await W(1200);
  ok('v13.6/v13.7: Laporan: pilihan Piutang, Hutang, Rekap penjualan, Rekap pembelian, Uang masuk, Pengeluaran, Arus kas, Per bulan', (await p.$$eval('#lapJenis option', o => o.map(x => x.value).join())) === 'PIUTANG,HUTANG,REKAP_JUAL,REKAP_BELI,BAYAR_MASUK,BAYAR_KELUAR,KAS,TAHUNAN');
  await p.selectOption('#lapJenis', 'HUTANG'); await W(1500);
  ok('v13.6: laporan Hutang di layar: supplier uji dengan PO yang baru diterima 120 kg (Rp 1.440.000 belum dibayar)', /Total hutang/.test(await T('#lapIsi')) && (await T('#lapIsi')).includes(SUP6) && (await T('#lapIsi')).includes(po6.noPo), (await T('#lapIsi')).slice(0, 400));
  await p.selectOption('#lapJenis', 'KAS'); await W(1500);
  const lapKas = await T('#lapIsi');
  ok('v13.6: laporan Arus kas di layar: uang masuk (pembayaran SO + pendapatan lain), uang keluar (pengeluaran lain), rincian per kelompok; pembayaran PO yang dibatalkan tidak ikut', /Uang masuk/.test(lapKas) && /Uang keluar/.test(lapKas) && /Selisih/.test(lapKas) && /Listrik & air/.test(lapKas) && lapKas.includes(so6.noSo) && !lapKas.includes(po6.noPo), lapKas.slice(0, 500));
  await p.screenshot({ path: OUT + '/v136-laporan-kas.png', fullPage: true });
  const nT9 = toasts.length; await p.click('#btnLapPdf'); await p.waitForSelector('#lapHasil a', { timeout: 15000 }); await W(300);
  const urlLap = await p.$eval('#lapHasil a', a => a.href);
  ok('v13.6: "Buat PDF" → link dokumen (/dok/…), tombol WhatsApp dan Salin link', /\/dok\/[A-Za-z0-9_-]{16,}/.test(urlLap) && /WhatsApp/.test(await T('#lapHasil')) && /Salin link/.test(await T('#lapHasil')) && /PDF siap: LAP\/KAS\//.test(await T('#lapHasil')), [urlLap.replace(/dok\/.*/, 'dok/…'), await T('#lapHasil')]);
  { const pl = await b.newPage({ viewport: { width: 420, height: 940 } }); await pl.route('**/html2pdf*', r => r.fulfill({ path: H2P, contentType: 'application/javascript' }));
    await pl.goto(urlLap); await pl.waitForTimeout(800);
    const tl = (await pl.textContent('body')).replace(/\s+/g, ' ');
    ok('v13.6: halaman laporan Arus Kas: judul, tabel bernomor (Tanggal / Nama / Keterangan / Masuk / Keluar), Rincian, tombol Download PDF', /Arus Kas/i.test(tl) && /Download PDF/.test(tl) && /Masuk \(Rp\)/.test(tl) && /Keluar \(Rp\)/.test(tl) && /Rincian/.test(tl) && /PLN/.test(tl) && /750\.000/.test(tl) && tl.includes(so6.noSo), tl.slice(0, 500));
    await pl.screenshot({ path: OUT + '/v136-dok-kas.png', fullPage: true });
    await pl.close(); }
  await p.selectOption('#lapJenis', 'PIUTANG'); await W(1500);
  await p.click('#btnLapPdf'); await p.waitForSelector('#lapHasil a', { timeout: 15000 }); await W(300);
  { const urlP = await p.$eval('#lapHasil a', a => a.href); const pl = await b.newPage({ viewport: { width: 900, height: 1200 } }); await pl.route('**/html2pdf*', r => r.fulfill({ path: H2P, contentType: 'application/javascript' }));
    await pl.goto(urlP); await pl.waitForTimeout(800);
    const tl = (await pl.textContent('body')).replace(/\s+/g, ' ');
    ok('v13.6: halaman laporan Piutang: judul, posisi per tanggal, total piutang / lewat jatuh tempo / uang muka; SO uji yang sudah lunas tidak ikut', /Piutang/i.test(tl) && /Posisi per/.test(tl) && /Total piutang/i.test(tl) && /lewat jatuh tempo/i.test(tl) && !tl.includes(so6.noSo), tl.slice(0, 400));
    await pl.screenshot({ path: OUT + '/v136-dok-piutang.png', fullPage: true });
    await pl.close(); }
  ok('v13.6: layar Keuangan tidak melebar di HP (420 px)', await lebarPas(), await p.evaluate(() => [...document.querySelectorAll('#v-kas *')].filter(e => e.getBoundingClientRect().right > innerWidth + 1).slice(0, 6).map(e => e.tagName + '#' + e.id + '.' + e.className + ' ' + Math.round(e.getBoundingClientRect().right))));

  /* ---- v13.7: menu Laporan → tab Keuangan: laporan satu per satu, saringan, PDF per laporan ---- */
  await p.click('#nav-report'); await W(600);
  ok('v13.7: menu Laporan punya tab "Keuangan" (akun Keuangan)', !(await hidden('#segRepKeu')) && (await T('#segRepKeu')) === 'Keuangan');
  await p.click('#segRepJual'); await p.waitForSelector('#btnKeREKAP_JUAL', { timeout: 15000 }); await W(300);
  ok('v13.7: tab Jual punya tombol "PDF rekap penjualan"', /PDF rekap penjualan/.test(await T('#btnKeREKAP_JUAL')));
  await p.click('#btnKeREKAP_JUAL'); await p.waitForSelector('#lapJenis'); await p.waitForSelector('#lapIsi .kpis', { timeout: 15000 }); await W(500);
  ok('v13.7: tombol itu membuka tab Keuangan dengan Rekap penjualan terpilih, chip Bulan ini / Bulan lalu / Tahun ini, saringan customer & status bayar',
    (await p.$eval('#segRepKeu', e => e.classList.contains('on'))) && (await p.$eval('#lapJenis', e => e.value)) === 'REKAP_JUAL' && /Bulan ini/.test(await T('#lapCepatIni')) && /Bulan lalu/.test(await T('#lapCepatLalu')) && !!(await p.$('#lapPihak')) && !!(await p.$('#lapStatus')));
  const dari40 = await p.evaluate(() => { const d = new Date(); d.setDate(d.getDate() - 40); return d.toISOString().slice(0, 10); });
  await p.fill('#lapDari', dari40); await p.waitForSelector('#lapIsi .kpis', { timeout: 15000 }); await W(1200);
  ok('v13.7: rekap penjualan 40 hari: SO uji ada (customer, Rp 1.000.000, 50 kg, sudah lunas → tanpa pill)', (await T('#lapIsi')).includes(CUS6) && /Rp 1\.000\.000/.test(await T('#lapIsi')) && /Total nilai/.test(await T('#lapIsi')), (await T('#lapIsi')).slice(0, 400));
  ok('v13.7: pilihan customer terisi dari data', (await p.$$eval('#lapPihak option', o => o.map(x => x.value))).includes(CUS6));
  await p.selectOption('#lapPihak', CUS6); await W(1500);
  ok('v13.7: saring customer → hanya customer uji', (await p.$$eval('#lapIsi .kas-baris b', b => b.map(x => x.textContent))).every(n => n === CUS6) && (await p.$eval('#lapPihak', e => e.value)) === CUS6);
  await p.selectOption('#lapStatus', 'BELUM'); await W(1500);
  ok('v13.7: saring "Belum lunas" → SO uji yang sudah lunas hilang; setiap baris yang tersisa berlabel belum lunas / lewat tempo',
    !(await T('#lapIsi')).includes('Rp 1.000.000') && await p.$$eval('#lapIsi .kas-baris', r => r.every(x => !!x.querySelector('.pill'))), (await T('#lapIsi')).slice(0, 300));
  await p.selectOption('#lapStatus', 'SEMUA'); await W(1500);
  await p.screenshot({ path: OUT + '/v137-rekap-jual.png', fullPage: true });
  await p.click('#btnLapPdf'); await p.waitForSelector('#lapHasil a', { timeout: 15000 }); await W(300);
  ok('v13.7: PDF rekap penjualan siap (LAP/REKAP_JUAL/…)', /PDF siap: LAP\/REKAP_JUAL\//.test(await T('#lapHasil')));
  { const urlR = await p.$eval('#lapHasil a', a => a.href); const pl = await b.newPage({ viewport: { width: 1120, height: 800 } }); await pl.route('**/html2pdf*', r => r.fulfill({ path: H2P, contentType: 'application/javascript' }));
    await pl.goto(urlR); await pl.waitForTimeout(800);
    const tl = (await pl.textContent('body')).replace(/\s+/g, ' ');
    ok('v13.7: halaman Rekap Penjualan: lembar lebar (A4 mendatar), kolom No / Tanggal / Customer / No. surat jalan / No. SO / Jumlah / Tempo / Bayar, baris "Filter: <customer>", SO uji, total',
      (await pl.$eval('#lembar', e => e.classList.contains('lebar'))) && /REKAP PENJUALAN/.test(tl) && /No\. surat jalan/.test(tl) && /No\. SO/.test(tl) && /Tempo/.test(tl) && /Bayar/.test(tl) && tl.includes('Filter: ' + CUS6) && tl.includes(so6.noSo) && /1\.000\.000/.test(tl) && /Rincian per barang/.test(tl), tl.slice(0, 600));
    await pl.screenshot({ path: OUT + '/v137-dok-rekap-jual.png', fullPage: true });
    await pl.close(); }
  await p.selectOption('#lapJenis', 'BAYAR_KELUAR'); await p.waitForSelector('#lapSumber'); await W(1500);
  ok('v13.7: ganti ke Pengeluaran: nama customer tidak terbawa, ada saringan Jenis (PO saja / lain-lain saja)', (await p.$eval('#lapPihak', e => e.value)) === '' && (await p.$$eval('#lapSumber option', o => o.map(x => x.value).join())) === 'SEMUA,DOK,LAIN');
  await p.selectOption('#lapSumber', 'LAIN'); await W(1500);
  ok('v13.7: Pengeluaran lain-lain saja: PLN Rp 750.000 (Listrik & air)', /PLN/.test(await T('#lapIsi')) && /Rp 750\.000/.test(await T('#lapIsi')) && /Listrik & air/.test(await T('#lapIsi')), (await T('#lapIsi')).slice(0, 300));
  await p.selectOption('#lapJenis', 'TAHUNAN'); await p.waitForSelector('#lapTahun'); await W(1500);
  const bulanIni = await p.evaluate(() => T.id.bulan[new Date().getMonth()]);
  ok('v13.7: Per bulan setahun: pilihan tahun, 12 bulan, total penjualan / pembelian', (await p.$$eval('#lapIsi .lap-tabel tr', r => r.length)) === 12 && (await T('#lapIsi')).includes(bulanIni) && /Total penjualan/.test(await T('#lapIsi')) && !(await p.$('#lapDari')));
  await p.selectOption('#lapJenis', 'PIUTANG'); await p.waitForSelector('#lapLewat'); await W(1200);
  ok('v13.7: Piutang: centang "Hanya yang lewat jatuh tempo" tersedia', /Hanya yang lewat jatuh tempo/.test(await T('#repBody .lap-saring')));
  ok('v13.7: tab Keuangan di Laporan tidak melebar di HP (420 px)', await lebarPas());
  await p.click('#segRepBeli'); await W(1500);
  ok('v13.7: tab Beli punya tombol "PDF rekap pembelian"', /PDF rekap pembelian/.test(await T('#repBody')));

  /* ---- v13.8: setiap tab Laporan punya "Laporan & PDF" sendiri (bukan satu daftar panjang) ---- */
  await p.click('#segRepProduksi'); await p.waitForSelector('#lmJenis', { timeout: 15000 }); await W(800);
  const opsi = async () => p.$$eval('#lmJenis option', o => o.map(x => x.value));
  ok('v13.8: tab Produksi: pilihan "Laporan & PDF" berisi Ringkasan + 6 laporan produksi saja; ringkasan layar tetap tampil',
    (await opsi()).join() === ',PROD_SHIFT,PROD_HARIAN,PROD_OPERATOR,PROD_BAHAN,PROD_KUALITAS,PROD_SUSUT' && /Laporan & PDF/.test(await T('#lmKartu')) && !(await hidden('#repBody')), await opsi());
  await p.selectOption('#lmJenis', 'PROD_SHIFT'); await p.waitForSelector('#lmIsi .kpis, #lmIsi .empty', { timeout: 15000 }); await W(600);
  ok('v13.8: Rekap laporan shift: ringkasan layar disembunyikan, chip Bulan ini / Bulan lalu / Tahun ini, saringan shift, tombol Buat PDF',
    (await hidden('#repBody')) && /Bulan ini/.test(await T('#lmCepatIni')) && (await p.$$eval('#lmShift option', o => o.map(x => x.value).join())) === ',1,2' && /Buat PDF/.test(await T('#btnLmPdf')));
  await p.click('#lmCepatTahun'); await p.waitForSelector('#lmIsi .kpis, #lmIsi .empty', { timeout: 15000 }); await W(800);
  ok('v13.8: rekap shift setahun: tabel bertanggal dengan kolom Operator blowing / Polybag / BS', /Operator blowing/.test(await T('#lmIsi')) && /Polybag/.test(await T('#lmIsi')) && /Jumlah shift/.test(await T('#lmIsi')), (await T('#lmIsi')).slice(0, 300));
  ok('v13.8: tabel laporan tidak melebarkan layar HP (420 px; kolom banyak digulir di dalam kartu)', await lebarPas());
  await p.screenshot({ path: OUT + '/v138-prod-shift.png', fullPage: true });
  await p.click('#btnLmPdf'); await p.waitForSelector('#lmHasil a', { timeout: 15000 }); await W(300);
  ok('v13.8: PDF rekap shift siap (LAP/PROD_SHIFT/…) dengan WhatsApp dan Salin link', /PDF siap: LAP\/PROD_SHIFT\//.test(await T('#lmHasil')) && /WhatsApp/.test(await T('#lmHasil')) && /Salin link/.test(await T('#lmHasil')));
  { const urlS = await p.$eval('#lmHasil a', a => a.href); const pl = await b.newPage({ viewport: { width: 1120, height: 800 } }); await pl.route('**/html2pdf*', r => r.fulfill({ path: H2P, contentType: 'application/javascript' }));
    await pl.goto(urlS); await pl.waitForTimeout(800);
    const tl = (await pl.textContent('body')).replace(/\s+/g, ' ');
    ok('v13.8: halaman Rekap Laporan Shift: lembar A4 mendatar, kotak ringkasan, tabel bernomor dengan Bahan masuk (kg) dan Total, tombol Download PDF',
      (await pl.$eval('#lembar', e => e.classList.contains('lebar'))) && /REKAP LAPORAN SHIFT/.test(tl) && /Jumlah shift/.test(tl) && /Bahan masuk/.test(tl) && /Download PDF/.test(tl) && /Total/.test(tl), tl.slice(0, 500));
    await pl.screenshot({ path: OUT + '/v138-dok-shift.png', fullPage: true });
    await pl.close(); }
  await p.click('#segRepStok'); await p.waitForSelector('#lmJenis'); await W(600);
  ok('v13.8: tab Stok: hanya laporan stok (posisi, mutasi, kartu stok, rusak); tab lain tidak ikut', (await opsi()).join() === ',STOK_POSISI,STOK_MUTASI,STOK_KARTU,STOK_RUSAK' && !(await hidden('#repBody')));
  await p.selectOption('#lmJenis', 'STOK_KARTU'); await p.waitForSelector('#lmItem'); await p.waitForSelector('#lmIsi .kpis', { timeout: 15000 }); await W(600);
  ok('v13.8: Kartu stok: pilih barang (tanpa "Semua"), saldo awal / masuk / keluar / saldo akhir, baris "Saldo awal"',
    !(await p.$$eval('#lmItem option', o => o.some(x => x.value === '')) ) && /Saldo akhir/.test(await T('#lmIsi')) && /Saldo awal/.test(await T('#lmIsi .lap-tabel')));
  await p.click('#segRepBeli'); await p.waitForSelector('#lmJenis'); await W(400);
  await p.selectOption('#lmJenis', 'BELI_TERIMA'); await p.waitForSelector('#lmIsi .kpis', { timeout: 15000 }); await W(1000);
  ok('v13.8: tab Beli → Rekap barang masuk: pilihan supplier terisi dari data', (await p.$$eval('#lmPihak option', o => o.map(x => x.value))).includes(SUP6) && !!(await p.$('#lmItem')));
  await p.selectOption('#lmPihak', SUP6); await W(1500);
  ok('v13.8: saring supplier → hanya supplier uji, baris "Filter: <supplier>"', (await p.$$eval('#lmIsi .lap-tabel tbody tr:not(.jml)', r => r.map(x => x.children[1].textContent))).every(n => n === SUP6) && (await T('#lmIsi')).includes('Filter: ' + SUP6));
  await p.click('#segRepJual'); await p.waitForSelector('#lmJenis'); await W(400);
  ok('v13.8: tab Jual: laporan jual saja (barang keluar, per customer, per barang, daftar SO, retur) dan tombol PDF rekap penjualan tetap ada',
    (await opsi()).join() === ',JUAL_KIRIM,JUAL_CUSTOMER,JUAL_ITEM,JUAL_SO,JUAL_RETUR' && /PDF rekap penjualan/.test(await T('#repBody')));
  await p.selectOption('#lmJenis', 'JUAL_SO'); await p.waitForSelector('#lmStatus'); await W(1200);
  ok('v13.8: Daftar SO & sisa kirim: saringan customer dan status (belum / sebagian / lengkap)', (await p.$$eval('#lmStatus option', o => o.map(x => x.value).join())) === ',BELUM,SEBAGIAN,SELESAI' && !!(await p.$('#lmPihak')));
  await p.selectOption('#lmJenis', ''); await W(1500);
  ok('v13.8: kembali ke "Ringkasan di layar" → ringkasan Jual tampil lagi', !(await hidden('#repBody')) && !(await p.$('#lmSaring button')) && /PDF rekap penjualan/.test(await T('#repBody')));
  for (const [tab, kode] of [['Daur', 'DAUR_BATCH'], ['Bulanan', 'LABA_BULAN'], ['Nilai', 'NILAI_STOK'], ['Prediksi', 'PERLU_BELI']]) {
    await p.click('#segRep' + tab); await p.waitForSelector('#lmJenis'); await W(300);
    ok('v13.8: tab ' + tab + ' punya laporan ' + kode, (await opsi()).includes(kode), await opsi());
  }
  await p.click('#segRepBulanan'); await p.waitForSelector('#lmJenis'); await p.selectOption('#lmJenis', 'LABA_BULAN'); await p.waitForSelector('#lmBulan'); await p.waitForSelector('#lmIsi .kpis', { timeout: 15000 }); await W(500);
  ok('v13.8: Laba kotor bulanan: pilihan bulan, Penjualan / COGS / Laba kotor', /Laba kotor/.test(await T('#lmIsi')) && /COGS/.test(await T('#lmIsi')) && (await p.$$eval('#lmBulan option', o => o.length)) === 24);
  await p.selectOption('#lmJenis', ''); await W(300);
  ok('v13.8: Yansen (tanpa modul Manajemen): tab Opname tersembunyi', await hidden('#segRepOpname'));
  ok('v13.8: login Admin', /Admin/.test(await login('Admin', '1234')));
  await p.click('#nav-report'); await W(600);
  ok('v13.8: Admin: tab Opname tampil di menu Laporan', !(await hidden('#segRepOpname')) && (await T('#segRepOpname')) === 'Opname');
  await p.click('#segRepOpname'); await p.waitForSelector('#lmIsi .kpis, #lmIsi .empty', { timeout: 15000 }); await W(600);
  ok('v13.8: tab Opname langsung membuka laporan (tanpa "Ringkasan"): hasil opname gudang, selisih per barang, opname produksi',
    (await opsi()).join() === 'OPN_GUDANG,OPN_SELISIH,OPN_PRODUKSI' && (await hidden('#repBody')) && /Sesi hitung/.test(await T('#lmIsi')));
  await p.screenshot({ path: OUT + '/v138-opname.png', fullPage: true });
  ok('v13.8: tab Opname tidak melebar di HP', await lebarPas());
  await p.click('#segRepProduksi'); await W(800);
  await login('Yansen', '2211');

  /* ---- akses: SO saja, staf, dan keluar ---- */
  ok('v13.6: login Deny (SO saja)', /Deny/.test(await login('Deny', '3322')));
  ok('v13.6/v13.7: Deny: tile Keuangan dan tab Laporan → Keuangan tersembunyi, boleh lihat status bayar SO, tidak boleh mencatat', (await hidden('#tileKas')) && (await hidden('#segRepKeu')) && await p.evaluate(() => S.ctx.bisaKeuangan === false && S.ctx.lihatBayarSo === true && S.ctx.lihatBayarPo === false));
  await p.click('#tileSo'); await W(600); await p.evaluate(() => segSo('selesai')); await p.waitForSelector(kSo); await W(400);
  ok('v13.6: Deny melihat "Lunas" dan "Status & pembayaran" di kartu SO, tanpa tombol "Catat pembayaran"', /Lunas/.test(await T(kSo + ' .rk-pills')) && !!(await p.$(kSo + ' .rk-kaki button[onclick^="bukaJalan"]')) && !(await p.$(kSo + ' button[onclick^="bukaBayar"]')));
  const tolak = async (fn, args) => { const r = await rpc(fn, args); return !r.ok; };
  ok('v13.6: server menolak Deny mencatat / mengubah / membatalkan pembayaran dan membuka layar keuangan', (await p.evaluate((no) => panggil('simpanKas', [{ jenis: 'SO', ref: no, jumlah: 1000 }, S.ident]).then(() => false, () => true), so6.noSo)) && (await p.evaluate(() => panggil('daftarKas', [S.ident, {}]).then(() => false, () => true))) && (await p.evaluate(() => panggil('laporanKeuangan', [S.ident, { jenis: 'PIUTANG' }]).then(() => false, () => true))) && (await p.evaluate((no) => panggil('perjalananDok', ['PO', no, S.ident]).then(() => false, () => true), po6.noPo)));
  ok('v13.6: login staf gudang', /Gudang Uji/.test(await login('Gudang Uji', '9999')));
  ok('v13.6: staf: tile Keuangan tersembunyi; server menolak daftar kas, laporan keuangan, perjalanan SO / PO', (await hidden('#tileKas')) && (await p.evaluate(() => panggil('daftarKas', [S.ident, {}]).then(() => false, () => true))) && (await p.evaluate(() => panggil('laporanKeuangan', [S.ident, { jenis: 'KAS' }]).then(() => false, () => true))) && (await p.evaluate((no) => panggil('perjalananDok', ['SO', no, S.ident]).then(() => false, () => true), so6.noSo)));
  ok('v13.8: staf: tidak ada laporan PDF di menu Laporan; server menolak laporan per tab', await p.evaluate(() => (S.ctx.katalogLap || []).length === 0) && (await p.evaluate(() => panggil('laporanMenu', [S.ident, { kode: 'STOK_POSISI' }]).then(() => false, () => true))) && (await p.evaluate(() => panggil('buatLaporanMenu', [{ kode: 'NILAI_STOK' }, S.ident]).then(() => false, () => true))));
  const ctxStaf = await p.evaluate(() => JSON.stringify(S.ctx));
  ok('v13.6: konteks staf tidak membawa angka pembayaran (tanpa "bayar", tanpa Rp)', !/"bayar"|"dibayar"|"sisa":\d{5,}/.test(ctxStaf) && !/Rp\s?\d/.test(await p.evaluate(() => document.body.innerText)));
  await login('Yansen', '2211');
  await p.click('#tileKas'); await W(500); await p.click('#segKasLain'); await p.waitForSelector('#kasIsi .kas-baris'); await W(400);
  await p.evaluate(() => keluar()); await W(400);
  ok('v13.6: keluar() mengosongkan layar keuangan, perjalanan, form bayar, dan cache SO / PO', await p.evaluate(() => ['kasBody', 'jalanBody', 'bayarBody', 'soBody', 'poBody'].every(id => !/Rp\s?\d/.test(document.getElementById(id).textContent)) && !S.kas && !S.soSemua && !S.poSemua && !S.jalan && !S.bayar && !S.lapKeu && !S.lapM && document.getElementById('repPilih').textContent === ''));
  await login('Yansen', '2211');
  /* bersih-bersih uji: PO & SO v13.6 dihapus (pengiriman / penerimaan ikut batal) */
  await rpc('hapusPo', [po6.noPo, 'bersih uji e2e v13.6']).catch(() => 0);
  await p.evaluate((no) => panggil('hapusSo', [no, 'bersih uji e2e v13.6', S.ident, { ikutPengiriman: true }]).catch(() => 0), so6.noSo);
  await p.evaluate(() => { window.__bukaSemua = true; });
}

ok('v12.10: tidak ada dialog bawaan browser (prompt / confirm) sepanjang uji', nativeDialog === 0, nativeDialog);
console.log('\nAPI:', api.length, 'panggilan; rata-rata', Math.round(api.reduce((s, a) => s + a.ms, 0) / api.length), 'ms; terlama', Math.max(...api.map(a => a.ms)), 'ms (' + api.slice().sort((a, b) => b.ms - a.ms)[0].fn + '); non-200:', api.filter(a => a.status !== 200).length);
const errAsli = errs.filter(e => !/404|ERR_TUNNEL|fonts/.test(e)); console.log('ERRORS (di luar font/ikon):', errAsli.length ? errAsli : 'tidak ada');
console.log('Permintaan ke luar 127.0.0.1 (diblok):', luar.size ? [...luar] : 'tidak ada');
console.log('\n================ ' + pass + ' lulus, ' + fail + ' gagal ================ (' + BROWSER + (RM ? ', reduced motion' : '') + ')');
await b.close();
process.exit(fail || errAsli.length ? 1 : 0);
