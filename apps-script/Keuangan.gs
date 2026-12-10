/**********************************************************************
 * IPC — Keuangan.gs (v13.6): uang masuk & keluar
 *
 * Satu sheet `Kas`, satu baris per pembayaran:
 *   Jenis SO   → uang MASUK dari customer untuk satu nomor SO (DP, cicilan, pelunasan — boleh sebelum barang dikirim)
 *   Jenis PO   → uang KELUAR ke supplier untuk satu nomor PO
 *   Jenis LAIN → pendapatan / pengeluaran lain di luar SO & PO (dicatat Yansen, tanpa persetujuan — hanya untuk laporan)
 * Bukti transfer (foto) selalu opsional. Batal = Status DIBATALKAN + alasan, tidak pernah dihapus.
 * Pembayaran TIDAK mengubah stok, HPP, atau laba bulanan (laba tetap dihitung saat barang dikirim).
 * Metode SALDO_AWAL = tanda "sudah lunas sebelum fitur ini dipakai" — tidak ikut laporan arus kas.
 *
 * Akses: mencatat / mengubah / laporan keuangan = modul KEUANGAN. Melihat status bayar di kartu SO / PO =
 * KEUANGAN atau modul SO / PO-nya. STAF tidak pernah menerima angka apa pun dari file ini.
 **********************************************************************/

var ARAH_KAS   = { MASUK: 'MASUK', KELUAR: 'KELUAR' };
var JENIS_KAS  = { SO: 'SO', PO: 'PO', LAIN: 'LAIN' };
var STATUS_KAS = { AKTIF: 'AKTIF', DIBATALKAN: 'DIBATALKAN' };
var METODE_KAS = ['TRANSFER', 'TUNAI', 'GIRO'];
var METODE_SALDO_AWAL = 'SALDO_AWAL';
var KAS_MUNDUR_HARI = 400;   // tanggal pembayaran boleh dimundurkan lebih jauh dari transaksi stok (tidak menyentuh bulan tertutup)

function bolehKeuangan_(u) { return !!u && bolehReview_(u) && bolehModul_(u, MODUL.KEUANGAN); }
function wajibKeuangan_(u) { if (!bolehKeuangan_(u)) throw new Error('Hanya akun dengan akses Keuangan yang bisa mencatat / melihat pembayaran ini.'); }
/** Boleh melihat status bayar di kartu SO / PO: Keuangan, atau manager dengan modul SO / PO-nya. */
function bolehLihatBayar_(u, jenis) {
  if (!u || !bolehReview_(u)) return false;
  return bolehModul_(u, MODUL.KEUANGAN) || bolehModul_(u, jenis === JENIS_KAS.PO ? MODUL.PO : MODUL.SO);
}

