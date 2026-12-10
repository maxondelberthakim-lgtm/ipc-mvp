/**
 * v13.8 (James, 10 Des 2026): setiap tab di menu Laporan punya daftar laporannya sendiri (bukan satu daftar panjang),
 * dengan saringan dan PDF sendiri — seperti tab Keuangan (v13.7, Keuangan.gs). Layar ringkasan yang sudah ada tetap.
 *
 * Satu bentuk data untuk semua laporan di file ini (dirender sama di HP dan di halaman /dok/<token>):
 *   { kode, menu, judul, sub, ringkas: [{ label, nilai, fmt }], tabel: [{ judul, kolom: [{ label, fmt }], baris: [[…]], total: […] | null }],
 *     catatan: [teks], lebar (A4 mendatar), saring: { teks }, pihakList? }
 * fmt: teks · tgl (YYYY-MM-DD) · kg · rp · n · pct.
 * Akses: REVIEW (Supervisor / Admin), HPP (boleh lihat HPP), OPNAME (Supervisor / Admin dengan modul Manajemen).
 * STAF tidak menerima laporan apa pun dari sini. Angka rupiah hanya di laporan ber-akses HPP (dan kolom biaya jasa / nilai rusak untuk yang boleh lihat HPP).
 */

var KATALOG_LAP = [
  /* Produksi */
  { kode: 'PROD_SHIFT',    menu: 'produksi', saring: ['rentang', 'shift'], akses: 'REVIEW', lebar: true },
  { kode: 'PROD_HARIAN',   menu: 'produksi', saring: ['rentang'],          akses: 'REVIEW', lebar: true },
  { kode: 'PROD_OPERATOR', menu: 'produksi', saring: ['rentang'],          akses: 'REVIEW' },
  { kode: 'PROD_BAHAN',    menu: 'produksi', saring: ['rentang'],          akses: 'REVIEW' },
  { kode: 'PROD_KUALITAS', menu: 'produksi', saring: ['rentang'],          akses: 'REVIEW' },
  { kode: 'PROD_SUSUT',    menu: 'produksi', saring: ['bulan'],            akses: 'REVIEW' },
  /* Stok */
  { kode: 'STOK_POSISI',   menu: 'stok', saring: ['tanggal', 'kategori'], akses: 'REVIEW' },
  { kode: 'STOK_MUTASI',   menu: 'stok', saring: ['rentang', 'kategori'], akses: 'REVIEW', lebar: true },
  { kode: 'STOK_KARTU',    menu: 'stok', saring: ['rentang', 'item'],     akses: 'REVIEW', lebar: true },
  { kode: 'STOK_RUSAK',    menu: 'stok', saring: ['rentang'],             akses: 'REVIEW', lebar: true },
  /* Opname */
  { kode: 'OPN_GUDANG',    menu: 'opname', saring: ['rentang', 'item'], akses: 'OPNAME', lebar: true },
  { kode: 'OPN_SELISIH',   menu: 'opname', saring: ['rentang'],         akses: 'OPNAME' },
  { kode: 'OPN_PRODUKSI',  menu: 'opname', saring: ['rentang'],         akses: 'OPNAME', lebar: true },
  /* Beli */
  { kode: 'BELI_TERIMA',   menu: 'beli', saring: ['rentang', 'supplier', 'item'],     akses: 'REVIEW', lebar: true },
  { kode: 'BELI_SUPPLIER', menu: 'beli', saring: ['rentang'],                          akses: 'REVIEW' },
  { kode: 'BELI_PO',       menu: 'beli', saring: ['rentang', 'supplier', 'statusDok'], akses: 'REVIEW', lebar: true },
  { kode: 'BELI_RETUR',    menu: 'beli', saring: ['rentang', 'supplier'],             akses: 'REVIEW' },
  /* Jual */
  { kode: 'JUAL_KIRIM',    menu: 'jual', saring: ['rentang', 'customer', 'item'],     akses: 'REVIEW', lebar: true },
  { kode: 'JUAL_CUSTOMER', menu: 'jual', saring: ['rentang'],                          akses: 'REVIEW' },
  { kode: 'JUAL_ITEM',     menu: 'jual', saring: ['rentang'],                          akses: 'REVIEW' },
  { kode: 'JUAL_SO',       menu: 'jual', saring: ['rentang', 'customer', 'statusDok'], akses: 'REVIEW', lebar: true },
  { kode: 'JUAL_RETUR',    menu: 'jual', saring: ['rentang', 'customer'],             akses: 'REVIEW' },
  /* Daur ulang */
  { kode: 'DAUR_BATCH',    menu: 'daur', saring: ['rentang'], akses: 'REVIEW', lebar: true },
  { kode: 'DAUR_BERJALAN', menu: 'daur', saring: [],          akses: 'REVIEW' },
  /* Laba bulan · Nilai stok · Perlu beli */
  { kode: 'LABA_BULAN',    menu: 'bulanan',  saring: ['bulan'],                akses: 'HPP' },
  { kode: 'LABA_TAHUN',    menu: 'bulanan',  saring: ['tahun'],                akses: 'HPP', lebar: true },
  { kode: 'NILAI_STOK',    menu: 'nilai',    saring: ['tanggal', 'kategori'],  akses: 'HPP' },
  { kode: 'PERLU_BELI',    menu: 'prediksi', saring: [],                       akses: 'REVIEW', lebar: true }
];

var JUDUL_LAP = {
  PROD_SHIFT: 'REKAP LAPORAN SHIFT', PROD_HARIAN: 'PRODUKSI PER HARI', PROD_OPERATOR: 'HASIL PER OPERATOR', PROD_BAHAN: 'PEMAKAIAN BAHAN BAKU',
  PROD_KUALITAS: 'HASIL PER KUALITAS', PROD_SUSUT: 'PRODUKSI, BS & SUSUT BULANAN',
  STOK_POSISI: 'POSISI STOK', STOK_MUTASI: 'MUTASI STOK', STOK_KARTU: 'KARTU STOK', STOK_RUSAK: 'BARANG RUSAK',
  OPN_GUDANG: 'HASIL STOCK OPNAME GUDANG', OPN_SELISIH: 'SELISIH OPNAME PER BARANG', OPN_PRODUKSI: 'OPNAME PRODUKSI',
  BELI_TERIMA: 'REKAP BARANG MASUK', BELI_SUPPLIER: 'BARANG MASUK PER SUPPLIER', BELI_PO: 'DAFTAR PO & SISA', BELI_RETUR: 'RETUR KE SUPPLIER',
  JUAL_KIRIM: 'REKAP BARANG KELUAR', JUAL_CUSTOMER: 'BARANG KELUAR PER CUSTOMER', JUAL_ITEM: 'BARANG KELUAR PER BARANG', JUAL_SO: 'DAFTAR SO & SISA KIRIM', JUAL_RETUR: 'RETUR DARI CUSTOMER',
  DAUR_BATCH: 'REKAP DAUR ULANG (CHASSEN)', DAUR_BERJALAN: 'BS YANG MASIH DI CHASSEN',
  LABA_BULAN: 'LAPORAN LABA KOTOR', LABA_TAHUN: 'LABA KOTOR PER BULAN', NILAI_STOK: 'NILAI PERSEDIAAN', PERLU_BELI: 'PERKIRAAN KEBUTUHAN BAHAN'
};
var NAMA_BULAN_LAP = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
var GRUP_STOK_LAP = [['BAHAN_BAKU', 'Bahan baku'], ['ROLL', 'Roll'], ['BARANG_JADI', 'Barang jadi'], ['SCRAP', 'BS']];

function aksesLap_(u, a) {
  if (!u || !bolehReview_(u)) return false;
  if (a === 'HPP') return bolehLihatHpp_(u);
  if (a === 'OPNAME') return bolehModul_(u, MODUL.MANAJEMEN);
  return true;
}
/** Daftar laporan yang boleh dibuka akun ini, per tab. */
function katalogLaporan(ident) { return katalogUntuk_(penggunaSaatIni_(ident)); }
function katalogUntuk_(u) {
  return KATALOG_LAP.filter(function (k) { return aksesLap_(u, k.akses); })
    .map(function (k) { return { kode: k.kode, menu: k.menu, saring: k.saring.slice(), lebar: !!k.lebar }; });
}
function cariKatalogLap_(u, kode) {
  var k = KATALOG_LAP.filter(function (x) { return x.kode === String(kode || '').toUpperCase(); })[0];
  if (!k) throw new Error('Laporan tidak dikenal: ' + kode);
  if (!aksesLap_(u, k.akses)) throw new Error(k.akses === 'HPP' ? 'Laporan ini hanya untuk Manager / Direktur / Admin.' : k.akses === 'OPNAME' ? 'Laporan opname hanya untuk akun dengan akses Manajemen.' : 'Laporan hanya untuk Supervisor / Admin.');
  return k;
}
/** p = { kode, dari, sampai, bulan, tahun, tanggal, shift, kategori, item, pihak, status } */
function laporanMenu(ident, p) {
  var u = penggunaSaatIni_(ident);
  p = p || {};
  return susunLaporanMenu_(cariKatalogLap_(u, p.kode), p, u, ident);
}
function susunLaporanMenu_(k, p, u, ident) {
  var d = BANGUN_LAP_[k.kode](p, u, ident);
  d.kode = k.kode; d.menu = k.menu; d.lebar = !!k.lebar; d.judul = JUDUL_LAP[k.kode];
  d.ringkas = d.ringkas || []; d.tabel = d.tabel || []; d.catatan = d.catatan || [];
  d.saring = d.saring || { teks: '' };
  return d;
}
/** Simpan laporan sebagai dokumen ber-token (/dok/<token>: halaman cetak / PDF, bisa dikirim lewat WA). */
function buatLaporanMenu(p, ident) {
  var u = penggunaSaatIni_(ident);
  p = p || {};
  var k = cariKatalogLap_(u, p.kode), data = susunLaporanMenu_(k, p, u, ident);
  var hariIni = tglStr_(new Date());
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_(SHEET.DOKUMEN);
  try {
    var id = buatId_('LAP'), token = tokenDokumen_();
    var nomor = 'LAP/' + k.kode + '/' + hariIni.replace(/-/g, '') + '/' + id.slice(-3);
    var snap = { jenis: 'LAPORAN', laporan: 'UMUM', judul: data.judul, nomor: nomor, tanggal: hariIni, perusahaan: infoPerusahaan_(), data: data,
                 dibuatOleh: u.nama, waktu: Utilities.formatDate(new Date(), APP.zona, 'yyyy-MM-dd HH:mm') };
    tambah_(SHEET.DOKUMEN, { ID: id, Jenis: 'LAPORAN', Nomor: nomor, Ref: k.kode, Tanggal: hariIni, Waktu: new Date(), Dibuat_Oleh: penandaPencatat_(u), Nama_Pembuat: u.nama,
                             Token: token, Data_JSON: JSON.stringify(snap), Status: 'AKTIF', Log_Edit: '' });
    catatLog_('LAPORAN_MENU', id, nomor);
    return { ok: true, id: id, nomor: nomor, token: token, judul: data.judul };
  } finally { lock.releaseLock(); }
}

/* ================= bantu ================= */

function tglIndo_(s) {
  s = String(s || '').slice(0, 10); if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
  return Number(s.slice(8, 10)) + ' ' + NAMA_BULAN_LAP[Number(s.slice(5, 7)) - 1] + ' ' + s.slice(0, 4);
}
function bulanIndo_(b) { b = String(b || ''); return NAMA_BULAN_LAP[Number(b.slice(5, 7)) - 1] + ' ' + b.slice(0, 4); }
function subRentang_(rt) { return tglIndo_(rt.dari) + ' sampai ' + tglIndo_(rt.sampai); }
function diRentang_(t, rt) { t = String(t || '').slice(0, 10); return t >= rt.dari && t <= rt.sampai; }
function hariSebelum_(s) { var d = new Date(String(s).slice(0, 10) + 'T12:00:00'); d.setDate(d.getDate() - 1); return tglStr_(d); }
function bulanLap_(p) { return /^\d{4}-\d{2}$/.test(String(p.bulan || '')) ? String(p.bulan) : tglStr_(new Date()).slice(0, 7); }
function tanggalLap_(p) {
  var hariIni = tglStr_(new Date()), t = /^\d{4}-\d{2}-\d{2}$/.test(String(p.tanggal || '')) ? String(p.tanggal) : hariIni;
  if (t > hariIni) throw new Error('Tanggal tidak boleh di masa depan.');
  return t;
}
function kol_(spec) { return spec.map(function (c) { var s = c.split('|'); return { label: s[0], fmt: s[1] || 'teks' }; }); }
function tabelLap_(judul, spec, baris, total) { return { judul: judul || '', kolom: kol_(spec), baris: baris, total: total || null }; }
function jml_(baris, i) { var s = 0; baris.forEach(function (r) { s += angka_(r[i]); }); return bulat_(s, 2); }
function pctLap_(a, b) { return b > 0 ? bulat_(a / b * 100, 1) : 0; }
function grupKatLap_(k) { return k === KATEGORI_ITEM.ROLL ? 'ROLL' : (k === KATEGORI_ITEM.BARANG_JADI || k === KATEGORI_ITEM.KEDUANYA) ? 'BARANG_JADI' : k === 'SCRAP' ? 'SCRAP' : 'BAHAN_BAKU'; }
function namaGrupLap_(g) { var x = GRUP_STOK_LAP.filter(function (y) { return y[0] === g; })[0]; return x ? x[1] : g; }
function teksSaring_(bagian) { return { teks: bagian.filter(Boolean).join(' · ') }; }
function urutTeks_(o) { return Object.keys(o).filter(Boolean).sort(function (a, b) { return a.localeCompare(b); }); }
function statusDokLap_(p) { return { BELUM: 'BELUM', SEBAGIAN: 'SEBAGIAN', SELESAI: 'SELESAI' }[String(p.status || '').toUpperCase()] || ''; }
var NAMA_STATUS_DOK = { BELUM: 'belum sama sekali', SEBAGIAN: 'baru sebagian', SELESAI: 'sudah lengkap' };

/* ================= pembangun laporan ================= */
var BANGUN_LAP_ = {};