function tglKas_(s) {
  var hariIni = tglStr_(new Date());
  s = String(s || '').trim();
  if (!s) return hariIni;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error('Format tanggal harus YYYY-MM-DD.');
  if (s > hariIni) throw new Error('Tanggal pembayaran tidak boleh di masa depan.');
  var batas = new Date(); batas.setDate(batas.getDate() - KAS_MUNDUR_HARI);
  if (s < tglStr_(batas)) throw new Error('Tanggal pembayaran terlalu lama (maks ' + KAS_MUNDUR_HARI + ' hari ke belakang).');
  return s;
}
function jumlahKas_(v) {
  var n = bulat_(angka_(v), 0);
  if (!(n > 0)) throw new Error('Jumlah uang harus lebih dari 0.');
  if (n > 1e12) throw new Error('Jumlah uang terlalu besar — cek lagi angkanya.');
  return n;
}
function metodeKas_(v) {
  v = String(v || '').toUpperCase().trim();
  return METODE_KAS.indexOf(v) >= 0 ? v : 'TRANSFER';
}
function daftarKategoriKas_(arah) {
  var teks = getSetting_(arah === ARAH_KAS.MASUK ? 'KAS_KATEGORI_MASUK' : 'KAS_KATEGORI_KELUAR');
  return String(teks || '').split(/[;\n]+/).map(function (s) { return s.trim(); }).filter(Boolean);
}
function stempelKas_(u, teks) { return Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': ' + teks; }
function rpTeks_(n) { return 'Rp ' + String(Math.round(angka_(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

/* ================= ringkasan per nomor SO / PO ================= */

/** { no: { nilai, nilaiJalan, kg, kgJalan, pihak, tanggal, rencana, jatuhTempo, topHari, topDari, aktif, pembuat } } — hanya baris yang tidak dibatalkan. */
function petaDokKas_(jenis) {
  var po = jenis === JENIS_KAS.PO, peta = {};
  baca_(po ? SHEET.PO : SHEET.SO).forEach(function (r) {
    var no = String(po ? r.No_PO : r.No_SO || '');
    if (!no) return;
    var x = peta[no];
    if (!x) x = peta[no] = { no: no, nilai: 0, nilaiJalan: 0, kg: 0, kgJalan: 0, pihak: String(po ? r.Supplier : r.Customer || ''), tanggal: r.Tanggal || '',
                             rencana: (po ? r.Perkiraan_Datang : r.Tanggal_Kirim) || '', jatuhTempo: '', topHari: 0, topDari: 'KIRIM', aktif: false, pembuat: r.Nama_Pembuat || '', ids: [] };
    if (r.Status === STATUS_PO.DIBATALKAN) return;
    var qty = angka_(r.Qty_Kg), jalan = angka_(po ? r.Qty_Diterima_Kg : r.Qty_Dikirim_Kg), harga = angka_(r.Harga_Per_Kg);
    x.aktif = true; x.ids.push(r.ID);
    x.kg += qty; x.kgJalan += jalan; x.nilai += qty * harga; x.nilaiJalan += jalan * harga;
    if (!x.jatuhTempo || String(r.Jatuh_Tempo || '') > x.jatuhTempo) x.jatuhTempo = String(r.Jatuh_Tempo || '');
    x.topHari = angka_(r.TOP_Hari); x.topDari = topDariValid_(r.TOP_Dari);
    if (!x.rencana) x.rencana = (po ? r.Perkiraan_Datang : r.Tanggal_Kirim) || '';
  });
  Object.keys(peta).forEach(function (no) { var x = peta[no]; x.nilai = bulat_(x.nilai, 0); x.nilaiJalan = bulat_(x.nilaiJalan, 0); x.kg = bulat_(x.kg, 3); x.kgJalan = bulat_(x.kgJalan, 3); });
  return peta;
}
/** { ref: { dibayar, baris: [row Kas aktif] } } untuk satu jenis (SO / PO). */
function petaBayar_(jenis) {
  var peta = {};
  baca_(SHEET.KAS).forEach(function (r) {
    if (r.Jenis !== jenis || r.Status === STATUS_KAS.DIBATALKAN) return;
    var ref = String(r.Ref || ''); if (!ref) return;
    var x = peta[ref] || (peta[ref] = { dibayar: 0, baris: [] });
    x.dibayar += angka_(r.Jumlah); x.baris.push(r);
  });
  return peta;
}
/** Status bayar satu SO / PO. BELUM · SEBAGIAN (DP / cicilan) · LUNAS · LEBIH · TANPA (nilai 0). */
function infoBayar_(x, pb, hariIni) {
  var dibayar = bulat_(pb ? pb.dibayar : 0, 0), nilai = x.nilai, status;
  if (!(nilai > 0)) status = dibayar > 0 ? 'LEBIH' : 'TANPA';
  else if (!(dibayar > 0)) status = 'BELUM';
  else if (dibayar + 0.5 < nilai) status = 'SEBAGIAN';
  else status = dibayar > nilai + 0.5 ? 'LEBIH' : 'LUNAS';
  var sisa = Math.max(0, bulat_(nilai - dibayar, 0));
  var tagihan = Math.max(0, bulat_(x.nilaiJalan - dibayar, 0));       // piutang / hutang: barang sudah jalan, uang belum
  var muka = Math.max(0, bulat_(dibayar - x.nilaiJalan, 0));         // uang muka: uang sudah, barang belum
  var berjalan = x.topDari === 'DOKUMEN' || x.kgJalan > 0;           // tempo dari tanggal kirim baru berjalan sesudah barang jalan
  var lewat = sisa > 0 && berjalan && !!x.jatuhTempo && x.jatuhTempo < hariIni;
  return { nilai: nilai, nilaiJalan: x.nilaiJalan, dibayar: dibayar, sisa: sisa, tagihan: tagihan, uangMuka: muka, status: status,
           lewatTempo: lewat, jatuhTempo: x.jatuhTempo, kali: pb ? pb.baris.length : 0 };
}
/** Dipakai daftarSo / daftarPo: { no: infoBayar } — null kalau pengguna tidak boleh melihat. */
function petaInfoBayar_(u, jenis) {
  if (!bolehLihatBayar_(u, jenis)) return null;
  var dok = petaDokKas_(jenis), pb = petaBayar_(jenis), hariIni = tglStr_(new Date()), out = {};
  Object.keys(dok).forEach(function (no) { out[no] = infoBayar_(dok[no], pb[no], hariIni); });
  return out;
}
function ringkasKas_(r) {
  return { id: r.ID, tanggal: r.Tanggal || '', arah: r.Arah, jenis: r.Jenis, ref: r.Ref || '', pihak: r.Pihak || '', kategori: r.Kategori || '',
           jumlah: angka_(r.Jumlah), metode: r.Metode || '', keterangan: r.Keterangan || '', foto: r.Foto_URL || '', status: r.Status,
           pencatat: r.Nama_Pencatat || '', waktu: r.Waktu ? jam_(r.Waktu) : '', alasan: r.Catatan_Tinjau || '', logEdit: r.Log_Edit || '',
           saldoAwal: r.Metode === METODE_SALDO_AWAL };
}

/* ================= tulis ================= */

/**
 * p = { jenis:'SO'|'PO'|'LAIN', ref (No_SO / No_PO), arah (LAIN: MASUK|KELUAR), tanggal, jumlah, metode, kategori (LAIN), pihak (LAIN, opsional),
 *       keterangan, foto (dataURL, opsional), izinkanLebih }
 */
function simpanKas(p, ident) {
  var u = penggunaSaatIni_(ident);
  wajibKeuangan_(u);
  p = p || {};
  var jenis = JENIS_KAS[String(p.jenis || '').toUpperCase()];
  if (!jenis) throw new Error('Jenis pembayaran tidak dikenal.');
  var tanggal = tglKas_(p.tanggal), jumlah = jumlahKas_(p.jumlah), metode = metodeKas_(p.metode);
  var ket = String(p.keterangan || '').trim().slice(0, 300);
  if (p.foto && String(p.foto).indexOf('data:image') !== 0) throw new Error('Bukti harus berupa foto.');
  var arah, ref = '', pihak = '', kategori = '';
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    if (jenis === JENIS_KAS.LAIN) {
      arah = String(p.arah || '').toUpperCase() === ARAH_KAS.MASUK ? ARAH_KAS.MASUK : ARAH_KAS.KELUAR;
      kategori = String(p.kategori || '').trim().slice(0, 60);
      if (!kategori) throw new Error('Kategori belum dipilih.');
      pihak = String(p.pihak || '').trim().slice(0, 120);
    } else {
      arah = jenis === JENIS_KAS.SO ? ARAH_KAS.MASUK : ARAH_KAS.KELUAR;
      ref = String(p.ref || '').trim();
      var x = petaDokKas_(jenis)[ref];
      if (!x) throw new Error((jenis === JENIS_KAS.SO ? 'SO ' : 'PO ') + (ref || '(kosong)') + ' tidak ditemukan.');
      if (!x.aktif) throw new Error((jenis === JENIS_KAS.SO ? 'SO ' : 'PO ') + ref + ' sudah dibatalkan — pembayaran tidak bisa dicatat.');
      pihak = x.pihak;
      var info = infoBayar_(x, petaBayar_(jenis)[ref], tglStr_(new Date()));
      if (jumlah > info.sisa + 0.5 && !p.izinkanLebih) {
        var e = new Error('Jumlah ' + rpTeks_(jumlah) + ' lebih besar dari sisa yang belum dibayar (' + rpTeks_(info.sisa) + ').');
        throw e;
      }
    }
    var foto = p.foto ? unggahFoto_(p.foto, 'KAS') : { url: '', id: '' };
    var id = buatId_('KAS');
    tambah_(SHEET.KAS, { ID: id, Waktu: new Date(), Tanggal: tanggal, Arah: arah, Jenis: jenis, Ref: ref, Pihak: pihak, Kategori: kategori, Jumlah: jumlah,
                         Metode: metode, Keterangan: ket, Foto_URL: foto.url || '', Foto_ID: foto.id || '', Status: STATUS_KAS.AKTIF,
                         Dicatat_Oleh: penandaPencatat_(u), Nama_Pencatat: u.nama, Catatan_Tinjau: '', Log_Edit: '' });
    catatLog_('KAS_SIMPAN', id, [arah, jenis, ref || kategori, pihak, jumlah, tanggal].join(' | '));
    var hasil = { ok: true, id: id, jumlah: jumlah, arah: arah, jenis: jenis, ref: ref, fotoGagal: !!(p.foto && !foto.url) };
    if (ref) hasil.bayar = infoBayar_(petaDokKas_(jenis)[ref], petaBayar_(jenis)[ref], tglStr_(new Date()));
    return hasil;
  } finally { lock.releaseLock(); }
}

/** perubahan = { tanggal, jumlah, metode, kategori, pihak, keterangan } — hanya yang dikirim yang diubah. */
function ubahKas(id, perubahan, ident) {
  var u = penggunaSaatIni_(ident);
  wajibKeuangan_(u);
  perubahan = perubahan || {};
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var r = cariEntri_(SHEET.KAS, id);
    if (r.Status === STATUS_KAS.DIBATALKAN) throw new Error('Pembayaran ini sudah dibatalkan.');
    if (r.Metode === METODE_SALDO_AWAL) throw new Error('Saldo awal tidak bisa diubah — batalkan lalu catat pembayaran yang benar.');
    var ubah = {}, log = [];
    if (perubahan.tanggal !== undefined) { var tg = tglKas_(perubahan.tanggal); if (tg !== String(r.Tanggal)) { ubah.Tanggal = tg; log.push('tanggal ' + r.Tanggal + ' → ' + tg); } }
    if (perubahan.jumlah !== undefined) {
      var j = jumlahKas_(perubahan.jumlah);
      if (j !== angka_(r.Jumlah)) {
        if (r.Ref && j > angka_(r.Jumlah) && !perubahan.izinkanLebih) {
          var info = infoBayar_(petaDokKas_(r.Jenis)[r.Ref] || { nilai: 0, nilaiJalan: 0, kgJalan: 0 }, petaBayar_(r.Jenis)[r.Ref], tglStr_(new Date()));
          if (j - angka_(r.Jumlah) > info.sisa + 0.5) throw new Error('Jumlah baru melebihi sisa yang belum dibayar (' + rpTeks_(info.sisa + angka_(r.Jumlah)) + ').');
        }
        ubah.Jumlah = j; log.push('jumlah ' + rpTeks_(r.Jumlah) + ' → ' + rpTeks_(j));
      }
    }
    if (perubahan.metode !== undefined) { var m = metodeKas_(perubahan.metode); if (m !== r.Metode) { ubah.Metode = m; log.push('cara bayar ' + r.Metode + ' → ' + m); } }
    if (perubahan.keterangan !== undefined) { var k = String(perubahan.keterangan || '').trim().slice(0, 300); if (k !== String(r.Keterangan || '')) { ubah.Keterangan = k; log.push('keterangan diubah'); } }
    if (r.Jenis === JENIS_KAS.LAIN) {
      if (perubahan.kategori !== undefined) { var kt = String(perubahan.kategori || '').trim().slice(0, 60); if (!kt) throw new Error('Kategori belum dipilih.'); if (kt !== String(r.Kategori || '')) { ubah.Kategori = kt; log.push('kategori ' + r.Kategori + ' → ' + kt); } }
      if (perubahan.pihak !== undefined) { var ph = String(perubahan.pihak || '').trim().slice(0, 120); if (ph !== String(r.Pihak || '')) { ubah.Pihak = ph; log.push('nama diubah'); } }
    }
    if (!log.length) return { ok: true, berubah: false };
    ubah.Log_Edit = [r.Log_Edit, stempelKas_(u, log.join('; '))].filter(String).join('\n');
    ubahBaris_(SHEET.KAS, r._baris, ubah);
    catatLog_('KAS_UBAH', id, log.join('; '));
    return { ok: true, berubah: true };
  } finally { lock.releaseLock(); }
}

function batalkanKas(id, alasan, ident) {
  var u = penggunaSaatIni_(ident);
  wajibKeuangan_(u);
  alasan = alasanWajib_(alasan);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var r = cariEntri_(SHEET.KAS, id);
    if (r.Status === STATUS_KAS.DIBATALKAN) throw new Error('Pembayaran ini sudah dibatalkan.');
    ubahBaris_(SHEET.KAS, r._baris, { Status: STATUS_KAS.DIBATALKAN, Catatan_Tinjau: alasan, Log_Edit: [r.Log_Edit, stempelKas_(u, 'dibatalkan — ' + alasan)].filter(String).join('\n') });
    catatLog_('KAS_BATAL', id, [r.Jenis, r.Ref || r.Kategori, r.Jumlah, alasan].join(' | '));
    return { ok: true };
  } finally { lock.releaseLock(); }
}

/** Tambah / ganti foto bukti transfer. */
function fotoKas(id, foto, ident) {
  var u = penggunaSaatIni_(ident);
  wajibKeuangan_(u);
  if (!foto || String(foto).indexOf('data:image') !== 0) throw new Error('Foto belum dipilih.');
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var r = cariEntri_(SHEET.KAS, id);
    if (r.Status === STATUS_KAS.DIBATALKAN) throw new Error('Pembayaran ini sudah dibatalkan.');
    var f = unggahFoto_(foto, 'KAS');
    if (!f.url) throw new Error('Foto gagal disimpan — coba lagi.');
    var ganti = !!r.Foto_URL;
    if (ganti) hapusFotoFile_(r.Foto_ID, r.Foto_URL);
    ubahBaris_(SHEET.KAS, r._baris, { Foto_URL: f.url, Foto_ID: f.id || '', Log_Edit: [r.Log_Edit, stempelKas_(u, ganti ? 'bukti diganti' : 'bukti ditambahkan')].filter(String).join('\n') });
    return { ok: true, foto: f.url };
  } finally { lock.releaseLock(); }
}