/* ---------- Produksi ---------- */
function shiftDalam_(rt, shift) {
  var a = shiftAktif_(), out = [];
  Object.keys(a).forEach(function (id) { var r = a[id]; if (diRentang_(r.Tanggal, rt) && (!shift || String(r.Shift) === shift)) out.push(r); });
  return out.sort(function (x, y) { return String(x.Tanggal).localeCompare(String(y.Tanggal)) || String(x.Shift).localeCompare(String(y.Shift)); });
}
BANGUN_LAP_.PROD_SHIFT = function (p) {
  var rt = rentangKas_(p), sh = DAFTAR_SHIFT.indexOf(String(p.shift || '')) >= 0 ? String(p.shift) : '';
  var rows = shiftDalam_(rt, sh).map(function (r) {
    return [r.Tanggal, 'Shift ' + r.Shift, r.Operator_Blowing || '-', angka_(r.Total_Ambil_Kg), angka_(r.Total_Roll_Kg), angka_(r.Total_BS_Blowing_Kg),
            r.Operator_Cutting || '-', angka_(r.Total_Roll_Pakai_Kg), angka_(r.Total_Polybag_Kg), angka_(r.Total_BS_Cutting_Kg)];
  });
  var masuk = jml_(rows, 3), bs = bulat_(jml_(rows, 5) + jml_(rows, 9), 2);
  return { sub: subRentang_(rt), saring: teksSaring_([sh ? 'Shift ' + sh + ' (' + JAM_SHIFT[sh] + ')' : '']),
    ringkas: [{ label: 'Jumlah shift', nilai: rows.length, fmt: 'n' }, { label: 'Bahan masuk blowing', nilai: masuk, fmt: 'kg' },
              { label: 'Polybag jadi', nilai: jml_(rows, 8), fmt: 'kg' }, { label: 'BS (% bahan masuk)', nilai: pctLap_(bs, masuk), fmt: 'pct' }],
    tabel: [tabelLap_('', ['Tanggal|tgl', 'Shift', 'Operator blowing', 'Bahan masuk|kg', 'Roll|kg', 'BS blowing|kg', 'Operator cutting', 'Roll dipakai|kg', 'Polybag|kg', 'BS cutting|kg'],
                      rows, ['Total', '', '', masuk, jml_(rows, 4), jml_(rows, 5), '', jml_(rows, 7), jml_(rows, 8), jml_(rows, 9)])],
    catatan: ['Semua angka dalam kg, dari laporan shift yang tidak dibatalkan.'] };
};
BANGUN_LAP_.PROD_HARIAN = function (p) {
  var rt = rentangKas_(p), per = {};
  shiftDalam_(rt, '').forEach(function (r) {
    var x = per[r.Tanggal] || (per[r.Tanggal] = [r.Tanggal, 0, 0, 0, 0, 0, 0]);
    x[1]++; x[2] += angka_(r.Total_Ambil_Kg); x[3] += angka_(r.Total_Roll_Kg); x[4] += angka_(r.Total_Roll_Pakai_Kg); x[5] += angka_(r.Total_Polybag_Kg);
    x[6] += angka_(r.Total_BS_Blowing_Kg) + angka_(r.Total_BS_Cutting_Kg);
  });
  var rows = Object.keys(per).sort().map(function (t) { var x = per[t]; return [x[0], x[1], bulat_(x[2], 2), bulat_(x[3], 2), bulat_(x[4], 2), bulat_(x[5], 2), bulat_(x[6], 2), pctLap_(x[6], x[2])]; });
  var masuk = jml_(rows, 2), bs = jml_(rows, 6);
  return { sub: subRentang_(rt),
    ringkas: [{ label: 'Hari produksi', nilai: rows.length, fmt: 'n' }, { label: 'Polybag jadi', nilai: jml_(rows, 5), fmt: 'kg' },
              { label: 'Rata-rata polybag per hari', nilai: rows.length ? bulat_(jml_(rows, 5) / rows.length, 1) : 0, fmt: 'kg' }, { label: 'BS (% bahan masuk)', nilai: pctLap_(bs, masuk), fmt: 'pct' }],
    tabel: [tabelLap_('', ['Tanggal|tgl', 'Shift|n', 'Bahan masuk|kg', 'Roll|kg', 'Roll dipakai|kg', 'Polybag|kg', 'BS|kg', 'BS %|pct'],
                      rows, ['Total', jml_(rows, 1), masuk, jml_(rows, 3), jml_(rows, 4), jml_(rows, 5), bs, pctLap_(bs, masuk)])] };
};
BANGUN_LAP_.PROD_OPERATOR = function (p) {
  var rt = rentangKas_(p), b = {}, c = {};
  shiftDalam_(rt, '').forEach(function (r) {
    var ob = r.Operator_Blowing || '(kosong)', oc = r.Operator_Cutting || '(kosong)';
    var x = b[ob] || (b[ob] = [ob, 0, 0, 0, 0]); x[1]++; x[2] += angka_(r.Total_Ambil_Kg); x[3] += angka_(r.Total_Roll_Kg); x[4] += angka_(r.Total_BS_Blowing_Kg);
    var y = c[oc] || (c[oc] = [oc, 0, 0, 0, 0]); y[1]++; y[2] += angka_(r.Total_Roll_Pakai_Kg); y[3] += angka_(r.Total_Polybag_Kg); y[4] += angka_(r.Total_BS_Cutting_Kg);
  });
  var bentuk = function (m) { return Object.keys(m).map(function (k) { var x = m[k]; return [x[0], x[1], bulat_(x[2], 2), bulat_(x[3], 2), bulat_(x[4], 2), pctLap_(x[4], x[2])]; }).sort(function (a, z) { return z[3] - a[3]; }); };
  var rb = bentuk(b), rc = bentuk(c);
  return { sub: subRentang_(rt),
    tabel: [tabelLap_('Blowing', ['Operator', 'Shift|n', 'Bahan masuk|kg', 'Roll|kg', 'BS|kg', 'BS % dari bahan|pct'], rb, ['Total', jml_(rb, 1), jml_(rb, 2), jml_(rb, 3), jml_(rb, 4), pctLap_(jml_(rb, 4), jml_(rb, 2))]),
            tabelLap_('Cutting', ['Operator', 'Shift|n', 'Roll dipakai|kg', 'Polybag|kg', 'BS|kg', 'BS % dari roll|pct'], rc, ['Total', jml_(rc, 1), jml_(rc, 2), jml_(rc, 3), jml_(rc, 4), pctLap_(jml_(rc, 4), jml_(rc, 2))])] };
};
function detailShiftDalam_(rt) {
  var a = shiftAktif_(), out = [];
  baca_(SHEET.SHIFT_DETAIL).forEach(function (d) { var s = a[d.ID_Shift]; if (s && diRentang_(s.Tanggal, rt)) out.push(d); });
  return out;
}
BANGUN_LAP_.PROD_BAHAN = function (p) {
  var rt = rentangKas_(p), per = {}, peta = petaItem_();
  detailShiftDalam_(rt).forEach(function (d) {
    if (d.Jenis !== JENIS_SHIFT.AMBIL) return;
    var x = per[d.Kode_Item] || (per[d.Kode_Item] = { nama: peta[d.Kode_Item] ? peta[d.Kode_Item].nama : (d.Nama_Item || d.Kode_Item), kg: 0, shift: {} });
    x.kg += angka_(d.Qty_Kg); x.shift[d.ID_Shift] = 1;
  });
  var tot = 0; Object.keys(per).forEach(function (k) { tot += per[k].kg; });
  var rows = Object.keys(per).map(function (k) { var x = per[k]; return [x.nama, k, Object.keys(x.shift).length, bulat_(x.kg, 2), pctLap_(x.kg, tot)]; }).sort(function (a, b) { return b[3] - a[3]; });
  return { sub: subRentang_(rt), ringkas: [{ label: 'Total bahan diambil blowing', nilai: bulat_(tot, 2), fmt: 'kg' }],
    tabel: [tabelLap_('', ['Bahan', 'Kode', 'Dipakai di shift|n', 'Kg|kg', 'Porsi|pct'], rows, ['Total', '', '', bulat_(tot, 2), rows.length ? 100 : 0])] };
};
BANGUN_LAP_.PROD_KUALITAS = function (p) {
  var rt = rentangKas_(p), per = {}, urut = [KUALITAS.KW, KUALITAS.SUPER, KUALITAS.SUPER_PLUS, ''];
  detailShiftDalam_(rt).forEach(function (d) {
    if (d.Jenis !== JENIS_SHIFT.HASIL && d.Jenis !== JENIS_SHIFT.BS) return;
    var q = String(d.Kualitas || ''), x = per[q] || (per[q] = [0, 0, 0, 0]);
    var i = d.Jenis === JENIS_SHIFT.HASIL ? (d.Mesin === MESIN.BLOWING ? 0 : 1) : (d.Mesin === MESIN.BLOWING ? 2 : 3);
    x[i] += angka_(d.Qty_Kg);
  });
  var rows = urut.filter(function (q) { return per[q]; }).map(function (q) {
    var x = per[q]; return [q ? NAMA_KUALITAS[q] || q : 'BS campur (tanpa kualitas)', bulat_(x[0], 2), bulat_(x[1], 2), bulat_(x[2], 2), bulat_(x[3], 2)];
  });
  return { sub: subRentang_(rt), tabel: [tabelLap_('', ['Kualitas', 'Roll hasil blowing|kg', 'Polybag hasil cutting|kg', 'BS blowing|kg', 'BS cutting|kg'], rows,
                                                     ['Total', jml_(rows, 1), jml_(rows, 2), jml_(rows, 3), jml_(rows, 4)])] };
};
BANGUN_LAP_.PROD_SUSUT = function (p) {
  var bulan = bulanLap_(p), lb = laporanBulanan_(bulan), s = lb.susut, pr = lb.produksi;
  var rows = [
    ['Bahan masuk produksi (biji, pigmen, antifoam)', pr.masukProduksiKg, ''], ['Roll hasil blowing', pr.rollKg, ''], ['Roll dipakai cutting', pr.rollPakaiKg, ''],
    ['Perubahan stok roll', lb.rollPerubahanKg, ''], ['Polybag jadi', pr.hasilJadiKg, pctLap_(pr.hasilJadiKg, pr.masukProduksiKg)],
    ['BS blowing (% dari bahan masuk)', s.bsBlowingKg, s.bsBlowingPersen], ['BS cutting (% dari roll dipakai)', s.bsCuttingKg, s.bsCuttingPersen],
    ['BS total — didaur ulang (% dari bahan masuk)', s.bsKg, s.bsPersen]
  ];
  var rows2 = [
    ['Hilang di produksi (bahan masuk − polybag − BS − perubahan roll)', s.produksiKg, s.produksiPersen],
    ['Susut daur ulang chassen (BS dikirim − biji kembali; % dari BS dikirim)', s.daurKg, s.daurPersen],
    ['Total susut — tidak bisa dipakai lagi (% dari bahan masuk)', s.totalKg, s.persen]
  ];
  return { sub: bulanIndo_(bulan),
    ringkas: [{ label: 'Laporan shift', nilai: pr.shift, fmt: 'n' }, { label: 'Polybag jadi', nilai: pr.hasilJadiKg, fmt: 'kg' },
              { label: 'BS (% bahan masuk)', nilai: s.bsPersen, fmt: 'pct' }, { label: 'Susut (% bahan masuk)', nilai: s.persen, fmt: 'pct' }],
    tabel: [tabelLap_('Produksi & BS', ['Uraian', 'Kg|kg', '%|pct'], rows, null), tabelLap_('Susut', ['Uraian', 'Kg|kg', '%|pct'], rows2, null)],
    catatan: ['Selisih stock opname bulan ini bukan susut: minus ' + kgTeks_(s.opnameMinusKg) + ' kg, plus ' + kgTeks_(s.opnamePlusKg) + ' kg (' + s.sesiOpname + ' sesi).',
              'BS didaur ulang lewat chassen, jadi dilaporkan terpisah dari susut.'] };
};

/* ---------- Stok ---------- */
function stokAdaGerak_(s) { return s.awal || s.beli || s.retur || s.jual || s.returCust || s.dipakai || s.dihasilkan || s.daurKirim || s.daurHasil || s.opname || s.rusak; }
function kategoriLap_(p) { return GRUP_STOK_LAP.some(function (g) { return g[0] === p.kategori; }) ? String(p.kategori) : ''; }
BANGUN_LAP_.STOK_POSISI = function (p) {
  var t = tanggalLap_(p), hariIni = tglStr_(new Date()), kat = kategoriLap_(p);
  var stok = hitungStokSemua_(t === hariIni ? '' : t), grup = {};
  Object.keys(stok).forEach(function (k) {
    var s = stok[k]; if (!stokAdaGerak_(s) && Math.abs(s.gbj) < 0.0005) return;
    var g = grupKatLap_(s.kategori); if (kat && g !== kat) return;
    (grup[g] = grup[g] || []).push([s.nama, k, bulat_(s.gbj, 2), s.gbj < -0.0005 ? 'stok minus' : '']);
  });
  var tabel = [], ringkas = [];
  GRUP_STOK_LAP.forEach(function (g) {
    var rows = grup[g[0]]; if (!rows) return;
    rows.sort(function (a, b) { return b[2] - a[2]; });
    tabel.push(tabelLap_(g[1], ['Barang', 'Kode', 'Stok|kg', 'Keterangan'], rows, ['Total ' + g[1].toLowerCase(), '', jml_(rows, 2), '']));
    ringkas.push({ label: g[1], nilai: jml_(rows, 2), fmt: 'kg' });
  });
  return { sub: 'Posisi akhir hari ' + tglIndo_(t), saring: teksSaring_([kat ? namaGrupLap_(kat) + ' saja' : '']), ringkas: ringkas, tabel: tabel };
};
BANGUN_LAP_.STOK_MUTASI = function (p) {
  var rt = rentangKas_(p), kat = kategoriLap_(p), a = hitungStokSemua_(hariSebelum_(rt.dari)), b = hitungStokSemua_(rt.sampai), grup = {};
  var f = ['beli', 'dihasilkan', 'daurHasil', 'returCust', 'jual', 'dipakai', 'daurKirim', 'retur', 'rusak', 'opname'];
  Object.keys(b).forEach(function (k) {
    var x = b[k], y = a[k] || {}, d = {};
    f.forEach(function (n) { d[n] = bulat_(angka_(x[n]) - angka_(y[n]), 2); });
    var awal = bulat_(angka_(y.gbj !== undefined ? y.gbj : x.awal), 2), akhir = bulat_(x.gbj, 2);
    if (!awal && !akhir && !f.some(function (n) { return d[n]; })) return;
    var g = grupKatLap_(x.kategori); if (kat && g !== kat) return;
    (grup[g] = grup[g] || []).push([x.nama, awal, d.beli, d.dihasilkan, d.daurHasil, d.returCust, d.jual, d.dipakai, d.daurKirim, d.retur, d.rusak, d.opname, akhir]);
  });
  var spec = ['Barang', 'Awal|kg', 'Beli|kg', 'Hasil produksi|kg', 'Dari chassen|kg', 'Retur customer|kg', 'Dijual|kg', 'Dipakai produksi|kg', 'Ke chassen|kg', 'Retur supplier|kg', 'Rusak|kg', 'Opname ±|kg', 'Akhir|kg'];
  var tabel = [];
  GRUP_STOK_LAP.forEach(function (g) {
    var rows = grup[g[0]]; if (!rows) return;
    rows.sort(function (x, z) { return x[0].localeCompare(z[0]); });
    var tot = ['Total']; for (var i = 1; i < spec.length; i++) tot.push(jml_(rows, i));
    tabel.push(tabelLap_(g[1], spec, rows, tot));
  });
  return { sub: subRentang_(rt), saring: teksSaring_([kat ? namaGrupLap_(kat) + ' saja' : '']), tabel: tabel,
    catatan: ['Akhir = awal + beli + hasil produksi + dari chassen + retur customer − dijual − dipakai produksi − ke chassen − retur supplier − rusak ± opname.'] };
};
BANGUN_LAP_.STOK_KARTU = function (p) {
  var rt = rentangKas_(p), kode = String(p.item || '').trim(), peta = petaItem_();
  if (!kode) throw new Error('Pilih barangnya dulu untuk kartu stok.');
  var awalPos = hitungStokSemua_(hariSebelum_(rt.dari))[kode], akhirPos = hitungStokSemua_(rt.sampai)[kode];
  if (!awalPos && !akhirPos && !peta[kode]) throw new Error('Barang ' + kode + ' tidak ditemukan.');
  var gerak = [];
  var tambah = function (t, w, jenis, ref, ket, q) { if (diRentang_(t, rt) && q) gerak.push({ t: String(t).slice(0, 10), w: String(w || ''), jenis: jenis, ref: ref || '', ket: ket || '', q: q }); };
  var poById = {}, soById = {};
  baca_(SHEET.PO).forEach(function (r) { poById[r.ID] = r.No_PO; }); baca_(SHEET.SO).forEach(function (r) { soById[r.ID] = r.No_SO; });
  baca_(SHEET.PENERIMAAN).forEach(function (r) {
    if (r.Kode_Item !== kode || !dihitung_(r)) return;
    var retur = r.Jenis === JENIS_PENERIMAAN.RETUR, q = angka_(r.Qty_Kg);
    tambah(r.Tanggal, r.Waktu, retur ? 'Retur ke supplier' : 'Beli', [r.No_Surat_Jalan, poById[r.ID_PO]].filter(Boolean).join(' · '), r.Supplier, retur ? -q : q);
  });
  baca_(SHEET.PENGIRIMAN).forEach(function (r) {
    if (r.Kode_Item !== kode || !dihitung_(r)) return;
    var retur = r.Jenis === JENIS_PENGIRIMAN.RETUR_MASUK, q = angka_(r.Qty_Kg);
    tambah(r.Tanggal, r.Waktu, retur ? 'Retur dari customer' : 'Dijual', [r.No_Surat_Jalan, soById[r.ID_SO]].filter(Boolean).join(' · '), r.Customer, retur ? q : -q);
  });
  var sa = shiftAktif_(), NJ = { AMBIL: 'Diambil blowing', PAKAI_ROLL: 'Dipakai cutting', HASIL: 'Hasil produksi', BS: 'BS produksi' };
  baca_(SHEET.SHIFT_DETAIL).forEach(function (d) {
    var s = sa[d.ID_Shift]; if (d.Kode_Item !== kode || !s) return;
    var q = angka_(d.Qty_Kg), keluar = d.Jenis === JENIS_SHIFT.AMBIL || d.Jenis === JENIS_SHIFT.PAKAI_ROLL;
    tambah(s.Tanggal, s.Waktu, NJ[d.Jenis] || d.Jenis, 'Shift ' + s.Shift, d.Mesin === MESIN.BLOWING ? 'Blowing' : 'Cutting', keluar ? -q : q);
  });
  var daur = {}; baca_(SHEET.DAUR).forEach(function (r) { if (r.Status !== STATUS_DAUR.DIBATALKAN) daur[r.ID] = r; });
  baca_(SHEET.DAUR_DETAIL).forEach(function (d) {
    var r = daur[d.ID_Daur]; if (d.Kode_Item !== kode || !r) return;
    var q = angka_(d.Qty_Kg);
    if (d.Jenis === JENIS_DAUR_DETAIL.SCRAP) tambah(r.Tanggal, r.Waktu_Kirim, 'Ke chassen', r.No_Surat_Jalan, r.Vendor, -q);
    else tambah(r.Tanggal_Terima || r.Tanggal, r.Waktu_Terima, 'Dari chassen', r.No_Surat_Jalan, r.Vendor, q);
  });
  baca_(SHEET.KERUSAKAN).forEach(function (r) { if (r.Kode_Item === kode && r.Status === STATUS_TRANSFER.DISETUJUI) tambah(r.Tanggal, r.Waktu, 'Rusak', '', r.Penyebab, -angka_(r.Qty_Kg)); });
  baca_(SHEET.OPNAME).forEach(function (r) { if (r.Kode_Item === kode) tambah(r.Tanggal, r.Waktu, 'Stock opname', '', 'fisik ' + kgTeks_(r.Stok_Fisik) + ' kg', angka_(r.Selisih)); });
  gerak.sort(function (a, b) { return a.t.localeCompare(b.t) || a.w.localeCompare(b.w); });
  var saldo = bulat_(awalPos ? awalPos.gbj : (peta[kode] ? angka_(peta[kode].awal) : 0), 2), awal = saldo, masuk = 0, keluar = 0;
  var rows = [[rt.dari, 'Saldo awal', '', '', '', '', saldo]].concat(gerak.map(function (g) {
    saldo = bulat_(saldo + g.q, 2); if (g.q > 0) masuk += g.q; else keluar -= g.q;
    return [g.t, g.jenis, g.ref, g.ket, g.q > 0 ? bulat_(g.q, 2) : '', g.q < 0 ? bulat_(-g.q, 2) : '', saldo];
  }));
  var nama = peta[kode] ? peta[kode].nama : (akhirPos ? akhirPos.nama : kode);
  return { sub: subRentang_(rt), saring: teksSaring_([nama + ' (' + kode + ')']),
    ringkas: [{ label: 'Saldo awal', nilai: awal, fmt: 'kg' }, { label: 'Masuk', nilai: bulat_(masuk, 2), fmt: 'kg' }, { label: 'Keluar', nilai: bulat_(keluar, 2), fmt: 'kg' }, { label: 'Saldo akhir', nilai: saldo, fmt: 'kg' }],
    tabel: [tabelLap_(nama, ['Tanggal|tgl', 'Kejadian', 'Nomor', 'Keterangan', 'Masuk|kg', 'Keluar|kg', 'Saldo|kg'], rows, ['Total', '', '', '', bulat_(masuk, 2), bulat_(keluar, 2), saldo])] };
};
BANGUN_LAP_.STOK_RUSAK = function (p, u) {
  var rt = rentangKas_(p), uang = bolehLihatHpp_(u), NS = { MENUNGGU: 'menunggu', DISETUJUI: 'disetujui', DIBATALKAN: 'dibatalkan', DITANDAI: 'ditandai' };
  var rows = baca_(SHEET.KERUSAKAN).filter(function (r) { return diRentang_(r.Tanggal, rt); }).sort(function (a, b) { return String(a.Tanggal).localeCompare(String(b.Tanggal)); }).map(function (r) {
    var x = [r.Tanggal, r.Nama_Item || r.Kode_Item, angka_(r.Qty_Kg), r.Penyebab || '', r.Lokasi || '', NS[r.Status] || r.Status, r.Nama_Pencatat || ''];
    if (uang) x.push(r.Status === STATUS_TRANSFER.DISETUJUI ? angka_(r.Nilai_Kerugian) : '');
    return x;
  });
  var setuju = rows.filter(function (r) { return r[5] === 'disetujui'; });
  var spec = ['Tanggal|tgl', 'Barang', 'Kg|kg', 'Penyebab', 'Lokasi', 'Status', 'Dicatat oleh'];
  if (uang) spec.push('Nilai kerugian|rp');
  var tot = ['Total disetujui', '', jml_(setuju, 2), '', '', '', '']; if (uang) tot.push(jml_(setuju, 7));
  return { sub: subRentang_(rt), ringkas: [{ label: 'Laporan rusak', nilai: rows.length, fmt: 'n' }, { label: 'Disetujui (mengurangi stok)', nilai: jml_(setuju, 2), fmt: 'kg' }],
    tabel: [tabelLap_('', spec, rows, tot)], catatan: ['Hanya laporan yang disetujui mengurangi stok.'] };
};