/* ================= baca ================= */

/** f = { dari, sampai, jenis ('LAIN' | 'SO' | 'PO' | ''), arah, denganBatal } → baris terbaru dulu + total. */
function daftarKas(ident, f) {
  var u = penggunaSaatIni_(ident);
  wajibKeuangan_(u);
  f = f || {};
  var rows = baca_(SHEET.KAS).filter(function (r) {
    if (f.jenis && r.Jenis !== f.jenis) return false;
    if (f.arah && r.Arah !== f.arah) return false;
    if (f.dari && String(r.Tanggal) < f.dari) return false;
    if (f.sampai && String(r.Tanggal) > f.sampai) return false;
    if (!f.denganBatal && r.Status === STATUS_KAS.DIBATALKAN) return false;
    return true;
  }).map(ringkasKas_);
  rows.sort(function (a, b) { return String(b.tanggal).localeCompare(String(a.tanggal)) || String(b.id).localeCompare(String(a.id)); });
  var masuk = 0, keluar = 0;
  rows.forEach(function (r) { if (r.status === STATUS_KAS.DIBATALKAN || r.saldoAwal) return; if (r.arah === ARAH_KAS.MASUK) masuk += r.jumlah; else keluar += r.jumlah; });
  return { baris: rows.slice(0, 400), masuk: bulat_(masuk, 0), keluar: bulat_(keluar, 0),
           kategoriMasuk: daftarKategoriKas_(ARAH_KAS.MASUK), kategoriKeluar: daftarKategoriKas_(ARAH_KAS.KELUAR) };
}