/* ---------- Opname ---------- */
BANGUN_LAP_.OPN_GUDANG = function (p) {
  var rt = rentangKas_(p), kode = String(p.item || '').trim(), peta = petaItem_(), sesi = {};
  var rows = baca_(SHEET.OPNAME).filter(function (r) { return diRentang_(r.Tanggal, rt) && (!kode || r.Kode_Item === kode); })
    .sort(function (a, b) { return String(a.Tanggal).localeCompare(String(b.Tanggal)) || String(a.Nama_Item).localeCompare(String(b.Nama_Item)); })
    .map(function (r) { sesi[r.ID_Sesi || r.ID] = 1; return [r.Tanggal, r.Nama_Item || r.Kode_Item, angka_(r.Stok_Sistem), angka_(r.Stok_Fisik), angka_(r.Selisih), r.Catatan || '', r.Nama_Pencatat || '']; });
  var plus = 0, minus = 0; rows.forEach(function (r) { if (r[4] > 0) plus += r[4]; else minus -= r[4]; });
  return { sub: subRentang_(rt), saring: teksSaring_([kode ? (peta[kode] ? peta[kode].nama : kode) : '']),
    ringkas: [{ label: 'Sesi hitung', nilai: Object.keys(sesi).length, fmt: 'n' }, { label: 'Barang dihitung', nilai: rows.length, fmt: 'n' },
              { label: 'Selisih plus', nilai: bulat_(plus, 2), fmt: 'kg' }, { label: 'Selisih minus', nilai: bulat_(minus, 2), fmt: 'kg' }],
    tabel: [tabelLap_('', ['Tanggal|tgl', 'Barang', 'Stok sistem|kg', 'Fisik|kg', 'Selisih|kg', 'Catatan', 'Dihitung oleh'], rows, ['Total', '', jml_(rows, 2), jml_(rows, 3), jml_(rows, 4), '', ''])],
    catatan: ['Selisih = fisik − sistem; dipakai sebagai penyesuaian stok pada tanggal itu.'] };
};
BANGUN_LAP_.OPN_SELISIH = function (p) {
  var rt = rentangKas_(p), per = {};
  baca_(SHEET.OPNAME).forEach(function (r) {
    if (!diRentang_(r.Tanggal, rt)) return;
    var x = per[r.Kode_Item] || (per[r.Kode_Item] = [r.Nama_Item || r.Kode_Item, 0, 0, 0, 0]);
    var s = angka_(r.Selisih); x[1]++; if (s > 0) x[2] += s; else x[3] -= s; x[4] += s;
  });
  var rows = Object.keys(per).map(function (k) { var x = per[k]; return [x[0], x[1], bulat_(x[2], 2), bulat_(x[3], 2), bulat_(x[4], 2)]; }).sort(function (a, b) { return a[4] - b[4]; });
  return { sub: subRentang_(rt), tabel: [tabelLap_('', ['Barang', 'Kali dihitung|n', 'Plus|kg', 'Minus|kg', 'Bersih|kg'], rows, ['Total', jml_(rows, 1), jml_(rows, 2), jml_(rows, 3), jml_(rows, 4)])] };
};
BANGUN_LAP_.OPN_PRODUKSI = function (p) {
  var rt = rentangKas_(p);
  var rows = baca_(SHEET.OPNAME_PROD).filter(function (r) { return r.Status !== STATUS_OPNAME_PROD.DIBATALKAN && diRentang_(r.Tanggal, rt); })
    .sort(function (a, b) { return String(a.Tanggal).localeCompare(String(b.Tanggal)); })
    .map(function (r) { return [r.Tanggal, r.Bulan ? bulanIndo_(r.Bulan) : '', angka_(r.Polybag_Kg), angka_(r.BS_Kg), angka_(r.Biji_Produksi_Kg), angka_(r.Roll_Kg), angka_(r.WIP_Mesin_Kg), angka_(r.Total_Hitung_Kg), r.Catatan || '', r.Nama_Pencatat || '']; });
  return { sub: subRentang_(rt),
    tabel: [tabelLap_('', ['Tanggal|tgl', 'Bulan', 'Polybag|kg', 'BS|kg', 'Biji di produksi|kg', 'Roll|kg', 'Isi mesin|kg', 'Total|kg', 'Catatan', 'Dihitung oleh'], rows, null)],
    catatan: ['Hitungan fisik di area produksi oleh manager.'] };
};

/* ---------- Beli & Jual (kg, tanpa rupiah — nilai ada di tab Keuangan) ---------- */
function barisTerima_(rt, jenis) {
  var poById = {}; baca_(SHEET.PO).forEach(function (r) { poById[r.ID] = r.No_PO; });
  return baca_(SHEET.PENERIMAAN).filter(function (r) { return r.Jenis === jenis && dihitung_(r) && diRentang_(r.Tanggal, rt); })
    .map(function (r) { r._po = poById[r.ID_PO] || ''; return r; })
    .sort(function (a, b) { return String(a.Tanggal).localeCompare(String(b.Tanggal)) || String(a.Waktu).localeCompare(String(b.Waktu)); });
}
function barisKirim_(rt, jenis) {
  var soById = {}; baca_(SHEET.SO).forEach(function (r) { soById[r.ID] = r.No_SO; });
  return baca_(SHEET.PENGIRIMAN).filter(function (r) { return r.Jenis === jenis && dihitung_(r) && diRentang_(r.Tanggal, rt); })
    .map(function (r) { r._so = soById[r.ID_SO] || ''; return r; })
    .sort(function (a, b) { return String(a.Tanggal).localeCompare(String(b.Tanggal)) || String(a.Waktu).localeCompare(String(b.Waktu)); });
}
function saringNama_(rows, kolom, pihak) { var ps = {}; rows.forEach(function (r) { ps[String(r[kolom] || '')] = 1; }); return { list: urutTeks_(ps), rows: pihak ? rows.filter(function (r) { return String(r[kolom] || '') === pihak; }) : rows }; }
BANGUN_LAP_.BELI_TERIMA = function (p) {
  var rt = rentangKas_(p), pihak = String(p.pihak || '').trim(), kode = String(p.item || '').trim(), peta = petaItem_();
  var s = saringNama_(barisTerima_(rt, JENIS_PENERIMAAN.MASUK), 'Supplier', pihak);
  var rows = s.rows.filter(function (r) { return !kode || r.Kode_Item === kode; })
    .map(function (r) { return [r.Tanggal, r.Supplier, r.No_Surat_Jalan || '-', r._po || '-', r.Nama_Item || r.Kode_Item, angka_(r.Qty_Kg), r.Catatan_QC || '']; });
  return { sub: subRentang_(rt), saring: teksSaring_([pihak, kode ? (peta[kode] ? peta[kode].nama : kode) : '']), pihakList: s.list,
    ringkas: [{ label: 'Penerimaan', nilai: rows.length, fmt: 'n' }, { label: 'Total masuk', nilai: jml_(rows, 5), fmt: 'kg' }],
    tabel: [tabelLap_('', ['Tanggal|tgl', 'Supplier', 'No. surat jalan', 'No. PO', 'Barang', 'Kg|kg', 'Catatan QC'], rows, ['Total', '', '', '', '', jml_(rows, 5), ''])] };
};
BANGUN_LAP_.BELI_SUPPLIER = function (p) {
  var rt = rentangKas_(p), per = {};
  var sel = function (n) { return per[n] || (per[n] = [n, {}, 0, 0]); };
  barisTerima_(rt, JENIS_PENERIMAAN.MASUK).forEach(function (r) { var x = sel(r.Supplier || '(tanpa supplier)'); x[1][r.Tanggal + '|' + (r.No_Surat_Jalan || r.ID)] = 1; x[2] += angka_(r.Qty_Kg); });
  barisTerima_(rt, JENIS_PENERIMAAN.RETUR).forEach(function (r) { sel(r.Supplier || '(tanpa supplier)')[3] += angka_(r.Qty_Kg); });
  var rows = Object.keys(per).map(function (k) { var x = per[k]; return [x[0], Object.keys(x[1]).length, bulat_(x[2], 2), bulat_(x[3], 2), bulat_(x[2] - x[3], 2)]; }).sort(function (a, b) { return b[4] - a[4]; });
  return { sub: subRentang_(rt), tabel: [tabelLap_('', ['Supplier', 'Kali kirim|n', 'Masuk|kg', 'Retur|kg', 'Bersih|kg'], rows, ['Total', jml_(rows, 1), jml_(rows, 2), jml_(rows, 3), jml_(rows, 4)])] };
};
function daftarDokLap_(p, po) {
  var rt = rentangKas_(p), pihak = String(p.pihak || '').trim(), st = statusDokLap_(p), hariIni = tglStr_(new Date()), ps = {};
  var rows = baca_(po ? SHEET.PO : SHEET.SO).filter(function (r) { return r.Status !== STATUS_PO.DIBATALKAN && diRentang_(r.Tanggal, rt); })
    .map(function (r) {
      var nama = String(po ? r.Supplier : r.Customer || ''); ps[nama] = 1;
      var qty = angka_(r.Qty_Kg), jalan = angka_(po ? r.Qty_Diterima_Kg : r.Qty_Dikirim_Kg), sisa = Math.max(0, bulat_(qty - jalan, 2));
      var status = jalan <= 0 ? 'BELUM' : sisa > 0.0005 ? 'SEBAGIAN' : 'SELESAI', rencana = String((po ? r.Perkiraan_Datang : r.Tanggal_Kirim) || '');
      return { nama: nama, status: status, x: [po ? r.No_PO : r.No_SO, r.Tanggal, nama, r.Nama_Item || r.Kode_Item, qty, jalan, sisa, rencana,
                                             status === 'SELESAI' ? 'lengkap' : (rencana && rencana < hariIni ? 'lewat jadwal' : (status === 'SEBAGIAN' ? 'sebagian' : 'belum'))] };
    }).filter(function (o) { return (!pihak || o.nama === pihak) && (!st || o.status === st); })
    .sort(function (a, b) { return String(a.x[1]).localeCompare(String(b.x[1])) || String(a.x[0]).localeCompare(String(b.x[0])); }).map(function (o) { return o.x; });
  var lewat = rows.filter(function (r) { return r[8] === 'lewat jadwal'; }).length;
  return { sub: subRentang_(rt) + ' (tanggal ' + (po ? 'PO' : 'SO') + ')', pihakList: urutTeks_(ps), saring: teksSaring_([pihak, st ? (po ? 'diterima ' : 'dikirim ') + NAMA_STATUS_DOK[st] : '']),
    ringkas: [{ label: 'Baris ' + (po ? 'PO' : 'SO'), nilai: rows.length, fmt: 'n' }, { label: 'Dipesan', nilai: jml_(rows, 4), fmt: 'kg' },
              { label: po ? 'Belum diterima' : 'Belum dikirim', nilai: jml_(rows, 6), fmt: 'kg' }, { label: 'Lewat jadwal', nilai: lewat, fmt: 'n' }],
    tabel: [tabelLap_('', [po ? 'No. PO' : 'No. SO', 'Tanggal|tgl', po ? 'Supplier' : 'Customer', 'Barang', 'Dipesan|kg', po ? 'Diterima|kg' : 'Dikirim|kg', 'Sisa|kg', po ? 'Perkiraan datang|tgl' : 'Jadwal kirim|tgl', 'Keterangan'],
                      rows, ['Total', '', '', '', jml_(rows, 4), jml_(rows, 5), jml_(rows, 6), '', ''])] };
}
BANGUN_LAP_.BELI_PO = function (p) { return daftarDokLap_(p, true); };
BANGUN_LAP_.BELI_RETUR = function (p) {
  var rt = rentangKas_(p), pihak = String(p.pihak || '').trim(), s = saringNama_(barisTerima_(rt, JENIS_PENERIMAAN.RETUR), 'Supplier', pihak);
  var rows = s.rows.map(function (r) { return [r.Tanggal, r.Supplier, r.No_Surat_Jalan || '-', r.Nama_Item || r.Kode_Item, angka_(r.Qty_Kg), r.Catatan || r.Catatan_QC || '']; });
  return { sub: subRentang_(rt), pihakList: s.list, saring: teksSaring_([pihak]),
    tabel: [tabelLap_('', ['Tanggal|tgl', 'Supplier', 'No. surat jalan', 'Barang', 'Kg|kg', 'Catatan'], rows, ['Total', '', '', '', jml_(rows, 4), ''])] };
};
BANGUN_LAP_.JUAL_KIRIM = function (p) {
  var rt = rentangKas_(p), pihak = String(p.pihak || '').trim(), kode = String(p.item || '').trim(), peta = petaItem_();
  var s = saringNama_(barisKirim_(rt, JENIS_PENGIRIMAN.KELUAR), 'Customer', pihak);
  var rows = s.rows.filter(function (r) { return !kode || r.Kode_Item === kode; })
    .map(function (r) { return [r.Tanggal, r.Customer, r.No_Surat_Jalan || '-', r._so || '-', r.Nama_Item || r.Kode_Item, angka_(r.Qty_Kg)]; });
  var sj = {}; rows.forEach(function (r) { sj[r[0] + '|' + r[2]] = 1; });
  return { sub: subRentang_(rt), pihakList: s.list, saring: teksSaring_([pihak, kode ? (peta[kode] ? peta[kode].nama : kode) : '']),
    ringkas: [{ label: 'Surat jalan', nilai: Object.keys(sj).length, fmt: 'n' }, { label: 'Total keluar', nilai: jml_(rows, 5), fmt: 'kg' }],
    tabel: [tabelLap_('', ['Tanggal|tgl', 'Customer', 'No. surat jalan', 'No. SO', 'Barang', 'Kg|kg'], rows, ['Total', '', '', '', '', jml_(rows, 5)])],
    catatan: ['Nilai rupiahnya ada di Laporan → Keuangan → Rekap penjualan.'] };
};
BANGUN_LAP_.JUAL_CUSTOMER = function (p) {
  var rt = rentangKas_(p), per = {};
  var sel = function (n) { return per[n] || (per[n] = [n, {}, 0, 0]); };
  barisKirim_(rt, JENIS_PENGIRIMAN.KELUAR).forEach(function (r) { var x = sel(r.Customer || '(tanpa customer)'); x[1][r.Tanggal + '|' + (r.No_Surat_Jalan || r.ID)] = 1; x[2] += angka_(r.Qty_Kg); });
  barisKirim_(rt, JENIS_PENGIRIMAN.RETUR_MASUK).forEach(function (r) { sel(r.Customer || '(tanpa customer)')[3] += angka_(r.Qty_Kg); });
  var rows = Object.keys(per).map(function (k) { var x = per[k]; return [x[0], Object.keys(x[1]).length, bulat_(x[2], 2), bulat_(x[3], 2), bulat_(x[2] - x[3], 2)]; }).sort(function (a, b) { return b[4] - a[4]; });
  return { sub: subRentang_(rt), tabel: [tabelLap_('', ['Customer', 'Surat jalan|n', 'Keluar|kg', 'Retur|kg', 'Bersih|kg'], rows, ['Total', jml_(rows, 1), jml_(rows, 2), jml_(rows, 3), jml_(rows, 4)])] };
};
BANGUN_LAP_.JUAL_ITEM = function (p) {
  var rt = rentangKas_(p), per = {};
  var sel = function (r) { return per[r.Kode_Item] || (per[r.Kode_Item] = [r.Nama_Item || r.Kode_Item, 0, 0]); };
  barisKirim_(rt, JENIS_PENGIRIMAN.KELUAR).forEach(function (r) { sel(r)[1] += angka_(r.Qty_Kg); });
  barisKirim_(rt, JENIS_PENGIRIMAN.RETUR_MASUK).forEach(function (r) { sel(r)[2] += angka_(r.Qty_Kg); });
  var tot = 0; Object.keys(per).forEach(function (k) { tot += per[k][1]; });
  var rows = Object.keys(per).map(function (k) { var x = per[k]; return [x[0], bulat_(x[1], 2), bulat_(x[2], 2), bulat_(x[1] - x[2], 2), pctLap_(x[1], tot)]; }).sort(function (a, b) { return b[1] - a[1]; });
  return { sub: subRentang_(rt), tabel: [tabelLap_('', ['Barang', 'Keluar|kg', 'Retur|kg', 'Bersih|kg', 'Porsi|pct'], rows, ['Total', jml_(rows, 1), jml_(rows, 2), jml_(rows, 3), rows.length ? 100 : 0])] };
};
BANGUN_LAP_.JUAL_SO = function (p) { return daftarDokLap_(p, false); };
BANGUN_LAP_.JUAL_RETUR = function (p) {
  var rt = rentangKas_(p), pihak = String(p.pihak || '').trim(), s = saringNama_(barisKirim_(rt, JENIS_PENGIRIMAN.RETUR_MASUK), 'Customer', pihak);
  var rows = s.rows.map(function (r) { return [r.Tanggal, r.Customer, r.No_Surat_Jalan || '-', r.Nama_Item || r.Kode_Item, angka_(r.Qty_Kg), r.Catatan || '']; });
  return { sub: subRentang_(rt), pihakList: s.list, saring: teksSaring_([pihak]),
    tabel: [tabelLap_('', ['Tanggal|tgl', 'Customer', 'No. surat jalan', 'Barang', 'Kg|kg', 'Catatan'], rows, ['Total', '', '', '', jml_(rows, 4), ''])] };
};