/**
 * Perjalanan satu SO / PO: dibuat → pembayaran (boleh kapan saja) → barang dikirim / diterima.
 * Manager dengan modul SO / PO melihat; angka uang hanya ikut kalau boleh melihat pembayaran.
 */
function perjalananDok(jenis, no, ident) {
  var u = penggunaSaatIni_(ident);
  jenis = String(jenis || '').toUpperCase() === JENIS_KAS.PO ? JENIS_KAS.PO : JENIS_KAS.SO;
  if (!bolehLihatBayar_(u, jenis)) throw new Error('Akun ini tidak boleh melihat pembayaran ' + jenis + '.');
  no = String(no || '').trim();
  var x = petaDokKas_(jenis)[no];
  if (!x) throw new Error((jenis === JENIS_KAS.SO ? 'SO ' : 'PO ') + no + ' tidak ditemukan.');
  var hariIni = tglStr_(new Date()), pb = petaBayar_(jenis)[no];
  var jalan = [], idSet = {}; x.ids.forEach(function (id) { idSet[id] = 1; });
  if (jenis === JENIS_KAS.SO) {
    var grup = {};
    baca_(SHEET.PENGIRIMAN).forEach(function (r) {
      if (!idSet[r.ID_SO] || r.Jenis !== JENIS_PENGIRIMAN.KELUAR || r.Status === STATUS_TRANSFER.DIBATALKAN) return;
      var k = String(r.Tanggal) + '|' + String(r.No_Surat_Jalan || '');
      var g = grup[k] || (grup[k] = { tanggal: r.Tanggal, nomor: r.No_Surat_Jalan || '', kg: 0, foto: '', oleh: r.Nama_Pencatat || '' });
      g.kg += angka_(r.Qty_Kg); if (r.Foto_URL && !g.foto) g.foto = r.Foto_URL;
    });
    jalan = Object.keys(grup).sort().map(function (k) { grup[k].kg = bulat_(grup[k].kg, 3); return grup[k]; });
  } else {
    var grupP = {};
    baca_(SHEET.PENERIMAAN).forEach(function (r) {
      if (!idSet[r.ID_PO] || r.Jenis !== JENIS_PENERIMAAN.MASUK || r.Status === STATUS_TRANSFER.DIBATALKAN) return;
      var k = String(r.Tanggal) + '|' + String(r.No_Surat_Jalan || '');
      var g = grupP[k] || (grupP[k] = { tanggal: r.Tanggal, nomor: r.No_Surat_Jalan || '', kg: 0, foto: '', oleh: r.Nama_Pencatat || '' });
      g.kg += angka_(r.Qty_Kg); if (r.Foto_URL && !g.foto) g.foto = r.Foto_URL;
    });
    jalan = Object.keys(grupP).sort().map(function (k) { grupP[k].kg = bulat_(grupP[k].kg, 3); return grupP[k]; });
  }
  var bayar = (pb ? pb.baris : []).map(ringkasKas_).sort(function (a, b) { return String(a.tanggal).localeCompare(String(b.tanggal)) || String(a.id).localeCompare(String(b.id)); });
  /* pembayaran yang dibatalkan tetap terlihat di perjalanan (dicoret, dengan alasannya) — jejaknya tidak hilang */
  var bayarBatal = baca_(SHEET.KAS).filter(function (r) { return r.Jenis === jenis && String(r.Ref || '') === no && r.Status === STATUS_KAS.DIBATALKAN; }).map(ringkasKas_);
  var selesai = x.aktif && x.kg > 0 && x.kgJalan + 0.0005 >= x.kg;
  return { jenis: jenis, no: no, pihak: x.pihak, tanggal: x.tanggal, pembuat: x.pembuat, rencana: x.rencana, topHari: x.topHari, topDari: x.topDari,
           kg: x.kg, kgJalan: x.kgJalan, aktif: x.aktif,
           statusJalan: !x.aktif ? 'DIBATALKAN' : selesai ? 'SELESAI' : x.kgJalan > 0 ? 'SEBAGIAN' : 'BELUM',
           lewatRencana: x.aktif && !selesai && !!x.rencana && x.rencana < hariIni,
           bayar: infoBayar_(x, pb, hariIni), pembayaran: bayar, pembayaranBatal: bayarBatal, jalan: jalan, bisaBayar: bolehKeuangan_(u), hariIni: hariIni };
}

/* ================= laporan keuangan ================= */

function rentangKas_(p) {
  p = p || {};
  var hariIni = tglStr_(new Date());
  var dari = /^\d{4}-\d{2}-\d{2}$/.test(String(p.dari || '')) ? String(p.dari) : hariIni.slice(0, 8) + '01';
  var sampai = /^\d{4}-\d{2}-\d{2}$/.test(String(p.sampai || '')) ? String(p.sampai) : hariIni;
  if (dari > sampai) throw new Error('Tanggal "dari" harus sebelum tanggal "sampai".');
  return { dari: dari, sampai: sampai };
}
/** Piutang (SO) / hutang (PO) per pihak: dokumen yang barangnya sudah jalan tapi belum lunas + cicilannya; uang muka terpisah. */
function dataTagihan_(jenis) {
  var dok = petaDokKas_(jenis), pb = petaBayar_(jenis), hariIni = tglStr_(new Date());
  var perPihak = {}, muka = [], total = 0, lewat = 0, totalMuka = 0;
  Object.keys(dok).sort().forEach(function (no) {
    var x = dok[no]; if (!x.aktif) return;
    var info = infoBayar_(x, pb[no], hariIni);
    if (info.uangMuka > 0) { muka.push({ no: no, pihak: x.pihak, tanggal: x.tanggal, nilai: x.nilai, dibayar: info.dibayar, uangMuka: info.uangMuka }); totalMuka += info.uangMuka; }
    if (!(info.tagihan > 0)) return;
    var g = perPihak[x.pihak] || (perPihak[x.pihak] = { pihak: x.pihak, dok: [], total: 0, lewat: 0 });
    g.dok.push({ no: no, tanggal: x.tanggal, kg: x.kgJalan, nilai: x.nilaiJalan, topHari: x.topHari, jatuhTempo: x.jatuhTempo, lewatTempo: info.lewatTempo, sisa: info.tagihan,
                 cicilan: (pb[no] ? pb[no].baris : []).map(function (r) { return { tanggal: r.Tanggal, jumlah: angka_(r.Jumlah), metode: r.Metode, saldoAwal: r.Metode === METODE_SALDO_AWAL }; })
                   .sort(function (a, b) { return String(a.tanggal).localeCompare(String(b.tanggal)); }) });
    g.total += info.tagihan; total += info.tagihan;
    if (info.lewatTempo) { g.lewat += info.tagihan; lewat += info.tagihan; }
  });
  var grup = Object.keys(perPihak).map(function (k) { return perPihak[k]; }).sort(function (a, b) { return b.total - a.total; });
  return { grup: grup, total: bulat_(total, 0), lewat: bulat_(lewat, 0), uangMuka: muka, totalUangMuka: bulat_(totalMuka, 0), per: hariIni };
}
/** Arus kas dalam rentang: semua baris Kas aktif (tanpa saldo awal), urut tanggal, + rincian per kategori. */
function dataArusKas_(dari, sampai) {
  var baris = [], masuk = 0, keluar = 0, rinci = {};
  baca_(SHEET.KAS).forEach(function (r) {
    if (r.Status === STATUS_KAS.DIBATALKAN || r.Metode === METODE_SALDO_AWAL) return;
    var tg = String(r.Tanggal || ''); if (tg < dari || tg > sampai) return;
    var j = angka_(r.Jumlah), kelompok = r.Jenis === JENIS_KAS.SO ? 'Pembayaran dari customer (SO)' : r.Jenis === JENIS_KAS.PO ? 'Pembayaran ke supplier (PO)' : String(r.Kategori || 'Lain-lain');
    baris.push({ tanggal: tg, arah: r.Arah, jenis: r.Jenis, ref: r.Ref || '', pihak: r.Pihak || '', kelompok: kelompok, jumlah: j, metode: r.Metode || '', keterangan: r.Keterangan || '', id: r.ID });
    if (r.Arah === ARAH_KAS.MASUK) masuk += j; else keluar += j;
    var k = r.Arah + '|' + kelompok; rinci[k] = (rinci[k] || 0) + j;
  });
  baris.sort(function (a, b) { return a.tanggal.localeCompare(b.tanggal) || String(a.id).localeCompare(String(b.id)); });
  var rincian = Object.keys(rinci).map(function (k) { var s = k.split('|'); return { arah: s[0], kelompok: s.slice(1).join('|'), jumlah: bulat_(rinci[k], 0) }; })
    .sort(function (a, b) { return a.arah === b.arah ? b.jumlah - a.jumlah : (a.arah === ARAH_KAS.MASUK ? -1 : 1); });
  return { dari: dari, sampai: sampai, baris: baris, masuk: bulat_(masuk, 0), keluar: bulat_(keluar, 0), bersih: bulat_(masuk - keluar, 0), rincian: rincian };
}
/* ---------- v13.7 (James 9 Des): laporan seperti buatan akuntansi, satu per satu, dengan saringan ---------- */
var STATUS_SARING = { SEMUA: 'SEMUA', BELUM: 'BELUM', LUNAS: 'LUNAS' };
function cocokStatusBayar_(st, f) {
  if (f === STATUS_SARING.LUNAS) return st === 'LUNAS' || st === 'LEBIH';
  if (f === STATUS_SARING.BELUM) return st === 'BELUM' || st === 'SEBAGIAN';
  return true;
}
/** { No_SO / No_PO: 'Polybag KW 2.000 kg, …' } — isi barang satu dokumen untuk keterangan pembayaran (baris yang tidak dibatalkan). */
function petaIsiDok_(jenis) {
  var po = jenis === JENIS_KAS.PO, kg = {};
  baca_(po ? SHEET.PO : SHEET.SO).forEach(function (r) {
    if (r.Status === STATUS_PO.DIBATALKAN) return;
    var no = String(po ? r.No_PO : r.No_SO || ''); if (!no) return;
    var x = kg[no] || (kg[no] = {}), nama = String(r.Nama_Item || r.Kode_Item || '');
    x[nama] = (x[nama] || 0) + angka_(r.Qty_Kg);
  });
  var out = {};
  Object.keys(kg).forEach(function (no) { out[no] = Object.keys(kg[no]).map(function (n) { return n + ' ' + kgTeks_(kg[no][n]) + ' kg'; }).join(', '); });
  return out;
}
function burukBayar_(a, b) { var u = ['BELUM', 'SEBAGIAN', 'TANPA', 'LUNAS', 'LEBIH']; return u.indexOf(a) <= u.indexOf(b) ? a : b; }
function kgTeks_(n) { var v = bulat_(angka_(n), 2); var s = String(Math.floor(Math.abs(v))).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); var d = Math.round((Math.abs(v) % 1) * 100); return (v < 0 ? '−' : '') + s + (d ? ',' + (d < 10 ? '0' + d : String(d)).replace(/0$/, '') : ''); }
function urutNama_(obj) { return Object.keys(obj).filter(Boolean).sort(function (a, b) { return a.localeCompare(b); }); }