/* ---------- Daur ulang ---------- */
BANGUN_LAP_.DAUR_BATCH = function (p, u) {
  var rt = rentangKas_(p), uang = bolehLihatHpp_(u);
  var rows = baca_(SHEET.DAUR).filter(function (r) { return r.Status !== STATUS_DAUR.DIBATALKAN && diRentang_(r.Tanggal, rt); })
    .sort(function (a, b) { return String(a.Tanggal).localeCompare(String(b.Tanggal)); }).map(function (r) {
      var selesai = r.Status === STATUS_DAUR.SELESAI, hasil = angka_(r.Total_Hasil_Kg);
      var x = [r.Tanggal, r.Vendor || '-', r.No_Surat_Jalan || '-', angka_(r.Total_Scrap_Kg), selesai ? (r.Tanggal_Terima || '') : '', selesai ? hasil : '',
               selesai ? angka_(r.Susut_Kg) : '', selesai ? angka_(r.Susut_Persen) : '', selesai ? 'selesai' : 'masih di chassen'];
      if (uang) x.push(selesai ? angka_(r.Biaya_Jasa) : '', selesai && hasil > 0 ? bulat_(angka_(r.Biaya_Jasa) / hasil, 0) : '');
      return x;
    });
  var selesai = rows.filter(function (r) { return r[8] === 'selesai'; }), kirim = jml_(selesai, 3), balik = jml_(selesai, 5);
  var spec = ['Tanggal kirim|tgl', 'Chassen', 'No. surat jalan', 'BS dikirim|kg', 'Tanggal terima|tgl', 'Biji kembali|kg', 'Susut|kg', 'Susut %|pct', 'Status'];
  var tot = ['Total', '', '', jml_(rows, 3), '', balik, jml_(rows, 6), pctLap_(kirim - balik, kirim), ''];
  if (uang) { spec.push('Biaya jasa|rp', 'Jasa per kg|rp'); tot.push(jml_(rows, 9), balik > 0 ? bulat_(jml_(rows, 9) / balik, 0) : ''); }
  return { sub: subRentang_(rt) + ' (tanggal kirim)',
    ringkas: [{ label: 'Batch', nilai: rows.length, fmt: 'n' }, { label: 'BS dikirim', nilai: jml_(rows, 3), fmt: 'kg' }, { label: 'Biji kembali', nilai: balik, fmt: 'kg' },
              { label: 'Susut (batch selesai)', nilai: pctLap_(kirim - balik, kirim), fmt: 'pct' }],
    tabel: [tabelLap_('', spec, rows, tot)] };
};
BANGUN_LAP_.DAUR_BERJALAN = function () {
  var hariIni = tglStr_(new Date());
  var rows = baca_(SHEET.DAUR).filter(function (r) { return r.Status === STATUS_DAUR.BERJALAN; }).sort(function (a, b) { return String(a.Tanggal).localeCompare(String(b.Tanggal)); })
    .map(function (r) { return [r.Tanggal, r.Vendor || '-', r.No_Surat_Jalan || '-', angka_(r.Total_Scrap_Kg), Math.max(0, Math.round((new Date(hariIni + 'T12:00:00') - new Date(String(r.Tanggal).slice(0, 10) + 'T12:00:00')) / 864e5))]; });
  return { sub: 'Posisi ' + tglIndo_(hariIni), ringkas: [{ label: 'Batch belum kembali', nilai: rows.length, fmt: 'n' }, { label: 'BS di chassen', nilai: jml_(rows, 3), fmt: 'kg' }],
    tabel: [tabelLap_('', ['Tanggal kirim|tgl', 'Chassen', 'No. surat jalan', 'BS dikirim|kg', 'Sudah berapa hari|n'], rows, ['Total', '', '', jml_(rows, 3), ''])] };
};