/**
 * Rekap penjualan (barang keluar ke customer) / pembelian (barang masuk dari supplier) dalam rentang, satu baris per surat jalan + dokumen,
 * seperti rekap faktur akuntansi. Nilai = kg × harga SO (sama dengan laporan bulanan) / kg × harga penerimaan (harga PO kalau kosong).
 */
function dataRekap_(jenis, dari, sampai, p) {
  var jual = jenis === JENIS_KAS.SO, byId = {}, hariIni = tglStr_(new Date());
  baca_(jual ? SHEET.SO : SHEET.PO).forEach(function (r) { byId[r.ID] = r; });
  var dok = petaDokKas_(jenis), pb = petaBayar_(jenis), infoNo = {}, grup = {}, perBarang = {}, pihakSet = {}, tanpaDokKg = 0, returKg = 0;
  var info = function (no) { return infoNo[no] || (infoNo[no] = dok[no] ? infoBayar_(dok[no], pb[no], hariIni) : { status: 'TANPA' }); };
  baca_(jual ? SHEET.PENGIRIMAN : SHEET.PENERIMAAN).forEach(function (r) {
    if (!dihitung_(r)) return;
    var tg = String(r.Tanggal || '').slice(0, 10); if (tg < dari || tg > sampai) return;
    var q = angka_(r.Qty_Kg);
    if (r.Jenis !== (jual ? JENIS_PENGIRIMAN.KELUAR : JENIS_PENERIMAAN.MASUK)) { returKg += q; return; }
    var d = byId[jual ? r.ID_SO : r.ID_PO];
    if (!d) { tanpaDokKg += q; return; }
    var no = String(jual ? d.No_SO : d.No_PO), pihak = String((jual ? (r.Customer || d.Customer) : (r.Supplier || d.Supplier)) || '');
    pihakSet[pihak] = 1;
    if (p.pihak && pihak !== p.pihak) return;
    var ib = info(no);
    if (!cocokStatusBayar_(ib.status, p.status)) return;
    var harga = jual ? angka_(d.Harga_Per_Kg) : (angka_(r.Harga_Per_Kg) || angka_(d.Harga_Per_Kg)), nama = String(r.Nama_Item || d.Nama_Item || r.Kode_Item || '');
    /* satu baris per surat jalan (seperti satu faktur di rekap akuntansi); SJ dengan dua SO → nomor SO digabung, status bayar = yang terburuk */
    var k = tg + '|' + (String(r.No_Surat_Jalan || '') || no) + '|' + pihak;
    var g = grup[k] || (grup[k] = { tanggal: tg, nomor: String(r.No_Surat_Jalan || ''), no: no, nos: {}, pihak: pihak, kg: 0, jumlah: 0, barang: {},
                                    topHari: angka_(d.TOP_Hari), statusBayar: ib.status, lewatTempo: false });
    if (!g.nos[no]) { g.nos[no] = 1; g.no = Object.keys(g.nos).join(', '); g.topHari = Math.max(g.topHari, angka_(d.TOP_Hari)); g.statusBayar = burukBayar_(g.statusBayar, ib.status); }
    if (ib.lewatTempo) g.lewatTempo = true;
    g.kg += q; g.jumlah += q * harga; g.barang[nama] = (g.barang[nama] || 0) + q;
    var b = perBarang[nama] || (perBarang[nama] = { nama: nama, kg: 0, jumlah: 0 }); b.kg += q; b.jumlah += q * harga;
  });
  var totalKg = 0, total = 0;
  var baris = Object.keys(grup).sort().map(function (k) {
    var g = grup[k]; g.kg = bulat_(g.kg, 2); g.jumlah = bulat_(g.jumlah, 0); totalKg += g.kg; total += g.jumlah;
    delete g.nos;
    g.barang = Object.keys(g.barang).map(function (n) { return { nama: n, kg: bulat_(g.barang[n], 2) }; });
    return g;
  });
  return { dari: dari, sampai: sampai, baris: baris, totalKg: bulat_(totalKg, 2), total: bulat_(total, 0),
           perBarang: Object.keys(perBarang).map(function (n) { var b = perBarang[n]; return { nama: n, kg: bulat_(b.kg, 2), jumlah: bulat_(b.jumlah, 0) }; }).sort(function (a, b) { return b.kg - a.kg; }),
           tanpaDokKg: bulat_(tanpaDokKg, 2), returKg: bulat_(returKg, 2), pihakList: urutNama_(pihakSet) };
}
/** Per bulan dalam satu tahun: kg terjual, nilai penjualan, nilai pembelian, uang masuk, uang keluar (saldo awal tidak dihitung). */
function dataTahunan_(tahun) {
  var bln = []; for (var i = 0; i < 12; i++) bln.push({ bulan: tahun + '-' + (i < 9 ? '0' : '') + (i + 1), jualKg: 0, jual: 0, beliKg: 0, beli: 0, masuk: 0, keluar: 0 });
  var idx = function (tg) { tg = String(tg || ''); return tg.slice(0, 4) === String(tahun) ? Number(tg.slice(5, 7)) - 1 : -1; };
  var so = {}, po = {}; baca_(SHEET.SO).forEach(function (r) { so[r.ID] = r; }); baca_(SHEET.PO).forEach(function (r) { po[r.ID] = r; });
  baca_(SHEET.PENGIRIMAN).forEach(function (r) {
    var i = idx(r.Tanggal); if (i < 0 || !dihitung_(r) || r.Jenis !== JENIS_PENGIRIMAN.KELUAR) return;
    var q = angka_(r.Qty_Kg); bln[i].jualKg += q; if (so[r.ID_SO]) bln[i].jual += q * angka_(so[r.ID_SO].Harga_Per_Kg);
  });
  baca_(SHEET.PENERIMAAN).forEach(function (r) {
    var i = idx(r.Tanggal); if (i < 0 || !dihitung_(r) || r.Jenis !== JENIS_PENERIMAAN.MASUK || !po[r.ID_PO]) return;
    var q = angka_(r.Qty_Kg); bln[i].beliKg += q; bln[i].beli += q * (angka_(r.Harga_Per_Kg) || angka_(po[r.ID_PO].Harga_Per_Kg));
  });
  baca_(SHEET.KAS).forEach(function (r) {
    var i = idx(r.Tanggal); if (i < 0 || r.Status === STATUS_KAS.DIBATALKAN || r.Metode === METODE_SALDO_AWAL) return;
    if (r.Arah === ARAH_KAS.MASUK) bln[i].masuk += angka_(r.Jumlah); else bln[i].keluar += angka_(r.Jumlah);
  });
  var tot = { jualKg: 0, jual: 0, beliKg: 0, beli: 0, masuk: 0, keluar: 0 };
  bln.forEach(function (b) { ['jualKg', 'beliKg'].forEach(function (k) { b[k] = bulat_(b[k], 2); tot[k] += b[k]; }); ['jual', 'beli', 'masuk', 'keluar'].forEach(function (k) { b[k] = bulat_(b[k], 0); tot[k] += b[k]; }); });
  Object.keys(tot).forEach(function (k) { tot[k] = bulat_(tot[k], /Kg$/.test(k) ? 2 : 0); });
  return { tahun: String(tahun), bulan: bln, total: tot };
}

/**
 * p = { jenis, dari, sampai, tahun, pihak, status ('SEMUA'|'BELUM'|'LUNAS'), lewat (true), sumber ('SEMUA'|'DOK'|'LAIN') }
 *  PIUTANG / HUTANG = posisi hari ini (saring: pihak, hanya lewat jatuh tempo)
 *  KAS = arus kas dalam rentang (saring: pihak)
 *  BAYAR_MASUK / BAYAR_KELUAR = uang masuk / keluar dalam rentang (saring: pihak, sumber SO-PO / lain-lain)
 *  REKAP_JUAL / REKAP_BELI = barang keluar / masuk dalam rentang dengan nilainya (saring: pihak, status bayar)
 *  TAHUNAN = per bulan dalam satu tahun
 */
function laporanKeuangan(ident, p) {
  var u = penggunaSaatIni_(ident);
  wajibKeuangan_(u);
  return susunLaporanKeuangan_(p);
}
function susunLaporanKeuangan_(p) {
  p = p || {};
  var jenis = String(p.jenis || 'PIUTANG').toUpperCase(), pihak = String(p.pihak || '').trim();
  var status = STATUS_SARING[String(p.status || '').toUpperCase()] || STATUS_SARING.SEMUA;
  var sumber = { DOK: 'DOK', LAIN: 'LAIN' }[String(p.sumber || '').toUpperCase()] || 'SEMUA';
  var saring = { pihak: pihak, status: status, lewat: !!p.lewat, sumber: sumber };
  var d;
  if (jenis === 'PIUTANG' || jenis === 'HUTANG') {
    d = dataTagihan_(jenis === 'PIUTANG' ? JENIS_KAS.SO : JENIS_KAS.PO);
    d.pihakList = urutNama_(d.grup.reduce(function (o, g) { o[g.pihak] = 1; return o; }, {}));
    if (pihak || p.lewat) {
      d.grup = d.grup.filter(function (g) { return !pihak || g.pihak === pihak; }).map(function (g) {
        if (!p.lewat) return g;
        var dk = g.dok.filter(function (x) { return x.lewatTempo; });
        return { pihak: g.pihak, dok: dk, total: bulat_(dk.reduce(function (s, x) { return s + x.sisa; }, 0), 0), lewat: g.lewat };
      }).filter(function (g) { return g.dok.length; });
      d.total = bulat_(d.grup.reduce(function (s, g) { return s + g.total; }, 0), 0);
      d.lewat = bulat_(d.grup.reduce(function (s, g) { return s + g.lewat; }, 0), 0);
      d.uangMuka = p.lewat ? [] : d.uangMuka.filter(function (m) { return !pihak || m.pihak === pihak; });
      d.totalUangMuka = bulat_(d.uangMuka.reduce(function (s, m) { return s + m.uangMuka; }, 0), 0);
    }
  } else if (jenis === 'TAHUNAN') {
    var th = /^\d{4}$/.test(String(p.tahun || '')) ? String(p.tahun) : tglStr_(new Date()).slice(0, 4);
    d = dataTahunan_(th);
  } else {
    var rt = rentangKas_(p);
    if (jenis === 'KAS') {
      d = dataArusKas_(rt.dari, rt.sampai);
      d.pihakList = urutNama_(d.baris.reduce(function (o, b) { o[b.pihak] = 1; return o; }, {}));
      if (pihak) {
        d.baris = d.baris.filter(function (b) { return b.pihak === pihak; });
        var ms = 0, kl = 0, rc = {};
        d.baris.forEach(function (b) { if (b.arah === ARAH_KAS.MASUK) ms += b.jumlah; else kl += b.jumlah; var k = b.arah + '|' + b.kelompok; rc[k] = (rc[k] || 0) + b.jumlah; });
        d.masuk = bulat_(ms, 0); d.keluar = bulat_(kl, 0); d.bersih = bulat_(ms - kl, 0);
        d.rincian = Object.keys(rc).map(function (k) { var s = k.split('|'); return { arah: s[0], kelompok: s.slice(1).join('|'), jumlah: bulat_(rc[k], 0) }; });
      }
    } else if (jenis === 'BAYAR_MASUK' || jenis === 'BAYAR_KELUAR') {
      var masuk = jenis === 'BAYAR_MASUK', jk = masuk ? JENIS_KAS.SO : JENIS_KAS.PO, isi = petaIsiDok_(jk), total = 0, ps = {};
      var rows = baca_(SHEET.KAS).filter(function (r) {
        if (r.Status === STATUS_KAS.DIBATALKAN || r.Metode === METODE_SALDO_AWAL) return false;
        if (r.Arah !== (masuk ? ARAH_KAS.MASUK : ARAH_KAS.KELUAR)) return false;
        if (r.Jenis !== jk && r.Jenis !== JENIS_KAS.LAIN) return false;
        if (String(r.Tanggal) < rt.dari || String(r.Tanggal) > rt.sampai) return false;
        ps[String(r.Pihak || '')] = 1;
        if (sumber === 'DOK' && r.Jenis !== jk) return false;
        if (sumber === 'LAIN' && r.Jenis !== JENIS_KAS.LAIN) return false;
        return !pihak || String(r.Pihak || '') === pihak;
      }).map(function (r) {
        total += angka_(r.Jumlah);
        return { tanggal: r.Tanggal, jenis: r.Jenis, ref: r.Ref || '', pihak: r.Pihak || '', jumlah: angka_(r.Jumlah), metode: r.Metode || '', kategori: r.Kategori || '',
                 isi: r.Jenis === jk ? (isi[String(r.Ref || '')] || '') : '', keterangan: r.Keterangan || '' };
      }).sort(function (a, b) { return String(a.tanggal).localeCompare(String(b.tanggal)); });
      d = { dari: rt.dari, sampai: rt.sampai, baris: rows, total: bulat_(total, 0), pihakList: urutNama_(ps) };
    } else if (jenis === 'REKAP_JUAL' || jenis === 'REKAP_BELI') {
      d = dataRekap_(jenis === 'REKAP_JUAL' ? JENIS_KAS.SO : JENIS_KAS.PO, rt.dari, rt.sampai, { pihak: pihak, status: status });
    } else throw new Error('Jenis laporan tidak dikenal: ' + jenis);
  }
  d.jenis = jenis; d.saring = saring;
  return d;
}
/** Simpan laporan sebagai dokumen ber-token (halaman cetak / PDF di /dok/<token>, bisa dikirim lewat WA). Laporan lama jenis yang sama tidak diganti. */
function buatLaporanKeuangan(p, ident) {
  var u = penggunaSaatIni_(ident);
  wajibKeuangan_(u);
  var data = susunLaporanKeuangan_(p);
  var judul = { PIUTANG: 'LAPORAN PIUTANG DAGANG', HUTANG: 'LAPORAN HUTANG DAGANG', KAS: 'LAPORAN ARUS KAS', BAYAR_MASUK: 'LAPORAN UANG MASUK', BAYAR_KELUAR: 'LAPORAN PENGELUARAN',
                REKAP_JUAL: 'REKAP PENJUALAN', REKAP_BELI: 'REKAP PEMBELIAN', TAHUNAN: 'TOTAL PENJUALAN & PEMBELIAN ' + (data.tahun || '') }[data.jenis];
  var hariIni = tglStr_(new Date());
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_(SHEET.DOKUMEN);
  try {
    var id = buatId_('LAP'), token = tokenDokumen_();
    var nomor = 'LAP/' + data.jenis + '/' + hariIni.replace(/-/g, '') + '/' + id.slice(-3);
    var snap = { jenis: 'LAPORAN', laporan: data.jenis, judul: judul, nomor: nomor, tanggal: hariIni, perusahaan: infoPerusahaan_(), data: data,
                 dibuatOleh: u.nama, waktu: Utilities.formatDate(new Date(), APP.zona, 'yyyy-MM-dd HH:mm') };
    tambah_(SHEET.DOKUMEN, { ID: id, Jenis: 'LAPORAN', Nomor: nomor, Ref: data.jenis, Tanggal: hariIni, Waktu: new Date(), Dibuat_Oleh: penandaPencatat_(u), Nama_Pembuat: u.nama,
                             Token: token, Data_JSON: JSON.stringify(snap), Status: 'AKTIF', Log_Edit: '' });
    catatLog_('LAPORAN_KEUANGAN', id, nomor);
    return { ok: true, id: id, nomor: nomor, token: token, judul: judul };
  } finally { lock.releaseLock(); }
}