/* ---------- Laba bulan · Nilai stok · Perlu beli ---------- */
BANGUN_LAP_.LABA_BULAN = function (p) {
  var bulan = bulanLap_(p), lb = laporanBulanan_(bulan), t = petaTutup_()[bulan], tutup = !!t && t.Status === STATUS_TUTUP.DITUTUP;
  var rows = [
    ['Nilai stok awal bulan', lb.stokAwalKg, lb.nilaiStokAwal], ['+ Pembelian', lb.pembelianKg, lb.pembelian], ['− Retur ke supplier', lb.returSupplierKg, -lb.returSupplier],
    ['+ Jasa chassen', '', lb.jasaChassen], ['+ Biaya proses', '', lb.biayaProses], ['− Nilai stok akhir bulan', lb.stokAkhirKg, -lb.nilaiStokAkhir],
    ['= Harga pokok penjualan (COGS)', '', lb.cogs]
  ];
  var rows2 = [['Penjualan (harga SO)', lb.penjualanKg, lb.penjualan], ['− COGS', '', -lb.cogs], ['= Laba kotor', '', lb.labaKotor]];
  return { sub: bulanIndo_(bulan) + (tutup ? ' · sudah tutup bulan' : ' · belum tutup bulan'),
    ringkas: [{ label: 'Penjualan', nilai: lb.penjualan, fmt: 'rp' }, { label: 'COGS', nilai: lb.cogs, fmt: 'rp' }, { label: 'Laba kotor', nilai: lb.labaKotor, fmt: 'rp' }, { label: 'Margin', nilai: lb.marginPersen, fmt: 'pct' }],
    tabel: [tabelLap_('Harga pokok penjualan', ['Uraian', 'Kg|kg', 'Rp|rp'], rows, null), tabelLap_('Laba kotor', ['Uraian', 'Kg|kg', 'Rp|rp'], rows2, null),
            tabelLap_('Lain-lain', ['Uraian', 'Kg|kg', 'Rp|rp'], [['Barang rusak (sudah masuk COGS)', lb.rusak.kg, lb.rusak.nilai], ['Total susut (tidak bisa dipakai lagi)', lb.susut.totalKg, ''],
                                                             ['Penjualan tanpa SO (tanpa harga)', lb.penjualanTanpaSoKg, '']], null)],
    catatan: ['COGS = stok awal + pembelian − retur + jasa chassen + biaya proses − stok akhir (harga rata-rata). PPN tidak dihitung; overhead selain biaya proses belum masuk.'] };
};
BANGUN_LAP_.LABA_TAHUN = function (p) {
  var th = /^\d{4}$/.test(String(p.tahun || '')) ? String(p.tahun) : tglStr_(new Date()).slice(0, 4), bulanIni = tglStr_(new Date()).slice(0, 7), rows = [];
  for (var i = 1; i <= 12; i++) {
    var b = th + '-' + (i < 10 ? '0' : '') + i; if (b > bulanIni) break;
    var lb = laporanBulanan_(b);
    if (!lb.penjualan && !lb.cogs && !lb.pembelian && !lb.nilaiStokAkhir) continue;
    rows.push([NAMA_BULAN_LAP[i - 1], lb.penjualanKg, lb.penjualan, lb.cogs, lb.labaKotor, lb.marginPersen, lb.susut.persen]);
  }
  var jual = jml_(rows, 2), laba = jml_(rows, 4);
  return { sub: 'Tahun ' + th, ringkas: [{ label: 'Penjualan', nilai: jual, fmt: 'rp' }, { label: 'Laba kotor', nilai: laba, fmt: 'rp' }, { label: 'Margin', nilai: pctLap_(laba, jual), fmt: 'pct' }],
    tabel: [tabelLap_('', ['Bulan', 'Terjual|kg', 'Penjualan|rp', 'COGS|rp', 'Laba kotor|rp', 'Margin|pct', 'Susut|pct'], rows, ['Total', jml_(rows, 1), jual, jml_(rows, 3), laba, pctLap_(laba, jual), ''])],
    catatan: ['Bulan berjalan dihitung sampai hari ini (belum tutup bulan).'] };
};
BANGUN_LAP_.NILAI_STOK = function (p) {
  var t = tanggalLap_(p), hariIni = tglStr_(new Date()), kat = kategoriLap_(p), peta = petaItem_();
  var pos = (t === hariIni ? hitungRata_() : hitungRata_(t)).pos, grup = {};
  Object.keys(pos).forEach(function (k) {
    var x = pos[k]; if (Math.abs(x.stok) <= 0.0001) return;
    var g = grupKatLap_(peta[k] ? peta[k].kategori : ''); if (kat && g !== kat) return;
    (grup[g] = grup[g] || []).push([peta[k] ? peta[k].nama : k, bulat_(x.stok, 2), bulat_(x.rata, 0), bulat_(x.nilaiBersih, 0)]);
  });
  var tabel = [], ringkas = [], total = 0;
  GRUP_STOK_LAP.forEach(function (g) {
    var rows = grup[g[0]]; if (!rows) return;
    rows.sort(function (a, b) { return b[3] - a[3]; });
    tabel.push(tabelLap_(g[1], ['Barang', 'Stok|kg', 'HPP rata-rata per kg|rp', 'Nilai|rp'], rows, ['Total ' + g[1].toLowerCase(), jml_(rows, 1), '', jml_(rows, 3)]));
    ringkas.push({ label: g[1], nilai: jml_(rows, 3), fmt: 'rp' }); total += jml_(rows, 3);
  });
  ringkas.unshift({ label: 'Total nilai persediaan', nilai: bulat_(total, 0), fmt: 'rp' });
  return { sub: 'Posisi akhir hari ' + tglIndo_(t), saring: teksSaring_([kat ? namaGrupLap_(kat) + ' saja' : '']), ringkas: ringkas, tabel: tabel,
    catatan: ['Metode harga rata-rata. Stok minus ditampilkan apa adanya dan mengurangi total.'] };
};
BANGUN_LAP_.PERLU_BELI = function (p, u, ident) {
  var NS = { PERLU_BELI: 'perlu beli', PO_JALAN: 'PO sudah jalan', AMAN: 'aman', TIDAK_DIPAKAI: 'tidak dipakai 30 hari' };
  var rows = prediksiBeli(ident, 30).map(function (x) { return [x.nama, x.stok, x.rataHari, x.sisaHari === null ? '' : x.sisaHari, x.poSisa, x.poEta || '', x.saranBeli, NS[x.status] || x.status]; });
  return { sub: 'Posisi ' + tglIndo_(tglStr_(new Date())) + ' · pemakaian 30 hari terakhir',
    ringkas: [{ label: 'Perlu beli', nilai: rows.filter(function (r) { return r[7] === 'perlu beli'; }).length, fmt: 'n' }],
    tabel: [tabelLap_('', ['Bahan', 'Stok|kg', 'Pemakaian per hari|kg', 'Cukup untuk (hari)|n', 'Sisa PO|kg', 'PO datang|tgl', 'Saran beli|kg', 'Status'], rows, null)],
    catatan: ['Saran beli = pemakaian per hari × (lead time + 14 hari) − stok − sisa PO.'] };
};