/* ================= saldo awal (sekali, saat fitur mulai dipakai) ================= */

/**
 * Tandai lunas semua SO / PO bertanggal ≤ p.sampai yang masih punya sisa — kecuali nomor di p.kecuali.
 * Dicatat sebagai baris Kas ber-metode SALDO_AWAL (tidak ikut arus kas). Hanya lewat rute admin; p.coba = true hanya menghitung.
 */
function saldoAwalKas(p) {
  p = p || {};
  var sampai = String(p.sampai || '');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(sampai)) throw new Error('p.sampai (YYYY-MM-DD) wajib.');
  var kecuali = {}; (p.kecuali || []).forEach(function (n) { kecuali[String(n)] = 1; });
  var hasil = { SO: { n: 0, jumlah: 0 }, PO: { n: 0, jumlah: 0 }, coba: !!p.coba, penuh: !!p.penuh };
  lupakanMemo_();
  [JENIS_KAS.SO, JENIS_KAS.PO].forEach(function (jenis) {
    if (p.jenis && p.jenis !== jenis) return;
    var dok = petaDokKas_(jenis), pb = petaBayar_(jenis), hariIni = tglStr_(new Date());
    Object.keys(dok).sort().forEach(function (no) {
      var x = dok[no];
      if (!x.aktif || kecuali[no] || String(x.tanggal) > sampai) return;
      var info = infoBayar_(x, pb[no], hariIni);
      /* bawaan: hanya barang yang SUDAH dikirim / diterima yang dianggap lunas (sisa SO / PO yang belum jalan tetap "belum dibayar",
         supaya tidak muncul uang muka palsu); p.penuh = seluruh nilai dokumen */
      var jumlah = p.penuh ? info.sisa : info.tagihan;
      if (!(jumlah > 0)) return;
      hasil[jenis].n++; hasil[jenis].jumlah += jumlah;
      if (p.coba) return;
      tambah_(SHEET.KAS, { ID: buatId_('KAS'), Waktu: new Date(), Tanggal: sampai, Arah: jenis === JENIS_KAS.SO ? ARAH_KAS.MASUK : ARAH_KAS.KELUAR, Jenis: jenis, Ref: no, Pihak: x.pihak,
                           Kategori: '', Jumlah: jumlah, Metode: METODE_SALDO_AWAL, Keterangan: 'Saldo awal: dianggap lunas per ' + sampai, Foto_URL: '', Foto_ID: '',
                           Status: STATUS_KAS.AKTIF, Dicatat_Oleh: 'sistem', Nama_Pencatat: 'Saldo awal', Catatan_Tinjau: '', Log_Edit: '' });
    });
  });
  if (!p.coba) catatLog_('KAS_SALDO_AWAL', sampai, 'SO ' + hasil.SO.n + ' (' + hasil.SO.jumlah + ') · PO ' + hasil.PO.n + ' (' + hasil.PO.jumlah + ')');
  return hasil;
}
