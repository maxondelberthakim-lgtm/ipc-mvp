/* DIBUAT OTOMATIS oleh tools/build-cf.py — jangan diedit; ubah apps-script/*.gs lalu jalankan ulang. */
/* eslint-disable */
export function pasangBackend(G) {
  var SpreadsheetApp = G.SpreadsheetApp, LockService = G.LockService, Utilities = G.Utilities, Session = G.Session, DriveApp = G.DriveApp, PropertiesService = G.PropertiesService, CacheService = G.CacheService, ScriptApp = G.ScriptApp, HtmlService = G.HtmlService, ContentService = G.ContentService, DocumentApp = G.DocumentApp, Logger = G.Logger, Sheets = G.Sheets;
  var console = G.console;
  /* doPost() memakai globalThis[fn]; di sini "globalThis" = peta fungsi backend (bukan global Worker) */
  var globalThis = { setupSistem: setupSistem, seedJika: seedJika, seedUlangMaster: seedUlangMaster, resetUntukGoLive: resetUntukGoLive, hapusTransaksiSebelum: hapusTransaksiSebelum, gabungItem: gabungItem, ambilAtauBuatFolder_: ambilAtauBuatFolder_, doGet: doGet, include: include, doPost: doPost, jsonOut_: jsonOut_, ss_: ss_, sheet_: sheet_, lupakanMemo_: lupakanMemo_, salinBaris_: salinBaris_, baca_: baca_, offsetZonaMs_: offsetZonaMs_, serialKeDate_: serialKeDate_, bacaSemuaBatch_: bacaSemuaBatch_, bacaSheet_: bacaSheet_, tambah_: tambah_, ubahBaris_: ubahBaris_, getSetting_: getSetting_, setSetting_: setSetting_, catatLog_: catatLog_, emailAktif_: emailAktif_, tglStr_: tglStr_, tglBaris_: tglBaris_, tglValid_: tglValid_, buatId_: buatId_, angka_: angka_, bulat_: bulat_, jam_: jam_, penggunaSaatIni_: penggunaSaatIni_, aksesPengguna_: aksesPengguna_, bolehModul_: bolehModul_, wajibModul_: wajibModul_, aksesTeks_: aksesTeks_, bolehReview_: bolehReview_, bolehAdmin_: bolehAdmin_, bolehLihatHpp_: bolehLihatHpp_, dihitung_: dihitung_, biayaProsesPerKg_: biayaProsesPerKg_, mataUang_: mataUang_, petaItem_: petaItem_, tambahMaster: tambahMaster, getKonteks: getKonteks, simpanPenerimaan: simpanPenerimaan, simpanPengiriman: simpanPengiriman, antrianReview: antrianReview, tinjauTransfer: tinjauTransfer, tinjauMassal: tinjauMassal, hitungStokSemua_: hitungStokSemua_, tanggalOpname_: tanggalOpname_, laporanStok: laporanStok, riwayatPenerimaan: riwayatPenerimaan, laporanPenjualan: laporanPenjualan, penandaPencatat_: penandaPencatat_, maksEditHari_: maksEditHari_, umurHari_: umurHari_, dalamBatasEdit_: dalamBatasEdit_, alasanKunci_: alasanKunci_, bolehEditEntri_: bolehEditEntri_, alasanWajib_: alasanWajib_, modulSheet_: modulSheet_, bolehFoto_: bolehFoto_, sheetFoto_: sheetFoto_, tambahFoto: tambahFoto, sheetDariId_: sheetDariId_, ringkasEntri_: ringkasEntri_, kelompokWaktu_: kelompokWaktu_, riwayatInput: riwayatInput, ambilEntri: ambilEntri, susunEdit_: susunEdit_, cariEntri_: cariEntri_, terapkanEdit_: terapkanEdit_, simpanEditEntri: simpanEditEntri, pesanKunci_: pesanKunci_, batalkanEntriSendiri: batalkanEntriSendiri, ajukanPermintaan_: ajukanPermintaan_, permintaanTertunda_: permintaanTertunda_, daftarPermintaan: daftarPermintaan, tinjauPermintaan: tinjauPermintaan, daftarPengguna: daftarPengguna, simpanPengguna: simpanPengguna, aktivitasStaf: aktivitasStaf, daftarSku: daftarSku, skuDipakai_: skuDipakai_, simpanSku: simpanSku, hapusSku: hapusSku, siapkanOpname: siapkanOpname, simpanOpname: simpanOpname, riwayatOpname: riwayatOpname, kalender: kalender, dataUrlKeBlob_: dataUrlKeBlob_, unggahFoto_: unggahFoto_, hapusFotoFile_: hapusFotoFile_, unggahFoto: unggahFoto, ocrSuratJalan: ocrSuratJalan, parseSuratJalan_: parseSuratJalan_, normalisasiAngka_: normalisasiAngka_, potongSekitar_: potongSekitar_, tesParserSuratJalan: tesParserSuratJalan, migrasiSkema: migrasiSkema, migrasiV9_: migrasiV9_, skuDihapusAdmin_: skuDihapusAdmin_, migrasiV10_: migrasiV10_, migrasiV11_: migrasiV11_, migrasiV11_1_: migrasiV11_1_, migrasiV12_0_1_: migrasiV12_0_1_, migrasiV13_6_: migrasiV13_6_, migrasiV12_3_: migrasiV12_3_, migrasiV10_1_: migrasiV10_1_, pastikanSkema_: pastikanSkema_, metodeHpp_: metodeHpp_, wajibPo_: wajibPo_, kunciWaktu_: kunciWaktu_, bolehPo_: bolehPo_, bolehSo_: bolehSo_, nomorPoBaru_: nomorPoBaru_, simpanPo: simpanPo, ubahPo: ubahPo, penerimaanPo_: penerimaanPo_, cekBatalPo_: cekBatalPo_, terapkanBatalPo_: terapkanBatalPo_, batalkanPo: batalkanPo, hapusPo: hapusPo, tutupDokumenJikaBatalSemua_: tutupDokumenJikaBatalSemua_, sinkronPo_: sinkronPo_, sinkronJatuhTempoPo_: sinkronJatuhTempoPo_, ringkasPo_: ringkasPo_, topValid_: topValid_, jatuhTempo_: jatuhTempo_, daftarPo: daftarPo, poTerbuka: poTerbuka, returTersedia: returTersedia, hitungReturSisa_: hitungReturSisa_, ringkasanPo: ringkasanPo, statusPoGabungan_: statusPoGabungan_, ringkasInvoice_: ringkasInvoice_, simpanInvoice: simpanInvoice, validasiInvoice: validasiInvoice, daftarInvoice: daftarInvoice, hitungRata_: hitungRata_, hargaRataItem_: hargaRataItem_, laporanNilaiStok: laporanNilaiStok, hitungUlangHpp: hitungUlangHpp, hitungUlangHpp_: hitungUlangHpp_, simpanKerusakan: simpanKerusakan, ringkasKerusakan_: ringkasKerusakan_, daftarKerusakan: daftarKerusakan, tinjauKerusakan: tinjauKerusakan, leadTimeHari_: leadTimeHari_, prediksiBeli: prediksiBeli, diagnosa: diagnosa, nomorSoBaru_: nomorSoBaru_, simpanSo: simpanSo, ubahSo: ubahSo, pengirimanSo_: pengirimanSo_, cekBatalSo_: cekBatalSo_, terapkanBatalSo_: terapkanBatalSo_, batalkanSo: batalkanSo, hapusSo: hapusSo, sinkronSo_: sinkronSo_, topDariValid_: topDariValid_, ukuranBaris_: ukuranBaris_, kirimPertamaSo_: kirimPertamaSo_, sinkronJatuhTempoSo_: sinkronJatuhTempoSo_, ringkasSo_: ringkasSo_, daftarSo: daftarSo, soTerbuka: soTerbuka, soKirimHariIni_: soKirimHariIni_, gantiDokumenSo_: gantiDokumenSo_, gabungSo: gabungSo, tambahBarisSo: tambahBarisSo, pisahSo: pisahSo, soDipesan_: soDipesan_, csvBaris_: csvBaris_, csv_: csv_, dalamBulan_: dalamBulan_, akhirBulan_: akhirBulan_, eksporBulanan: eksporBulanan, folderBackup_: folderBackup_, backupHarian: backupHarian, pasangBackupHarian: pasangBackupHarian, statusBackup: statusBackup, standarChassen_: standarChassen_, hitungSusutChassen_: hitungSusutChassen_, cariDaur_: cariDaur_, detailDaur_: detailDaur_, mulaiDaurUlang: mulaiDaurUlang, selesaikanDaurUlang: selesaikanDaurUlang, ringkasDaur_: ringkasDaur_, daftarDaurUlang: daftarDaurUlang, ambilDaurUlang: ambilDaurUlang, ubahDaurUlang: ubahDaurUlang, batalkanDaurUlang: batalkanDaurUlang, laporanDaurUlang: laporanDaurUlang, bsUmum_: bsUmum_, petaKualitas_: petaKualitas_, daftarOperator_: daftarOperator_, konfigurasiShift: konfigurasiShift, bolehShift_: bolehShift_, bolehOpnameProd_: bolehOpnameProd_, simpanLaporanShift: simpanLaporanShift, kolomShift_: kolomShift_, operatorStr_: operatorStr_, susunShift_: susunShift_, tulisDetailShift_: tulisDetailShift_, pecahOperator_: pecahOperator_, ringkasShift_: ringkasShift_, daftarLaporanShift: daftarLaporanShift, ambilLaporanShift: ambilLaporanShift, ubahLaporanShift: ubahLaporanShift, batalkanLaporanShift: batalkanLaporanShift, shiftAktif_: shiftAktif_, laporanProduksi: laporanProduksi, simpanOpnameProduksi: simpanOpnameProduksi, ringkasOpnameProd_: ringkasOpnameProd_, daftarOpnameProduksi: daftarOpnameProduksi, keluarGudangKeProduksi_: keluarGudangKeProduksi_, posisiStokTanggal_: posisiStokTanggal_, rekonsiliasiProduksi: rekonsiliasiProduksi, bulanStr_: bulanStr_, petaTutup_: petaTutup_, bulanTertutup_: bulanTertutup_, bulanTerakhirTertutup_: bulanTerakhirTertutup_, bulanSebelum_: bulanSebelum_, bulanValid_: bulanValid_, laporanBulanan_: laporanBulanan_, ringkasTutup_: ringkasTutup_, laporanBulanan: laporanBulanan, tutupBulan: tutupBulan, bukaBulan: bukaBulan, daftarTutupBulan: daftarTutupBulan, kgPerBal_: kgPerBal_, infoPerusahaan_: infoPerusahaan_, bolehDokumen_: bolehDokumen_, bolehSj_: bolehSj_, pengaturanDokumen: pengaturanDokumen, simpanPengaturanDokumen: simpanPengaturanDokumen, nomorWa_: nomorWa_, daftarKontakWa: daftarKontakWa, simpanKontakWa: simpanKontakWa, hapusKontakWa: hapusKontakWa, tokenDokumen_: tokenDokumen_, nomorInvoiceBaru_: nomorInvoiceBaru_, nomorSjBaru_: nomorSjBaru_, barisDokumen_: barisDokumen_, buatDokumen: buatDokumen, daftarDokumen: daftarDokumen, batalkanDokumen: batalkanDokumen, ambilDokumenPublik_: ambilDokumenPublik_, batasHari_: batasHari_, bolehKirim_: bolehKirim_, bolehSiapkan_: bolehSiapkan_, bolehLihatKiriman_: bolehLihatKiriman_, wajibKirim_: wajibKirim_, wajibSiapkan_: wajibSiapkan_, wajibLihatKiriman_: wajibLihatKiriman_, stempelKiriman_: stempelKiriman_, tglRencana_: tglRencana_, cariKiriman_: cariKiriman_, detailKiriman_: detailKiriman_, hapusDetailKiriman_: hapusDetailKiriman_, tulisDetailKiriman_: tulisDetailKiriman_, rapikanKirimanSesudahBatal_: rapikanKirimanSesudahBatal_, petaDijadwalkanSo_: petaDijadwalkanSo_, kirimanPerSo_: kirimanPerSo_, periksaBarisKiriman_: periksaBarisKiriman_, samaBaris_: samaBaris_, siapkanKiriman: siapkanKiriman, ubahKiriman: ubahKiriman, batalkanKiriman: batalkanKiriman, kirimKiriman: kirimKiriman, kirimLangsung: kirimLangsung, fotoSj: fotoSj, dokSjAktif_: dokSjAktif_, bolehFotoSj_: bolehFotoSj_, ringkasKiriman_: ringkasKiriman_, kirimanLama_: kirimanLama_, daftarKiriman: daftarKiriman, ambilKiriman: ambilKiriman, bolehKeuangan_: bolehKeuangan_, wajibKeuangan_: wajibKeuangan_, bolehLihatBayar_: bolehLihatBayar_, tglKas_: tglKas_, jumlahKas_: jumlahKas_, metodeKas_: metodeKas_, daftarKategoriKas_: daftarKategoriKas_, stempelKas_: stempelKas_, rpTeks_: rpTeks_, petaDokKas_: petaDokKas_, petaBayar_: petaBayar_, infoBayar_: infoBayar_, petaInfoBayar_: petaInfoBayar_, ringkasKas_: ringkasKas_, simpanKas: simpanKas, ubahKas: ubahKas, batalkanKas: batalkanKas, fotoKas: fotoKas, daftarKas: daftarKas, perjalananDok: perjalananDok, rentangKas_: rentangKas_, dataTagihan_: dataTagihan_, dataArusKas_: dataArusKas_, cocokStatusBayar_: cocokStatusBayar_, petaIsiDok_: petaIsiDok_, burukBayar_: burukBayar_, kgTeks_: kgTeks_, urutNama_: urutNama_, dataRekap_: dataRekap_, dataTahunan_: dataTahunan_, laporanKeuangan: laporanKeuangan, susunLaporanKeuangan_: susunLaporanKeuangan_, buatLaporanKeuangan: buatLaporanKeuangan, saldoAwalKas: saldoAwalKas, aksesLap_: aksesLap_, katalogLaporan: katalogLaporan, katalogUntuk_: katalogUntuk_, cariKatalogLap_: cariKatalogLap_, laporanMenu: laporanMenu, susunLaporanMenu_: susunLaporanMenu_, buatLaporanMenu: buatLaporanMenu, tglIndo_: tglIndo_, bulanIndo_: bulanIndo_, subRentang_: subRentang_, diRentang_: diRentang_, hariSebelum_: hariSebelum_, bulanLap_: bulanLap_, tanggalLap_: tanggalLap_, kol_: kol_, tabelLap_: tabelLap_, jml_: jml_, pctLap_: pctLap_, grupKatLap_: grupKatLap_, namaGrupLap_: namaGrupLap_, teksSaring_: teksSaring_, urutTeks_: urutTeks_, statusDokLap_: statusDokLap_, shiftDalam_: shiftDalam_, detailShiftDalam_: detailShiftDalam_, stokAdaGerak_: stokAdaGerak_, kategoriLap_: kategoriLap_, barisTerima_: barisTerima_, barisKirim_: barisKirim_, saringNama_: saringNama_, daftarDokLap_: daftarDokLap_ };
/* ==== Config.gs ==== */
/**********************************************************************
 * IPC — Inventory & Production Control (v9)
 * File 1 : Config.gs
 *
 * SEMUA SATUAN KILOGRAM. Nama sheet & kolom Bahasa Indonesia.
 * UI bisa switch EN / ID.
 *
 * Jalankan setupSistem() SEKALI setelah paste semua file.
 **********************************************************************/

var APP = {
  nama: 'IPC — Inventory & Production Control',
  versi: '13.8.0',
  zona: 'Asia/Jakarta',
  satuan: 'kg',
  folderFoto: 'IPC Foto Bukti'
};

/* ------------------------------------------------------------------ *
 * SKEMA SHEET
 * ------------------------------------------------------------------ */
var SHEET = {
  ITEM       : 'Master_Item',
  SUPPLIER   : 'Master_Supplier',
  CUSTOMER   : 'Master_Customer',
  PENGGUNA   : 'Master_Pengguna',
  PENERIMAAN : 'Penerimaan',        // ⓪ pembelian masuk & retur ke supplier
  PENGIRIMAN : 'Pengiriman',        // ④ penjualan keluar & retur dari customer
  SHIFT      : 'Laporan_Shift',     // v10.1: satu laporan per shift (blowing + cutting, operator terpisah), diisi manager produksi
  SHIFT_DETAIL: 'Laporan_Shift_Detail',
  TUTUP      : 'Tutup_Bulan',       // v10: penutupan bulan — nilai stok awal/akhir, COGS, laba kotor, susut
  OPNAME_PROD: 'Opname_Produksi',   // v10.1: hitungan fisik produksi bulanan oleh manager (buta — target tidak ditampilkan)
  OPNAME     : 'Stock_Opname',      // hitung fisik → penyesuaian stok
  PERMINTAAN : 'Permintaan_Ubah',   // usulan edit/batal dari staf → butuh persetujuan supervisor
  PO         : 'Pesanan_Pembelian', // PO dari manager: apa yang akan datang, qty, harga, spesifikasi
  INVOICE    : 'Invoice',           // invoice supplier per PO, divalidasi manager (dasar harga FIFO)
  KERUSAKAN  : 'Kerusakan',         // laporan barang rusak dari staf → disetujui manager → stok berkurang
  SO         : 'Sales_Order',       // v8: pesanan dari customer (manager) → gudang tahu harus kirim apa, stok dicadangkan
  DAUR       : 'Daur_Ulang',        // v9: scrap dikirim ke mesin chassen (pabrik lain) → kembali sebagai biji plastik daur ulang
  DAUR_DETAIL: 'Daur_Ulang_Detail',
  LOG        : 'Log_Audit',
  SETTING    : 'Pengaturan',
  KONTAK_WA  : 'Master_Kontak_WA',  // v12: nomor WA tujuan kirim invoice / PO
  DOKUMEN    : 'Dokumen',           // v12: invoice (dari SO) & dokumen PO — snapshot JSON + token link
  KIRIMAN    : 'Kiriman',           // v13: draft kiriman (siapkan → surat jalan → kirim) — TIDAK dibaca stok / HPP / laporan
  KIRIMAN_DETAIL: 'Kiriman_Detail',
  KAS        : 'Kas'                // v13.6: uang masuk / keluar — pembayaran SO, pembayaran PO, pendapatan & pengeluaran lain
};

var HEADER = {};

HEADER[SHEET.ITEM] = [
  'Kode_Item','Nama_Item','Kategori','Harga_Per_Kg','Stok_Awal','Aktif',
  'Kualitas',  // v10: KW / SUPER / SUPER_PLUS — menghubungkan biji plastik ↔ roll ↔ polybag ↔ BS di laporan shift
  'Ukuran'     // v12: catatan ukuran polybag (cm × cm), tampil di daftar SKU & dokumen
];

HEADER[SHEET.SUPPLIER] = [
  'Kode_Supplier','Nama_Supplier','Keterangan','Aktif'
];

HEADER[SHEET.CUSTOMER] = [
  'Kode_Customer','Nama_Customer','Keterangan','Aktif'
];

HEADER[SHEET.PENGGUNA] = [
  'Email','Nama','Peran','Lokasi','PIN','Aktif','Akses'   // v11: Akses = daftar modul (PO,SO,PRODUKSI,GUDANG,MANAJEMEN); kosong = semua modul perannya
];

/* ⓪ Pembelian masuk (MASUK) & retur ke supplier (RETUR) — pakai surat jalan */
HEADER[SHEET.PENERIMAAN] = [
  'ID','Waktu','Tanggal','Jenis','Supplier','No_Surat_Jalan',
  'Kode_Item','Nama_Item','Qty_Kg','Qty_OCR','Selisih_OCR',
  'Foto_URL','Foto_ID','Dicatat_Oleh','Nama_Pencatat',
  'Status','Ditinjau_Oleh','Waktu_Tinjau','Catatan_Tinjau','Catatan','Log_Edit',
  'ID_PO','Harga_Per_Kg','ID_Penerimaan_Asal','Catatan_QC'   // v7: PO, harga batch (FIFO), retur merujuk penerimaan, QC
];

/* ④ Penjualan keluar (KELUAR) & retur dari customer (RETUR_MASUK) */
HEADER[SHEET.PENGIRIMAN] = [
  'ID','Waktu','Tanggal','Jenis','Customer','No_Surat_Jalan',
  'Kode_Item','Nama_Item','Qty_Kg',
  'Foto_URL','Foto_ID','Dicatat_Oleh','Nama_Pencatat',
  'Status','Ditinjau_Oleh','Waktu_Tinjau','Catatan_Tinjau','Catatan','Log_Edit',
  'HPP_Per_Kg',  // v7: harga pokok FIFO barang yang keluar (untuk margin)
  'ID_SO',       // v8: baris sales order yang dipenuhi pengiriman ini
  'ID_Kiriman'   // v13: kiriman (draft → kirim) yang melahirkan baris ini
];

/* v10.1: laporan shift. SATU baris per shift (2 shift × 12 jam), memuat dua mesin dengan operator terpisah.
   BLOWING : operator, biji plastik diambil dari gudang (AMBIL) → roll per kualitas (HASIL) + BS per kualitas (BS)
   CUTTING : operator, roll yang diambil/dipakai per kualitas (PAKAI_ROLL, diisi manual) → polybag per kualitas (HASIL) + BS (BS)
   Tidak ada hubungan otomatis antar mesin — roll boleh menumpuk dari shift sebelumnya. Rekonsiliasi di akhir bulan. */
HEADER[SHEET.SHIFT] = [
  'ID','Waktu','Tanggal','Shift','Operator_Blowing','Operator_Cutting',
  'Total_Ambil_Kg','Total_Roll_Kg','Total_BS_Blowing_Kg','Total_Roll_Pakai_Kg','Total_Polybag_Kg','Total_BS_Cutting_Kg',
  'Dicatat_Oleh','Nama_Pencatat','Foto_URL','Catatan','Log_Edit','Status'
];
HEADER[SHEET.SHIFT_DETAIL] = [
  'ID','ID_Shift','Mesin','Jenis','Kode_Item','Nama_Item','Kualitas','Qty_Kg','Waktu'
];
/* v10.1: opname produksi bulanan — manager menghitung fisik (polybag jadi, BS, biji plastik di area produksi, roll, isi mesin).
   Sistem hanya menampilkan jumlah hitungannya; angka pembanding (biji keluar gudang menurut neraca) hanya untuk ADMIN. */
HEADER[SHEET.OPNAME_PROD] = [
  'ID','Bulan','Waktu','Tanggal','Dicatat_Oleh','Nama_Pencatat',
  'Polybag_Kg','BS_Kg','Biji_Produksi_Kg','Roll_Kg','WIP_Mesin_Kg','Total_Hitung_Kg',
  'Detail_JSON','Catatan','Status'
];
/* v10: tutup bulan — snapshot untuk pelaporan (COGS periodik = awal + pembelian + jasa + proses − akhir) */
HEADER[SHEET.TUTUP] = [
  'ID','Bulan','Waktu','Ditutup_Oleh','Nama_Penutup',
  'Nilai_Stok_Awal','Pembelian','Retur_Supplier','Biaya_Jasa_Chassen','Biaya_Proses','Nilai_Stok_Akhir','COGS',
  'Penjualan','Laba_Kotor','Masuk_Produksi_Kg','Hasil_Jadi_Kg','BS_Kg','Roll_Perubahan_Kg','Susut_Kg','Susut_Persen',
  'Detail_JSON','Catatan','Status'
];

/* Stock opname: satu baris per item per sesi hitung. Selisih = fisik − sistem, dipakai
   sebagai penyesuaian stok (positif menambah, negatif mengurangi). */
HEADER[SHEET.OPNAME] = [
  'ID','ID_Sesi','Waktu','Tanggal','Lokasi','Kode_Item','Nama_Item',
  'Stok_Sistem','Stok_Fisik','Selisih','Catatan','Dicatat_Oleh','Nama_Pencatat'
];

/* Usulan perubahan dari STAF (edit / batal entri, edit pekerjaan). Entri aslinya TIDAK berubah
   sampai supervisor menyetujui. Usulan = JSON payload yang sama dengan fungsi edit. */
HEADER[SHEET.PERMINTAAN] = [
  'ID','Waktu','Jenis','ID_Entri','Sheet_Entri','Ringkasan','Usulan','Alasan',
  'Diajukan_Oleh','Nama_Pengaju','Status','Ditinjau_Oleh','Waktu_Tinjau','Catatan_Tinjau'
];

/* PO: satu baris per item. No_PO menggabungkan beberapa baris jadi satu pesanan. */
HEADER[SHEET.PO] = [
  'ID','No_PO','Waktu','Tanggal','Supplier','Kode_Item','Nama_Item','Qty_Kg','Harga_Per_Kg',
  'Spesifikasi','Perkiraan_Datang','Qty_Diterima_Kg','Status','Dibuat_Oleh','Nama_Pembuat','Catatan','Log_Edit',
  'TOP_Hari','Jatuh_Tempo',  // v10: termin pembayaran (hari) & tanggal jatuh tempo
  'Ukuran','TOP_Dari'        // v12.1: catatan ukuran per baris; TOP dihitung dari DOKUMEN (tanggal PO) atau KIRIM (tanggal barang diterima)
];

/* Invoice supplier per No_PO. Total_Sistem = Σ(qty diterima × harga PO). */
HEADER[SHEET.INVOICE] = [
  'ID','Waktu','Tanggal','No_PO','Supplier','No_Invoice','Tanggal_Invoice','Total_Invoice','Total_Sistem','Selisih',
  'File_URL','File_ID','Status','Diunggah_Oleh','Nama_Pengunggah','Divalidasi_Oleh','Waktu_Validasi','Catatan'
];

/* Barang rusak: hanya STAF yang mencatat; stok berkurang setelah DISETUJUI manager. */
HEADER[SHEET.KERUSAKAN] = [
  'ID','Waktu','Tanggal','Lokasi','Kode_Item','Nama_Item','Qty_Kg','Penyebab',
  'Foto_URL','Foto_ID','Dicatat_Oleh','Nama_Pencatat',
  'Status','Ditinjau_Oleh','Waktu_Tinjau','Catatan_Tinjau','Nilai_Kerugian','Catatan','Log_Edit'
];
HEADER[SHEET.SO] = [
  'ID','No_SO','Waktu','Tanggal','Customer','Kode_Item','Nama_Item','Qty_Kg','Harga_Per_Kg',
  'Tanggal_Kirim','Qty_Dikirim_Kg','Status','Dibuat_Oleh','Nama_Pembuat','Catatan','Log_Edit',
  'TOP_Hari','Jatuh_Tempo',  // v10: termin pembayaran (hari) & tanggal jatuh tempo
  'Ukuran','TOP_Dari'        // v12.1: catatan ukuran per baris; TOP dihitung dari DOKUMEN (tanggal SO) atau KIRIM (tanggal barang benar-benar dikirim)
];

/* v9: daur ulang scrap → biji plastik lewat mesin chassen pabrik lain (jasa). Satu baris per batch kirim. */
HEADER[SHEET.DAUR] = [
  'ID','Waktu_Kirim','Waktu_Terima','Tanggal','Tanggal_Terima','Vendor','No_Surat_Jalan',
  'Total_Scrap_Kg','Total_Hasil_Kg','Susut_Kg','Susut_Persen','Status_Susut',
  'Nilai_Scrap','Biaya_Jasa','HPP_Total','HPP_Per_Kg','Status',
  'Dicatat_Oleh','Nama_Pencatat','Diterima_Oleh','Nama_Penerima',
  'Foto_Kirim_URL','Foto_Terima_URL','Catatan','Log_Edit',
  'ID_Kiriman'   // v13
];
HEADER[SHEET.DAUR_DETAIL] = [
  'ID','ID_Daur','Jenis','Kode_Item','Nama_Item','Qty_Kg','Harga_Per_Kg','Nilai','Waktu'
];
/* v13: kiriman (draft → surat jalan → kirim). Tidak ada rupiah. */
HEADER[SHEET.KIRIMAN] = [
  'ID','Jenis','Tujuan','No_Surat_Jalan','Status','Tanggal_Rencana','Tanggal_Kirim','Pengangkut','Total_Kg',
  'Foto_SJ_URL','Foto_SJ_ID','ID_Dokumen','Ref_Kirim',
  'Dibuat_Oleh','Nama_Pembuat','Waktu_Dibuat','Dikirim_Oleh','Nama_Pengirim','Waktu_Kirim','Catatan','Log_Edit'
];
HEADER[SHEET.KIRIMAN_DETAIL] = [
  'ID','ID_Kiriman','Kode_Item','Nama_Item','Qty_Kg','ID_SO','Waktu'
];

/* v13.6: satu baris per pembayaran. Jenis SO (uang masuk dari customer) / PO (uang keluar ke supplier) / LAIN (di luar SO & PO).
   Foto_URL + Foto_ID = bukti transfer (opsional). Metode SALDO_AWAL = dianggap lunas sebelum fitur dipakai (tidak ikut arus kas). */
HEADER[SHEET.KAS] = [
  'ID','Waktu','Tanggal','Arah','Jenis','Ref','Pihak','Kategori','Jumlah','Metode','Keterangan',
  'Foto_URL','Foto_ID','Status','Dicatat_Oleh','Nama_Pencatat','Catatan_Tinjau','Log_Edit'
];
HEADER[SHEET.LOG] = [
  'Waktu','Email','Aksi','Referensi','Detail'
];
/* v12 */
HEADER[SHEET.KONTAK_WA] = ['ID','Nama','Nomor','Aktif','Waktu','Dibuat_Oleh'];
HEADER[SHEET.DOKUMEN] = ['ID','Jenis','Nomor','Ref','Tanggal','Waktu','Dibuat_Oleh','Nama_Pembuat','Token','Data_JSON','Status','Log_Edit'];

HEADER[SHEET.SETTING] = [
  'Kunci','Nilai','Keterangan'
];

/* ------------------------------------------------------------------ *
 * ENUM
 * ------------------------------------------------------------------ */
var JENIS_PENERIMAAN = {
  MASUK : 'MASUK',   // ⓪ pembelian: Supplier → GBJ   (stok GBJ +)
  RETUR : 'RETUR'    //    retur    : GBJ → Supplier   (stok GBJ −)
};

var JENIS_PENGIRIMAN = {
  KELUAR      : 'KELUAR',       // ④ penjualan: GBJ → Customer   (stok GBJ −)
  RETUR_MASUK : 'RETUR_MASUK'   //    retur    : Customer → GBJ   (stok GBJ +)
};

var STATUS_TRANSFER = {
  MENUNGGU   : 'MENUNGGU',     // baru masuk, belum ditinjau
  DISETUJUI  : 'DISETUJUI',    // final
  DITANDAI   : 'DITANDAI',     // diarsipkan untuk direvisi nanti — TETAP dihitung di stok
  DIBATALKAN : 'DIBATALKAN'    // dibatalkan — TIDAK dihitung di stok
};

var MESIN        = { BLOWING: 'BLOWING', CUTTING: 'CUTTING' };                       // v10
var JENIS_SHIFT  = { AMBIL: 'AMBIL', HASIL: 'HASIL', BS: 'BS', PAKAI_ROLL: 'PAKAI_ROLL' }; // v10: baris detail laporan shift (per mesin)
var STATUS_SHIFT = { AKTIF: 'AKTIF', DIBATALKAN: 'DIBATALKAN' };
var STATUS_TUTUP = { DITUTUP: 'DITUTUP', DIBUKA: 'DIBUKA' };
var DAFTAR_SHIFT = ['1', '2'];                                                        // v10.1: 2 shift × 12 jam
var JAM_SHIFT    = { '1': '08.00–20.00', '2': '20.00–08.00' };
var STATUS_OPNAME_PROD = { AKTIF: 'AKTIF', DIBATALKAN: 'DIBATALKAN' };
var STATUS_DAUR      = { BERJALAN: 'BERJALAN', SELESAI: 'SELESAI', DIBATALKAN: 'DIBATALKAN' };   // v9
var JENIS_DAUR_DETAIL = { SCRAP: 'SCRAP', HASIL: 'HASIL' };                                       // v9: scrap keluar / biji plastik masuk

var JENIS_PERMINTAAN  = { EDIT: 'EDIT', BATAL: 'BATAL' };
var STATUS_PERMINTAAN = { MENUNGGU: 'MENUNGGU', DISETUJUI: 'DISETUJUI', DITOLAK: 'DITOLAK' };
var MAKS_MUNDUR_HARI  = 60;   // tanggal transaksi boleh dimundurkan maksimal sekian hari

var STATUS_PO      = { TERBUKA: 'TERBUKA', SEBAGIAN: 'SEBAGIAN', SELESAI: 'SELESAI', DIBATALKAN: 'DIBATALKAN' };
var STATUS_INVOICE = { MENUNGGU: 'MENUNGGU', VALID: 'VALID', DITOLAK: 'DITOLAK' };
var STATUS_SO      = STATUS_PO;   // TERBUKA / SEBAGIAN / SELESAI / DIBATALKAN

var KATEGORI_ITEM = {
  BAHAN_BAKU  : 'BAHAN_BAKU',  // biji plastik, pigmen, antifoam — diambil mesin blowing
  ROLL        : 'ROLL',        // v10: hasil blowing (setengah jadi), dipakai mesin cutting
  BARANG_JADI : 'BARANG_JADI', // polybag hasil cutting — dijual
  KEDUANYA    : 'KEDUANYA',
  SCRAP       : 'SCRAP'        // BS dari blowing & cutting → dikirim ke chassen → jadi biji plastik daur ulang
};
var KUALITAS = { KW: 'KW', SUPER: 'SUPER', SUPER_PLUS: 'SUPER_PLUS' };   // v10: nilai kolom Master_Item.Kualitas
var NAMA_KUALITAS = { KW: 'KW', SUPER: 'Super', SUPER_PLUS: 'Super Plus' };

var PERAN = { STAF: 'STAF', SUPERVISOR: 'SUPERVISOR', ADMIN: 'ADMIN' };
/* v11: akses per modul. ADMIN = semua. SUPERVISOR = modul yang tercantum di kolom Akses (kosong = semua).
   STAF = GUDANG saja. Laporan (termasuk harga/HPP) tetap untuk semua SUPERVISOR/ADMIN. */
var MODUL = { PO: 'PO', SO: 'SO', PRODUKSI: 'PRODUKSI', GUDANG: 'GUDANG', MANAJEMEN: 'MANAJEMEN', KEUANGAN: 'KEUANGAN' };   // v13.6: + KEUANGAN
var DAFTAR_MODUL = ['PO', 'SO', 'PRODUKSI', 'GUDANG', 'MANAJEMEN', 'KEUANGAN'];
var NAMA_MODUL = { PO: 'Pesanan pembelian (PO) & invoice', SO: 'Sales order (SO)', PRODUKSI: 'Laporan produksi & opname produksi',
                   GUDANG: 'Gudang: penerimaan, pengiriman, retur, rusak, daur ulang', MANAJEMEN: 'Manajemen: opname gudang, SKU, tutup bulan, aktivitas, backup',
                   KEUANGAN: 'Keuangan: pembayaran SO & PO, pendapatan / pengeluaran lain, laporan piutang & arus kas' };
var LOKASI = { GBJ: 'GBJ' };   // v9: satu gudang saja — pekerjaan berjalan di GBJ

var DEFAULT_SUSUT_CHASSEN_PERSEN     = 5.0;   // v9: susut normal scrap → biji plastik di mesin chassen
var DEFAULT_TOLERANSI_CHASSEN_PERSEN = 3.0;

/* ------------------------------------------------------------------ *
 * DUMMY DATA — ganti lewat sheet Master_Item / Master_Supplier
 * ------------------------------------------------------------------ */
var DUMMY_ITEM = [
  // [kode, nama, kategori, harga pokok/kg (Agustus 2026), stok awal, aktif, kualitas]
  // Bahan baku — diambil mesin blowing
  ['RM-BP-KW' ,'Biji Plastik KW',         KATEGORI_ITEM.BAHAN_BAKU , 13000, 0, 'YA', KUALITAS.KW],
  ['RM-BP-SUP','Biji Plastik Super',      KATEGORI_ITEM.BAHAN_BAKU , 15000, 0, 'YA', KUALITAS.SUPER],
  ['RM-BP-SPL','Biji Plastik Super Plus', KATEGORI_ITEM.BAHAN_BAKU , 15000, 0, 'YA', KUALITAS.SUPER_PLUS],
  ['RM-PG-KW' ,'Pigmen KW',               KATEGORI_ITEM.BAHAN_BAKU , 28000, 0, 'YA', ''],
  ['RM-PG-SPL','Pigmen Super Plus',       KATEGORI_ITEM.BAHAN_BAKU , 33300, 0, 'YA', ''],
  ['RM-AF'    ,'Antifoam',                KATEGORI_ITEM.BAHAN_BAKU , 13500, 0, 'YA', ''],
  ['RM-BP-DU' ,'Biji Plastik Daur Ulang', KATEGORI_ITEM.BAHAN_BAKU , '',    0, 'YA', ''],   // hasil chassen dari BS — harga dari biaya jasa
  // Roll (hasil blowing, setengah jadi) — dipakai mesin cutting
  ['WIP-ROLL-KW' ,'Roll KW',              KATEGORI_ITEM.ROLL       , '',    0, 'YA', KUALITAS.KW],
  ['WIP-ROLL-SUP','Roll Super',           KATEGORI_ITEM.ROLL       , '',    0, 'YA', KUALITAS.SUPER],
  ['WIP-ROLL-SPL','Roll Super Plus',      KATEGORI_ITEM.ROLL       , '',    0, 'YA', KUALITAS.SUPER_PLUS],
  // Barang jadi — polybag
  ['FG-PB-KW' ,'Polybag KW',              KATEGORI_ITEM.BARANG_JADI, '',    0, 'YA', KUALITAS.KW],
  ['FG-PB-SUP','Polybag Super',           KATEGORI_ITEM.BARANG_JADI, '',    0, 'YA', KUALITAS.SUPER],
  ['FG-PB-SPL','Polybag Super Plus',      KATEGORI_ITEM.BARANG_JADI, '',    0, 'YA', KUALITAS.SUPER_PLUS],
  // BS (scrap) dari blowing & cutting — dikirim ke chassen
  ['SCR-BS-KW' ,'BS KW',                  KATEGORI_ITEM.SCRAP      , '',    0, 'YA', KUALITAS.KW],
  ['SCR-BS-SUP','BS Super',               KATEGORI_ITEM.SCRAP      , '',    0, 'YA', KUALITAS.SUPER],
  ['SCR-BS-SPL','BS Super Plus',          KATEGORI_ITEM.SCRAP      , '',    0, 'YA', KUALITAS.SUPER_PLUS]
];

var DUMMY_SUPPLIER = [
  ['SUP-001','Supplier Biji Plastik (ganti nama)','Isi nama supplier sebenarnya','YA'],
  ['SUP-002','Supplier Pigmen & Antifoam (ganti nama)','','YA']
];

var DUMMY_CUSTOMER = [
  ['CUS-001','Customer Polybag 1 (ganti nama)','Isi nama customer sebenarnya','YA'],
  ['CUS-002','Customer Polybag 2 (ganti nama)','','YA']
];

/* Akun awal — GANTI PIN-nya setelah pilot. Kosongkan Email kalau pakai Gmail pribadi.
   ADMIN      = semua + kelola pengguna
   SUPERVISOR = review, HPP, opname, SKU, edit semua entri
   STAF       = input pergerakan barang */
var DUMMY_PENGGUNA = [
  ['', 'Admin',        PERAN.ADMIN,      'HQ',       '1234', 'YA', ''],
  ['', 'Direktur',     PERAN.ADMIN,      'HQ',       '2468', 'YA', ''],
  ['', 'Manager',      PERAN.SUPERVISOR, 'GBJ',      '1357', 'YA', ''],            // semua modul
  ['', 'Yansen',       PERAN.SUPERVISOR, 'Purchasing','2211', 'YA', 'PO,SO,GUDANG,KEUANGAN'],  // v12.0.1: PO & invoice + SO + semua pekerjaan gudang
  ['', 'Deny',         PERAN.SUPERVISOR, 'Sales',    '3322', 'YA', 'SO'],          // v11: sales order
  ['', 'Bastari',      PERAN.SUPERVISOR, 'Produksi', '4433', 'YA', 'PRODUKSI']     // v11: laporan shift & opname produksi
  /* v11.1: tidak ada akun Staff Gudang lagi — gudang dikerjakan Yansen. Peran STAF tetap tersedia di Admin → Pengguna. */
];

var DEFAULT_SETTING = [
  ['FOLDER_FOTO_ID','', 'ID folder Drive tempat foto bukti disimpan (diisi otomatis)'],
  ['OCR_AKTIF','YA','Auto-baca surat jalan pembelian (butuh Advanced Drive Service)'],
  ['WAJIB_SJ_KELUAR','TIDAK','YA = wajib isi no. surat jalan / DO saat barang keluar. TIDAK (bawaan v12.3) = opsional, bisa diisi belakangan lewat Ubah'],
  ['OCR_BAHASA','id','Bahasa OCR'],
  ['BAHASA_DEFAULT','id','Bahasa awal UI: id / en'],
  ['PAKSA_LOGIN_MANUAL','YA','YA = semua orang (termasuk pemilik Sheet) login dengan Nama + PIN dari Master_Pengguna. TIDAK = email Google yang terdaftar langsung masuk tanpa PIN.'],
  ['AKSES_TERBUKA','TIDAK','YA = nama yang belum terdaftar tetap boleh masuk sebagai PERAN_DEFAULT. TIDAK = hanya akun di Master_Pengguna (disarankan).'],
  ['PERAN_DEFAULT','STAF','Peran untuk email yang belum terdaftar (kalau AKSES_TERBUKA = YA)'],
  ['PIN_SUPERVISOR','2468','PIN darurat supervisor (hanya untuk nama yang BELUM terdaftar). Lebih baik isi PIN per user di Master_Pengguna. GANTI PIN INI.'],
  ['BIAYA_PROSES_PER_KG','2500','Biaya proses (tenaga, listrik, gas, dll) per kg biji plastik yang masuk produksi (blowing). Dipakai untuk HPP & COGS bulanan.'],
  ['MATA_UANG','Rp','Simbol mata uang di tampilan HPP'],
  ['METODE_HPP','RATA','v10: RATA = harga rata-rata tertimbang dari pembelian (bergerak). MASTER = harga tetap dari Master_Item.'],
  ['WAJIB_PO','TIDAK','YA = penerimaan barang harus merujuk PO. TIDAK = boleh tanpa PO (ditandai TANPA PO).'],
  ['MAKS_EDIT_HARI','30','Entri lebih tua dari sekian hari (dari tanggal transaksi) tidak bisa diubah/dibatalkan siapa pun — periode dianggap ditutup.'],
  ['LEAD_TIME_HARI','7','Lama pesan sampai barang datang (hari). Dipakai untuk peringatan "perlu beli": stok habis sebelum lead time.'],
  ['SUSUT_CHASSEN_PERSEN','5','v9: susut normal saat scrap digiling di mesin chassen jadi biji plastik (%). Susut = scrap dikirim − biji plastik diterima.'],
  ['TOLERANSI_CHASSEN_PERSEN','3','v9: toleransi di atas susut normal chassen (%). Lebih dari normal + toleransi = SUSUT TINGGI.'],
  /* v12: satuan bal & kop dokumen (diubah Yansen lewat Admin → Dokumen) */
  ['KG_PER_BAL','25','v12: 1 bal = sekian kg (pilihan satuan bal di form SO / PO / penerimaan / pengiriman; disimpan tetap kg)'],
  ['PERUSAHAAN_NAMA','H-Plast','v12: nama perusahaan di kop invoice / PO'],
  ['PERUSAHAAN_ALAMAT','','v12: alamat di kop dokumen'],
  ['PERUSAHAAN_TELP','','v12: telepon / WA di kop dokumen'],
  ['PERUSAHAAN_EMAIL','','v12: email di kop dokumen'],
  ['PERUSAHAAN_BANK','','v12: rekening pembayaran (bank, nomor, atas nama) di invoice'],
  ['DOK_CATATAN_INVOICE','','v12: catatan bawah invoice (syarat pembayaran dll)'],
  ['DOK_CATATAN_PO','','v12: catatan bawah dokumen PO'],
  /* v13.6: kategori pendapatan / pengeluaran lain (dipisah titik koma) */
  ['KAS_KATEGORI_MASUK','Penjualan BS / afval; Ongkos kirim ditagih ke customer; Lain-lain','v13.6: pilihan kategori pendapatan lain (pisahkan dengan titik koma)'],
  ['KAS_KATEGORI_KELUAR','Gaji & upah; Listrik & air; Ongkos kirim / transport; Perawatan mesin; Jasa chassen; Top up kas kecil; Lain-lain','v13.6: pilihan kategori pengeluaran lain (pisahkan dengan titik koma)']
];

/* ------------------------------------------------------------------ *
 * SETUP — jalankan sekali
 * ------------------------------------------------------------------ */
function setupSistem() {
  lupakanMemo_();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error('Script harus terikat ke Google Sheet (Extensions > Apps Script dari dalam Sheet).');

  Object.keys(SHEET).forEach(function (k) {
    var nama = SHEET[k];
    var sh = ss.getSheetByName(nama) || ss.insertSheet(nama);
    var head = HEADER[nama];
    sh.getRange(1, 1, 1, head.length).setValues([head]);
    sh.getRange(1, 1, 1, head.length)
      .setFontWeight('bold').setBackground('#1f2937').setFontColor('#ffffff');
    sh.setFrozenRows(1);
    if (sh.getMaxColumns() > head.length) {
      sh.deleteColumns(head.length + 1, sh.getMaxColumns() - head.length);
    }
  });

  seedJika(ss, SHEET.ITEM, DUMMY_ITEM);
  seedJika(ss, SHEET.SUPPLIER, DUMMY_SUPPLIER);
  seedJika(ss, SHEET.CUSTOMER, DUMMY_CUSTOMER);
  seedJika(ss, SHEET.SETTING, DEFAULT_SETTING);

  var email = Session.getActiveUser().getEmail();
  var shU = ss.getSheetByName(SHEET.PENGGUNA);
  if (shU.getLastRow() < 2) {
    if (email) shU.appendRow([email, email.split('@')[0], PERAN.ADMIN, 'HQ', '', 'YA']);
    DUMMY_PENGGUNA.forEach(function (r) { shU.appendRow(r); });
    lupakanMemo_(SHEET.PENGGUNA);
  }

  var folder = ambilAtauBuatFolder_();
  setSetting_('FOLDER_FOTO_ID', folder.getId());

  Object.keys(SHEET).forEach(function (k) {
    ss.getSheetByName(SHEET[k]).autoResizeColumns(1, HEADER[SHEET[k]].length);
  });

  ss.setSpreadsheetTimeZone(APP.zona);
  catatLog_('SETUP', '', 'Sistem disiapkan v' + APP.versi);

  return 'Setup selesai. Folder foto: ' + folder.getUrl();
}

function seedJika(ss, nama, rows) {
  lupakanMemo_();
  var sh = ss.getSheetByName(nama);
  if (sh.getLastRow() >= 2) return;
  if (!rows.length) return;
  sh.getRange(2, 1, rows.length, rows[0].length).setValues(rows);
  lupakanMemo_(nama);
}

/**
 * Ganti isi Master_Item, Master_Supplier, Master_Customer & Master_Standar_Susut dengan daftar DUMMY_* di file ini.
 * Hanya boleh saat belum ada transaksi (aman untuk setup awal / ganti daftar SKU sebelum go-live).
 */
function seedUlangMaster() {
  lupakanMemo_();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  [SHEET.PENERIMAAN, SHEET.PENGIRIMAN, SHEET.SHIFT, SHEET.OPNAME, SHEET.PO, SHEET.KERUSAKAN, SHEET.DAUR, SHEET.OPNAME_PROD].forEach(function (n) {
    var sh = ss.getSheetByName(n);
    if (sh && sh.getLastRow() >= 2) throw new Error('Sudah ada transaksi di ' + n + '. Ubah SKU lewat menu Admin > SKU, jangan seed ulang.');
  });
  [[SHEET.ITEM, DUMMY_ITEM],
   [SHEET.SUPPLIER, DUMMY_SUPPLIER], [SHEET.CUSTOMER, DUMMY_CUSTOMER]].forEach(function (pair) {
    var sh = ss.getSheetByName(pair[0]);
    if (sh.getLastRow() >= 2) sh.deleteRows(2, sh.getLastRow() - 1);
    sh.getRange(2, 1, pair[1].length, pair[1][0].length).setValues(pair[1]);
  });
  lupakanMemo_();
  catatLog_('SEED_ULANG_MASTER', '', DUMMY_ITEM.length + ' item, ' + DUMMY_SUPPLIER.length + ' supplier, ' + DUMMY_CUSTOMER.length + ' customer');
}

/**
 * Reset untuk go-live: HAPUS SEMUA transaksi uji coba (penerimaan, pengiriman,
 * pekerjaan, detail, opname, PO, SO, daur ulang), lalu isi ulang master dari DUMMY_*. Log_Audit & pengguna tetap.
 * Jalankan manual dari editor SEKALI sebelum sistem dipakai sungguhan. Tidak bisa dipanggil dari app.
 */
function resetUntukGoLive() {
  lupakanMemo_();
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  [SHEET.PENERIMAAN, SHEET.PENGIRIMAN, SHEET.SHIFT, SHEET.SHIFT_DETAIL, SHEET.OPNAME,
   SHEET.PERMINTAAN, SHEET.PO, SHEET.INVOICE, SHEET.KERUSAKAN, SHEET.SO, SHEET.DAUR, SHEET.DAUR_DETAIL, SHEET.TUTUP, SHEET.OPNAME_PROD,
   SHEET.KIRIMAN, SHEET.KIRIMAN_DETAIL, SHEET.KAS].forEach(function (n) {
    var sh = ss.getSheetByName(n);
    if (sh && sh.getLastRow() >= 2) sh.deleteRows(2, sh.getLastRow() - 1);
  });
  lupakanMemo_();
  catatLog_('RESET_GO_LIVE', '', 'Semua transaksi uji coba dihapus');
  seedUlangMaster();
}

/**
 * Hapus semua transaksi yang TANGGALNYA sebelum `tanggal` (YYYY-MM-DD) — untuk membuang data uji coba
 * saat pemakaian sungguhan sudah mulai di tengah jalan. Master (item/supplier/customer), pengguna,
 * pengaturan dan log TIDAK disentuh (beda dengan resetUntukGoLive yang menghapus semua + menyemai ulang master).
 * Detail shift / daur ulang ikut induknya; tutup bulan dihapus kalau bulannya sebelum bulan batas.
 * Hanya dari /admin/jalankan (kunci admin), bukan dari aplikasi. Aman diulang.
 */
function hapusTransaksiSebelum(tanggal) {
  var cut = String(tanggal || '').slice(0, 10);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(cut)) throw new Error('Tanggal batas harus YYYY-MM-DD.');
  lupakanMemo_();
  var ss = SpreadsheetApp.getActiveSpreadsheet(), ringkas = {}, induk = {};
  function tgl(v) {
    if (!v) return '';
    if (Object.prototype.toString.call(v) === '[object Date]') return tglStr_(v);
    var s = String(v);
    if (/^\d{4}-\d{2}-\d{2}T/.test(s)) { var d = new Date(s); return isNaN(d) ? s.slice(0, 10) : tglStr_(d); }
    return s.slice(0, 10);
  }
  function sebelum(kol) { return function (r) { var t = tgl(r[kol]); return !!t && t < cut; }; }
  function hapus(nama, cocok) {
    var sh = ss.getSheetByName(nama); if (!sh) return [];
    var target = baca_(nama).filter(cocok);
    target.map(function (r) { return r._baris; }).sort(function (a, b) { return b - a; }).forEach(function (b) { sh.deleteRow(b); });
    ringkas[nama] = target.length;
    lupakanMemo_(nama);
    return target;
  }
  hapus(SHEET.PENERIMAAN, sebelum('Tanggal'));
  hapus(SHEET.PENGIRIMAN, sebelum('Tanggal'));
  hapus(SHEET.SHIFT, sebelum('Tanggal')).forEach(function (r) { induk[r.ID] = 1; });
  hapus(SHEET.SHIFT_DETAIL, function (r) { return !!induk[r.ID_Shift]; });
  induk = {};
  hapus(SHEET.DAUR, sebelum('Tanggal')).forEach(function (r) { induk[r.ID] = 1; });
  hapus(SHEET.DAUR_DETAIL, function (r) { return !!induk[r.ID_Daur]; });
  hapus(SHEET.OPNAME, sebelum('Tanggal'));
  hapus(SHEET.OPNAME_PROD, sebelum('Tanggal'));
  hapus(SHEET.PO, sebelum('Tanggal'));
  hapus(SHEET.INVOICE, sebelum('Tanggal'));
  hapus(SHEET.KERUSAKAN, sebelum('Tanggal'));
  hapus(SHEET.SO, sebelum('Tanggal'));
  hapus(SHEET.KAS, sebelum('Tanggal'));
  induk = {};   // v13: DO / kiriman (draft) ikut tanggal rencananya
  hapus(SHEET.KIRIMAN, sebelum('Tanggal_Rencana')).forEach(function (r) { induk[r.ID] = 1; });
  hapus(SHEET.KIRIMAN_DETAIL, function (r) { return !!induk[r.ID_Kiriman]; });
  hapus(SHEET.TUTUP, function (r) { return String(r.Bulan || '') < cut.slice(0, 7); });
  hapus(SHEET.PERMINTAAN, sebelum('Waktu'));
  lupakanMemo_();
  var total = 0; Object.keys(ringkas).forEach(function (k) { total += ringkas[k]; });
  catatLog_('HAPUS_DATA_UJI', cut, total + ' baris sebelum ' + cut + ' dihapus: ' + JSON.stringify(ringkas));
  return { batas: cut, total: total, dihapus: ringkas };
}

/**
 * v12.8: Gabungkan item duplikat — semua transaksi item `dari` dipindah ke item `ke`, lalu `dari` dinonaktifkan.
 * Dipakai saat staf membuat item baru padahal sudah ada (mis. "Biji PE A1" ternyata = Biji Plastik Super).
 * Yang dipindah: penerimaan, pengiriman, detail shift (kualitas ikut item tujuan), opname, PO, SO, kerusakan,
 * detail daur ulang. Stok_Awal `dari` ditambahkan ke `ke`. Snapshot dokumen (invoice/PO yang sudah terbit) TIDAK diubah.
 * HPP pengiriman/kerusakan dihitung ulang dari mesin rata-rata. Hanya dari /admin/jalankan (kunci admin). Aman diulang.
 */
function gabungItem(dari, ke) {
  dari = String(dari || '').trim().toUpperCase(); ke = String(ke || '').trim().toUpperCase();
  if (!dari || !ke) throw new Error('Butuh kode item asal dan tujuan.');
  if (dari === ke) throw new Error('Kode asal dan tujuan sama.');
  lupakanMemo_();
  var a = null, b = null;
  baca_(SHEET.ITEM).forEach(function (r) {
    var k = String(r.Kode_Item || '').toUpperCase();
    if (k === dari) a = r; if (k === ke) b = r;
  });
  if (!a) throw new Error('Item asal tidak ditemukan: ' + dari);
  if (!b) throw new Error('Item tujuan tidak ditemukan: ' + ke);
  if (String(b.Aktif).toUpperCase() === 'TIDAK') throw new Error('Item tujuan nonaktif: ' + ke);
  if (a.Kategori !== b.Kategori) throw new Error('Kategori berbeda (' + a.Kategori + ' vs ' + b.Kategori + ') — tidak digabung.');
  var ringkas = {}, total = 0;
  [SHEET.PENERIMAAN, SHEET.PENGIRIMAN, SHEET.SHIFT_DETAIL, SHEET.OPNAME, SHEET.PO, SHEET.KERUSAKAN, SHEET.SO, SHEET.DAUR_DETAIL, SHEET.KIRIMAN_DETAIL].forEach(function (nama) {
    var n = 0;
    baca_(nama).forEach(function (r) {
      if (String(r.Kode_Item || '').toUpperCase() !== dari) return;
      var ubah = { Kode_Item: b.Kode_Item, Nama_Item: b.Nama_Item };
      if (nama === SHEET.SHIFT_DETAIL) ubah.Kualitas = b.Kualitas || '';
      ubahBaris_(nama, r._baris, ubah); n++;
    });
    if (n) ringkas[nama] = n;
    total += n;
    lupakanMemo_(nama);
  });
  var stokAwal = angka_(a.Stok_Awal);
  if (stokAwal) ubahBaris_(SHEET.ITEM, b._baris, { Stok_Awal: angka_(b.Stok_Awal) + stokAwal });
  ubahBaris_(SHEET.ITEM, a._baris, { Aktif: 'TIDAK', Stok_Awal: 0 });
  lupakanMemo_();
  var hpp = null;
  try { hpp = hitungUlangHpp_(); } catch (e) { hpp = { error: e.message }; }
  catatLog_('GABUNG_ITEM', dari + ' → ' + ke, total + ' baris dipindah' + (stokAwal ? ', stok awal ' + stokAwal + ' kg' : '') + '; ' + a.Nama_Item + ' dinonaktifkan: ' + JSON.stringify(ringkas));
  return { dari: dari, ke: ke, namaDari: a.Nama_Item, namaKe: b.Nama_Item, total: total, dipindah: ringkas, stokAwal: stokAwal, hpp: hpp };
}

function ambilAtauBuatFolder_() {
  var id = getSetting_('FOLDER_FOTO_ID');
  if (id) { try { return DriveApp.getFolderById(id); } catch (e) {} }
  var it = DriveApp.getFoldersByName(APP.folderFoto);
  return it.hasNext() ? it.next() : DriveApp.createFolder(APP.folderFoto);
}

/* ==== Server.gs ==== */
/**********************************************************************
 * IPC — Inventory & Production Control (v10)
 * File 2 : Server.gs
 *
 * SEMUA QTY DALAM KILOGRAM.
 **********************************************************************/

/* ================= WEB APP ENTRY ================= */

function doGet(e) {
  var t = HtmlService.createTemplateFromFile('Index');
  t.bahasaAwal = getSetting_('BAHASA_DEFAULT') || 'id';
  return t.evaluate()
    .setTitle('IPC — Inventory & Production Control')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function include(nama) {
  return HtmlService.createHtmlOutputFromFile(nama).getContent();
}

/* ================= API JSON (untuk frontend GitHub Pages) =================
 * Frontend statis di GitHub memanggil POST {fn, args} ke URL /exec ini.
 * Content-Type text/plain -> tidak kena preflight CORS. Balasan JSON.
 * Hanya fungsi di daftar putih (RPC_WL) yang boleh dipanggil. */
var RPC_WL = {
  getKonteks:1, simpanPenerimaan:1, simpanPengiriman:1,
  riwayatInput:1, ambilEntri:1, simpanEditEntri:1, batalkanEntriSendiri:1, tambahFoto:1,
  /* v12 */ pengaturanDokumen:1, simpanPengaturanDokumen:1, daftarKontakWa:1, simpanKontakWa:1, hapusKontakWa:1, buatDokumen:1, daftarDokumen:1, batalkanDokumen:1,
  antrianReview:1, tinjauTransfer:1, daftarPermintaan:1, tinjauPermintaan:1,
  laporanStok:1, riwayatPenerimaan:1, laporanPenjualan:1,
  kalender:1, ocrSuratJalan:1,
  daftarPengguna:1, simpanPengguna:1, aktivitasStaf:1,
  daftarSku:1, simpanSku:1, hapusSku:1,
  siapkanOpname:1, simpanOpname:1, riwayatOpname:1,
  /* v7 */
  simpanPo:1, ubahPo:1, batalkanPo:1, hapusPo:1, daftarPo:1, poTerbuka:1, returTersedia:1,
  ringkasanPo:1, simpanInvoice:1, validasiInvoice:1, daftarInvoice:1,
  laporanNilaiStok:1, hitungUlangHpp:1,
  simpanKerusakan:1, daftarKerusakan:1, tinjauKerusakan:1,
  diagnosa:1, prediksiBeli:1,
  simpanSo:1, ubahSo:1, batalkanSo:1, hapusSo:1, daftarSo:1, soTerbuka:1, gabungSo:1, pisahSo:1, tambahBarisSo:1, eksporBulanan:1, statusBackup:1,
  /* v9 */
  tambahMaster:1, mulaiDaurUlang:1, selesaikanDaurUlang:1, daftarDaurUlang:1, ambilDaurUlang:1,
  ubahDaurUlang:1, batalkanDaurUlang:1, laporanDaurUlang:1,
  /* v10: laporan shift produksi, laporan produksi, tutup bulan (COGS periodik) */
  konfigurasiShift:1, simpanLaporanShift:1, daftarLaporanShift:1, ambilLaporanShift:1, ubahLaporanShift:1, batalkanLaporanShift:1,
  laporanProduksi:1, laporanBulanan:1, tutupBulan:1, bukaBulan:1, daftarTutupBulan:1,
  simpanOpnameProduksi:1, daftarOpnameProduksi:1, rekonsiliasiProduksi:1,
  /* v13: alur kirim (draft → surat jalan → kirim → foto SJ) */
  siapkanKiriman:1, ubahKiriman:1, kirimKiriman:1, batalkanKiriman:1, daftarKiriman:1, ambilKiriman:1, fotoSj:1,
  /* v13.1: Buat DO opsional — Kirim langsung dari SO / layar DO / daur (DO + kirim dalam satu panggilan) */
  kirimLangsung:1,
  /* v13.6: keuangan — pembayaran SO / PO, pendapatan & pengeluaran lain, perjalanan dokumen, laporan */
  simpanKas:1, ubahKas:1, batalkanKas:1, fotoKas:1, daftarKas:1, perjalananDok:1, laporanKeuangan:1, buatLaporanKeuangan:1,
  /* v13.8: laporan per tab di menu Laporan (Laporan.gs) */
  katalogLaporan:1, laporanMenu:1, buatLaporanMenu:1
};

function doPost(e) {
  var out = { ok:false }, idKlien = '', cache = null;
  try {
    var body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    var fn = String(body.fn || '');
    if (!RPC_WL[fn]) throw new Error('Fungsi tidak dikenal: ' + fn);
    var f = globalThis[fn];
    if (typeof f !== 'function') throw new Error('Fungsi tidak tersedia: ' + fn);
    /* Idempotensi: frontend mengirim idKlien unik per aksi. Kalau balasan hilang di jalan
       (jaringan putus / redirect nyasar) dan frontend mengulang, permintaan yang sama TIDAK
       dijalankan dua kali — hasil pertama dikembalikan dari cache (10 menit). */
    idKlien = String(body.idKlien || '').replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64);
    if (idKlien) {
      try { cache = CacheService.getScriptCache(); var ada = cache.get('rq:' + idKlien); if (ada) return jsonOut_(ada); } catch (x) { cache = null; }
    }
    out.ok = true;
    out.data = f.apply(null, body.args || []);
  } catch (err) {
    out.ok = false;
    out.error = (err && err.message) ? err.message : String(err);
  }
  var teks = JSON.stringify(out);
  if (idKlien && cache && out.ok && teks.length < 90000) { try { cache.put('rq:' + idKlien, teks, 600); } catch (x) {} }
  return jsonOut_(teks);
}
function jsonOut_(teks) { return ContentService.createTextOutput(teks).setMimeType(ContentService.MimeType.JSON); }

/* ================= UTIL SHEET ================= */

function ss_() { return SpreadsheetApp.getActiveSpreadsheet(); }

function sheet_(nama) {
  var sh = ss_().getSheetByName(nama);
  if (!sh) {
    var head = HEADER[nama];
    if (!head) throw new Error('Sheet "' + nama + '" belum ada. Jalankan setupSistem() dulu.');
    sh = ss_().insertSheet(nama);                       // sheet baru (mis. Permintaan_Ubah) dibuat otomatis
    sh.getRange(1, 1, 1, head.length).setValues([head]);
    sh.setFrozenRows(1);
  }
  return sh;
}

var KOLOM_TANGGAL_ = /^(Tanggal|Tanggal_Invoice|Perkiraan_Datang|Tanggal_Kirim|Tanggal_Terima|Jatuh_Tempo|Tanggal_Rencana)$/;
/* Memo per eksekusi: satu sheet dibaca dari Spreadsheet sekali saja per request
   (getKonteks dulu membaca sheet yang sama berulang kali -> 6-10 detik). Dibuang setiap ada tulis. */
var MEMO_BACA_ = {};
function lupakanMemo_(nama) { if (nama) delete MEMO_BACA_[nama]; else { MEMO_BACA_ = {}; BATCH_DICOBA_ = false; } }
function salinBaris_(r) { var o = {}; for (var k in r) o[k] = r[k]; return o; }
var BATCH_DICOBA_ = false;
function baca_(nama) {
  if (MEMO_BACA_[nama]) return MEMO_BACA_[nama].map(salinBaris_);
  if (!BATCH_DICOBA_) {                     // sekali per request: tarik semua sheet dalam 1 panggilan API
    BATCH_DICOBA_ = true;
    try { bacaSemuaBatch_(); } catch (e) { /* jatuh ke getValues per sheet */ }
    if (MEMO_BACA_[nama]) return MEMO_BACA_[nama].map(salinBaris_);
  }
  var out = bacaSheet_(nama);
  MEMO_BACA_[nama] = out;
  return out.map(salinBaris_);
}

/* Sheets API (advanced service "Sheets" v4): semua sheet sekaligus lewat batchGet.
   ~0,3 dtk untuk 18 sheet, dibanding ~0,15 dtk x 18 kalau getValues satu-satu. */
var KOLOM_WAKTU_ = /^Waktu/;
var SERIAL_EPOCH_ = 25569;                  // 1970-01-01 dalam hari serial Sheets (basis 1899-12-30)
function offsetZonaMs_(ms) {
  var z = Utilities.formatDate(new Date(ms), APP.zona, 'Z');   // '+0700'
  var m = /^([+-])(\d\d)(\d\d)$/.exec(z); if (!m) return 0;
  return (m[1] === '-' ? -1 : 1) * (parseInt(m[2], 10) * 60 + parseInt(m[3], 10)) * 60000;
}
function serialKeDate_(serial) {
  var ms = Math.round((serial - SERIAL_EPOCH_) * 86400000);   // seolah-olah UTC
  return new Date(ms - offsetZonaMs_(ms));                    // geser ke zona spreadsheet
}
function bacaSemuaBatch_() {
  if (typeof Sheets === 'undefined' || !Sheets.Spreadsheets || !Sheets.Spreadsheets.Values) return false;
  var ss = ss_(), ada = {};
  ss.getSheets().forEach(function (sh) { ada[sh.getName()] = true; });
  var daftar = Object.keys(SHEET).map(function (k) { return SHEET[k]; }).filter(function (n) { return ada[n] && HEADER[n]; });
  if (!daftar.length) return false;
  var res = Sheets.Spreadsheets.Values.batchGet(ss.getId(), {
    ranges: daftar.map(function (n) { return "'" + n + "'"; }),
    valueRenderOption: 'UNFORMATTED_VALUE', dateTimeRenderOption: 'SERIAL_NUMBER'
  });
  var vrs = (res && res.valueRanges) || [];
  if (vrs.length !== daftar.length) return false;
  daftar.forEach(function (nama, idx) {
    var head = HEADER[nama], vals = vrs[idx].values || [], out = [];
    for (var i = 1; i < vals.length; i++) {                   // baris 0 = header
      var row = vals[i] || [];
      if (row.join('') === '') continue;
      var o = { _baris: i + 1 };
      for (var c = 0; c < head.length; c++) {
        var v = row[c]; if (v === undefined || v === null) v = '';
        if (typeof v === 'number') {
          if (KOLOM_WAKTU_.test(head[c])) v = serialKeDate_(v);
          else if (KOLOM_TANGGAL_.test(head[c])) v = tglStr_(serialKeDate_(v));
        } else if (KOLOM_TANGGAL_.test(head[c]) && Object.prototype.toString.call(v) === '[object Date]') v = tglStr_(v);
        o[head[c]] = v;
      }
      out.push(o);
    }
    MEMO_BACA_[nama] = out;
  });
  return true;
}
function bacaSheet_(nama) {
  var sh = sheet_(nama);
  var lastRow = sh.getLastRow();
  var head = HEADER[nama];
  if (lastRow < 2) return [];
  var val = sh.getRange(2, 1, lastRow - 1, head.length).getValues();
  var out = [];
  for (var i = 0; i < val.length; i++) {
    if (val[i].join('') === '') continue;
    var o = { _baris: i + 2 };
    for (var c = 0; c < head.length; c++) {
      var v = val[i][c];
      /* Sheets mengubah teks 'YYYY-MM-DD' jadi Date; kolom tanggal selalu dinormalkan kembali ke string */
      if (KOLOM_TANGGAL_.test(head[c]) && Object.prototype.toString.call(v) === '[object Date]') v = tglStr_(v);
      o[head[c]] = v;
    }
    out.push(o);
  }
  return out;
}

function tambah_(nama, obj) {
  var head = HEADER[nama];
  var row = head.map(function (h) { return (obj[h] === undefined || obj[h] === null) ? '' : obj[h]; });
  sheet_(nama).appendRow(row);
  lupakanMemo_(nama);
  return row;
}

function ubahBaris_(nama, baris, obj) {
  var head = HEADER[nama];
  var sh = sheet_(nama);
  Object.keys(obj).forEach(function (k) {
    var idx = head.indexOf(k);
    if (idx >= 0) sh.getRange(baris, idx + 1).setValue(obj[k]);
  });
  lupakanMemo_(nama);
}

function getSetting_(kunci) {
  try {
    var rows = baca_(SHEET.SETTING);
    for (var i = 0; i < rows.length; i++) if (rows[i].Kunci === kunci) return String(rows[i].Nilai);
  } catch (e) {}
  return '';
}

function setSetting_(kunci, nilai) {
  var sh = sheet_(SHEET.SETTING);
  var rows = baca_(SHEET.SETTING);
  lupakanMemo_(SHEET.SETTING);
  for (var i = 0; i < rows.length; i++) {
    if (rows[i].Kunci === kunci) { sh.getRange(rows[i]._baris, 2).setValue(nilai); return; }
  }
  sh.appendRow([kunci, nilai, '']);
}

function catatLog_(aksi, ref, detail) {
  try {
    tambah_(SHEET.LOG, { Waktu: new Date(), Email: emailAktif_(), Aksi: aksi, Referensi: ref, Detail: detail });
  } catch (e) {}
}

function emailAktif_() {
  var e = '';
  try { e = Session.getActiveUser().getEmail(); } catch (err) {}
  return e || 'anonim';
}

function tglStr_(d) { return Utilities.formatDate(d || new Date(), APP.zona, 'yyyy-MM-dd'); }
/** v12.10: tanggal transaksi sebuah baris ('yyyy-MM-dd'); baris lama tanpa Tanggal → tanggal dari Waktu. */
function tglBaris_(r) { var s = String(r.Tanggal || '').slice(0, 10); return /^\d{4}-\d{2}-\d{2}$/.test(s) ? s : tglStr_(new Date(r.Waktu)); }

/** Tanggal transaksi: default hari ini; boleh dimundurkan (lupa input kemarin) maks MAKS_MUNDUR_HARI, tidak boleh ke depan. */
function tglValid_(s) {
  var hariIni = tglStr_(new Date());
  s = String(s || '').trim();
  if (!s) return hariIni;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error('Format tanggal harus YYYY-MM-DD.');
  if (s > hariIni) throw new Error('Tanggal tidak boleh di masa depan.');
  var batas = new Date(); batas.setDate(batas.getDate() - MAKS_MUNDUR_HARI);
  if (s < tglStr_(batas)) throw new Error('Tanggal terlalu lama (maks ' + MAKS_MUNDUR_HARI + ' hari ke belakang).');
  if (bulanTertutup_(s)) throw new Error('Bulan ' + s.slice(0, 7) + ' sudah ditutup — transaksi bertanggal di bulan itu tidak bisa ditambah.');
  return s;
}

var ID_URUT_ = Math.floor(Math.random() * 900);
function buatId_(prefix) {
  /* acak + berurutan: dua ID dalam detik yang sama tidak pernah sama (sampai 900 ID/detik) */
  ID_URUT_ = (ID_URUT_ + 1) % 900;
  return prefix + '-' + Utilities.formatDate(new Date(), APP.zona, 'yyMMdd-HHmmss') + '-' + (100 + ID_URUT_);
}

function angka_(v) {
  if (v === '' || v === null || v === undefined) return 0;
  var n = parseFloat(String(v).replace(/,/g, '.'));
  return isNaN(n) ? 0 : n;
}

function bulat_(n, d) {
  var f = Math.pow(10, d === undefined ? 2 : d);
  return Math.round(n * f) / f;
}

function jam_(d) { return Utilities.formatDate(new Date(d), APP.zona, 'dd MMM HH:mm'); }

/* ================= PENGGUNA & AKSES ================= */

/**
 * ident = { nama, pin } — dipakai kalau akun staff bukan Google Workspace
 * satu domain, sehingga Apps Script tidak bisa membaca emailnya.
 */
function penggunaSaatIni_(ident) {
  pastikanSkema_();
  ident = ident || {};
  var email = emailAktif_();
  var emailAda = email && email !== 'anonim';
  // PAKSA_LOGIN_MANUAL = YA (default): semua orang, termasuk pemilik Sheet, login dengan Nama + PIN.
  var paksaManual = (getSetting_('PAKSA_LOGIN_MANUAL') || 'YA').toUpperCase() === 'YA';
  if (paksaManual) emailAda = false;

  if (emailAda) {
    var rows = baca_(SHEET.PENGGUNA);
    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i].Email).toLowerCase().trim() === email.toLowerCase() &&
          String(rows[i].Aktif).toUpperCase() !== 'TIDAK') {
        return { email: email, nama: rows[i].Nama || email, peran: rows[i].Peran || PERAN.STAF,
                 lokasi: rows[i].Lokasi || '', terdaftar: true, identitasManual: false,
                 akses: aksesPengguna_(rows[i].Peran || PERAN.STAF, rows[i].Akses) };
      }
    }
    var terbuka = (getSetting_('AKSES_TERBUKA') || 'YA').toUpperCase() === 'YA';
    if (!terbuka) throw new Error('Akses ditolak. Email ' + email + ' belum terdaftar di Master_Pengguna.');
    var peranT = getSetting_('PERAN_DEFAULT') || PERAN.STAF;
    return { email: email, nama: email.split('@')[0], peran: peranT,
             lokasi: '', terdaftar: false, identitasManual: false, akses: aksesPengguna_(peranT, '') };
  }

  var nama = String(ident.nama || '').trim();
  var pin  = String(ident.pin || '').trim();
  var peran = getSetting_('PERAN_DEFAULT') || PERAN.STAF;
  var lokasi = '';
  var terdaftar = false;
  var aksesTeks = '';

  if (nama) {
    var pr = baca_(SHEET.PENGGUNA);
    for (var j = 0; j < pr.length; j++) {
      if (String(pr[j].Nama).toLowerCase().trim() !== nama.toLowerCase()) continue;
      if (String(pr[j].Aktif).toUpperCase() === 'TIDAK') throw new Error('Akun "' + nama + '" dinonaktifkan. Hubungi admin.');
      var pinUser = String(pr[j].PIN || '').trim();
      if (!pinUser) throw new Error('Akun "' + pr[j].Nama + '" belum punya PIN. Minta admin mengatur PIN di menu Admin > Pengguna.');
      if (pin !== pinUser) throw new Error('PIN salah untuk ' + pr[j].Nama + '.');
      nama = String(pr[j].Nama);          // pakai ejaan resmi
      peran = pr[j].Peran || peran;
      lokasi = pr[j].Lokasi || '';
      aksesTeks = pr[j].Akses || '';
      terdaftar = true;
      break;
    }
    if (!terdaftar) {
      var terbukaM = (getSetting_('AKSES_TERBUKA') || 'YA').toUpperCase() === 'YA';
      if (!terbukaM) throw new Error('Nama "' + nama + '" belum terdaftar. Minta admin menambahkan kamu.');
      var pinDarurat = String(getSetting_('PIN_SUPERVISOR') || '').trim();
      if (pinDarurat && pin === pinDarurat) peran = PERAN.SUPERVISOR;
    }
  }

  return { email: '', nama: nama || '(belum diisi)', peran: peran, lokasi: lokasi,
           terdaftar: terdaftar, identitasManual: true, perluNama: !nama, akses: aksesPengguna_(peran, aksesTeks) };
}

/* v11: akses per modul. ADMIN = semua; STAF = GUDANG; SUPERVISOR = isi kolom Akses (kosong = semua). */
function aksesPengguna_(peran, teks) {
  var a = {};
  if (peran === PERAN.ADMIN) { DAFTAR_MODUL.forEach(function (m) { a[m] = true; }); return a; }
  if (peran !== PERAN.SUPERVISOR) { a[MODUL.GUDANG] = true; return a; }
  var list = String(teks || '').toUpperCase().split(/[,;\s]+/).filter(function (m) { return DAFTAR_MODUL.indexOf(m) >= 0; });
  if (!list.length) list = DAFTAR_MODUL.slice();
  list.forEach(function (m) { a[m] = true; });
  return a;
}
function bolehModul_(u, m) { return !!(u && u.akses && u.akses[m]); }
function wajibModul_(u, m) {
  if (!bolehModul_(u, m)) throw new Error('Akun ' + u.nama + ' tidak punya akses modul: ' + (NAMA_MODUL[m] || m) + '.');
}
/** Normalisasi teks Akses untuk disimpan: hanya modul yang dikenal, huruf besar, dipisah koma. */
function aksesTeks_(v) {
  var list = Array.isArray(v) ? v : String(v || '').split(/[,;\s]+/);
  var out = [];
  list.forEach(function (m) { m = String(m || '').toUpperCase().trim(); if (DAFTAR_MODUL.indexOf(m) >= 0 && out.indexOf(m) < 0) out.push(m); });
  return out.join(',');
}

function bolehReview_(u) { return u.peran === PERAN.SUPERVISOR || u.peran === PERAN.ADMIN; }
function bolehAdmin_(u)  { return u.peran === PERAN.ADMIN; }

/** HPP & harga hanya untuk manager (Supervisor / Admin). STAF tidak pernah menerimanya. */
function bolehLihatHpp_(u) { return bolehReview_(u); }

/** Entri dihitung di stok kecuali DIBATALKAN. DITANDAI tetap dihitung (kejadiannya nyata). */
function dihitung_(r) { return r.Status !== STATUS_TRANSFER.DIBATALKAN; }

function biayaProsesPerKg_() { return angka_(getSetting_('BIAYA_PROSES_PER_KG')); }
function mataUang_() { return getSetting_('MATA_UANG') || 'Rp'; }

/* ================= MASTER ================= */

function petaItem_() {
  var peta = {};
  baca_(SHEET.ITEM).forEach(function (r) {
    if (!r.Kode_Item) return;
    peta[r.Kode_Item] = {
      kode: r.Kode_Item, nama: r.Nama_Item, kategori: r.Kategori,
      harga: angka_(r.Harga_Per_Kg), aktif: r.Aktif,
      awal: angka_(r.Stok_Awal), kualitas: String(r.Kualitas || '').trim(), ukuran: String(r.Ukuran || '').trim()
    };
  });
  return peta;
}

/**
 * v9: tambah master langsung dari form (search bar "+ tambah baru"). Semua peran boleh.
 * jenis: 'SUPPLIER' | 'CUSTOMER' | 'ITEM'.  p = { nama, kategori (item: BAHAN_BAKU|BARANG_JADI|KEDUANYA) }
 * Nama yang sudah ada (tanpa peduli huruf besar/kecil) tidak digandakan — yang lama dipakai (diaktifkan lagi kalau nonaktif).
 */
function tambahMaster(jenis, p, ident) {
  var u = penggunaSaatIni_(ident);
  p = p || {};
  var nama = String(p.nama || '').replace(/\s+/g, ' ').trim();
  if (!nama) throw new Error('Nama belum diisi.');
  if (nama.length > 80) throw new Error('Nama terlalu panjang (maks 80 karakter).');
  jenis = String(jenis || '').toUpperCase();
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    if (jenis === 'SUPPLIER' || jenis === 'CUSTOMER') {
      var sheet = jenis === 'SUPPLIER' ? SHEET.SUPPLIER : SHEET.CUSTOMER;
      var kolKode = jenis === 'SUPPLIER' ? 'Kode_Supplier' : 'Kode_Customer';
      var kolNama = jenis === 'SUPPLIER' ? 'Nama_Supplier' : 'Nama_Customer';
      var awalan = jenis === 'SUPPLIER' ? 'SUP-' : 'CUS-';
      var rows = baca_(sheet), maks = 0;
      for (var i = 0; i < rows.length; i++) {
        var m = /(\d+)\s*$/.exec(String(rows[i][kolKode] || '')); if (m) maks = Math.max(maks, parseInt(m[1], 10));
        if (String(rows[i][kolNama] || '').trim().toLowerCase() === nama.toLowerCase()) {
          if (String(rows[i].Aktif).toUpperCase() === 'TIDAK') { ubahBaris_(sheet, rows[i]._baris, { Aktif: 'YA' }); catatLog_('TAMBAH_MASTER', rows[i][kolKode], jenis + ' diaktifkan lagi: ' + rows[i][kolNama]); }
          return { ok: true, ada: true, jenis: jenis, kode: rows[i][kolKode], nama: rows[i][kolNama] };
        }
      }
      var kode = awalan + String(maks + 1).padStart(3, '0');
      var obj = { Keterangan: 'ditambah dari form oleh ' + u.nama + ' ' + tglStr_(new Date()), Aktif: 'YA' };
      obj[kolKode] = kode; obj[kolNama] = nama;
      tambah_(sheet, obj);
      catatLog_('TAMBAH_MASTER', kode, jenis + ' baru: ' + nama);
      return { ok: true, ada: false, jenis: jenis, kode: kode, nama: nama };
    }
    if (jenis === 'ITEM') {
      var kat = [KATEGORI_ITEM.BAHAN_BAKU, KATEGORI_ITEM.BARANG_JADI, KATEGORI_ITEM.KEDUANYA, KATEGORI_ITEM.ROLL, KATEGORI_ITEM.SCRAP].indexOf(p.kategori) >= 0 ? p.kategori : KATEGORI_ITEM.BAHAN_BAKU;
      var kual = String(p.kualitas || '').trim().toUpperCase().replace(/\s+/g, '_');
      if (kual && !KUALITAS[kual]) throw new Error('Kualitas tidak dikenal: ' + p.kualitas + ' (pilih KW / SUPER / SUPER_PLUS atau kosong).');
      var items = baca_(SHEET.ITEM), adaKode = {};
      for (var j = 0; j < items.length; j++) {
        adaKode[String(items[j].Kode_Item).toUpperCase()] = true;
        if (String(items[j].Nama_Item || '').trim().toLowerCase() === nama.toLowerCase()) {
          if (String(items[j].Aktif).toUpperCase() === 'TIDAK') { ubahBaris_(SHEET.ITEM, items[j]._baris, { Aktif: 'YA' }); catatLog_('TAMBAH_MASTER', items[j].Kode_Item, 'item diaktifkan lagi: ' + items[j].Nama_Item); }
          return { ok: true, ada: true, jenis: jenis, kode: items[j].Kode_Item, nama: items[j].Nama_Item, kategori: items[j].Kategori };
        }
      }
      var dasar = (kat === KATEGORI_ITEM.BARANG_JADI ? 'FG-' : kat === KATEGORI_ITEM.ROLL ? 'WIP-' : kat === KATEGORI_ITEM.SCRAP ? 'SCR-' : 'RM-') +
                  nama.toUpperCase().replace(/[^A-Z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 20).replace(/-+$/, '');
      if (dasar.length < 4) dasar += '-ITEM';
      var kodeItem = dasar, n = 2;
      while (adaKode[kodeItem]) { kodeItem = dasar + '-' + n; n++; }
      tambah_(SHEET.ITEM, { Kode_Item: kodeItem, Nama_Item: nama, Kategori: kat, Harga_Per_Kg: '', Stok_Awal: 0, Aktif: 'YA', Kualitas: kual });
      catatLog_('TAMBAH_MASTER', kodeItem, 'item baru: ' + nama + ' (' + kat + (kual ? ' ' + kual : '') + ') oleh ' + u.nama);
      return { ok: true, ada: false, jenis: jenis, kode: kodeItem, nama: nama, kategori: kat, kualitas: kual };
    }
    throw new Error('Jenis master tidak dikenal: ' + jenis);
  } finally { lock.releaseLock(); }
}

/* ================= BOOTSTRAP ================= */

function getKonteks(ident) {
  var u = penggunaSaatIni_(ident);

  var items = baca_(SHEET.ITEM).filter(function (r) {
    return String(r.Aktif).toUpperCase() !== 'TIDAK' && r.Kode_Item;
  }).map(function (r) {
    return { kode: r.Kode_Item, nama: r.Nama_Item, kategori: r.Kategori, kualitas: String(r.Kualitas || '').trim(), ukuran: String(r.Ukuran || '').trim() };
  });

  var supplier = baca_(SHEET.SUPPLIER).filter(function (r) {
    return String(r.Aktif).toUpperCase() !== 'TIDAK' && r.Nama_Supplier;
  }).map(function (r) { return { kode: r.Kode_Supplier, nama: r.Nama_Supplier }; });

  var customer = baca_(SHEET.CUSTOMER).filter(function (r) {
    return String(r.Aktif).toUpperCase() !== 'TIDAK' && r.Nama_Customer;
  }).map(function (r) { return { kode: r.Kode_Customer, nama: r.Nama_Customer }; });

  var hariIni = tglStr_(new Date());
  var rcv = baca_(SHEET.PENERIMAAN);
  var snd = baca_(SHEET.PENGIRIMAN);

  function hitungStatus(rows, st) {
    return rows.filter(function (r) { return r.Status === st; }).length;
  }
  function menunggu(rows) { return hitungStatus(rows, STATUS_TRANSFER.MENUNGGU); }
  function ditandai(rows) { return hitungStatus(rows, STATUS_TRANSFER.DITANDAI); }

  /* v10: produksi hari ini dari laporan shift (polybag jadi dari cutting, BS dari kedua mesin) */
  var shiftHariIni = 0, jadiHariIni = 0, bsHariIni = 0;
  baca_(SHEET.SHIFT).forEach(function (r) {
    if (r.Status === STATUS_SHIFT.DIBATALKAN || String(r.Tanggal) !== hariIni) return;
    shiftHariIni++; bsHariIni += angka_(r.Total_BS_Blowing_Kg) + angka_(r.Total_BS_Cutting_Kg);
    jadiHariIni += angka_(r.Total_Polybag_Kg);
  });

  /* v11.2: entri 14 hari terakhir tanpa foto yang boleh dilengkapi pengguna ini (foto menyusul) */
  var tanpaFoto = 0, batasFoto = new Date(); batasFoto.setDate(batasFoto.getDate() - 14);
  function hitungTanpaFoto(nama, rows) {
    rows.forEach(function (r) { if (!r.Foto_URL && new Date(r.Waktu) >= batasFoto && bolehFoto_(u, nama, r)) tanpaFoto++; });
  }
  hitungTanpaFoto(SHEET.PENERIMAAN, rcv); hitungTanpaFoto(SHEET.PENGIRIMAN, snd);
  hitungTanpaFoto(SHEET.SHIFT, baca_(SHEET.SHIFT)); hitungTanpaFoto(SHEET.KERUSAKAN, baca_(SHEET.KERUSAKAN));

  var masukHariIni = rcv.filter(function (r) {
    return r.Jenis === JENIS_PENERIMAAN.MASUK && String(r.Tanggal) === hariIni && dihitung_(r);
  }).reduce(function (a, r) { return a + angka_(r.Qty_Kg); }, 0);

  var keluarHariIni = snd.filter(function (r) {
    return r.Jenis === JENIS_PENGIRIMAN.KELUAR && String(r.Tanggal) === hariIni && dihitung_(r);
  }).reduce(function (a, r) { return a + angka_(r.Qty_Kg); }, 0);

  /* stok per item untuk petunjuk di form ("tersedia: … kg") — v9: satu lokasi (GBJ) */
  var stokSemua = hitungStokSemua_(), stok = {};
  var dipesan = soDipesan_();
  Object.keys(stokSemua).forEach(function (k) { stok[k] = { gbj: bulat_(stokSemua[k].gbj, 2), dipesan: bulat_(dipesan[k] || 0, 2) }; });
  var daurBerjalanN = baca_(SHEET.DAUR).filter(function (r) { return r.Status === STATUS_DAUR.BERJALAN; }).length;
  var permintaanMenunggu = bolehReview_(u)
    ? baca_(SHEET.PERMINTAAN).filter(function (r) { return r.Status === STATUS_PERMINTAAN.MENUNGGU; }).length : 0;
  var kerusakanMenunggu = bolehReview_(u)
    ? baca_(SHEET.KERUSAKAN).filter(function (r) { return r.Status === STATUS_TRANSFER.MENUNGGU; }).length : 0;
  var poTerbukaN = baca_(SHEET.PO).filter(function (r) { return r.Status === STATUS_PO.TERBUKA || r.Status === STATUS_PO.SEBAGIAN; }).length;
  var invoiceMenunggu = bolehReview_(u)
    ? baca_(SHEET.INVOICE).filter(function (r) { return r.Status === STATUS_INVOICE.MENUNGGU; }).length : 0;
  /* barang yang akan datang (PO terbuka) — untuk semua peran, TANPA harga */
  var poDatang = baca_(SHEET.PO).filter(function (r) { return r.Status === STATUS_PO.TERBUKA || r.Status === STATUS_PO.SEBAGIAN; })
    .map(function (r) { var o = ringkasPo_(r, false); return { noPo: o.noPo, supplier: o.supplier, item: o.item, kode: o.kode, sisa: o.sisa, datang: o.perkiraanDatang, spesifikasi: o.spesifikasi }; })
    .sort(function (a, b) { return String(a.datang || '9999').localeCompare(String(b.datang || '9999')); });
  var perluBeli = bolehReview_(u) ? prediksiBeli(ident).filter(function (x) { return x.status === 'PERLU_BELI'; }).length : 0;
  var soHariIni = (typeof soKirimHariIni_ === 'function') ? soKirimHariIni_(hariIni) : [];
  var soTerbukaN = baca_(SHEET.SO).filter(function (r) { return r.Status === STATUS_SO.TERBUKA || r.Status === STATUS_SO.SEBAGIAN; }).length;
  /* v13: DO siap kirim & sudah dikirim tanpa foto DO (kiriman DO 90 hari, kiriman lama 14 hari — sama dengan daftarKiriman) — akun dengan modul GUDANG atau SO */
  var siapKirimN = 0, belumFotoSjN = 0;
  if (bolehLihatKiriman_(u)) {
    var batasFotoDo = batasHari_(HARI_BELUM_FOTO), batasFotoLama = batasHari_(HARI_BELUM_FOTO_LAMA);
    baca_(SHEET.KIRIMAN).forEach(function (k) {
      if (k.Status === STATUS_KIRIMAN.DISIAPKAN) siapKirimN++;
      else if (k.Status === STATUS_KIRIMAN.DIKIRIM && !k.Foto_SJ_URL && new Date(k.Waktu_Kirim) >= batasFotoDo) belumFotoSjN++;
    });
    var grupLama = {};
    snd.forEach(function (r) { if (r.Jenis === JENIS_PENGIRIMAN.KELUAR && !r.ID_Kiriman && !r.Foto_URL && dihitung_(r) && new Date(r.Waktu) >= batasFotoLama) grupLama[r.Customer + '|' + kelompokWaktu_(r.Waktu)] = 1; });
    belumFotoSjN += Object.keys(grupLama).length;
    baca_(SHEET.DAUR).forEach(function (r) { if (!r.ID_Kiriman && !r.Foto_Kirim_URL && r.Status !== STATUS_DAUR.DIBATALKAN && new Date(r.Waktu_Kirim) >= batasFotoLama) belumFotoSjN++; });
  }

  return {
    app: { nama: APP.nama, versi: APP.versi, satuan: APP.satuan },
    user: u,
    hariIni: hariIni,
    maksMundurHari: MAKS_MUNDUR_HARI,
    maksEditHari: maksEditHari_(),
    kgPerBal: kgPerBal_(),           // v12
    bisaDokumen: bolehDokumen_(u),   // v12: invoice / dokumen PO / kontak WA
    stok: stok,
    bisaReview: bolehReview_(u),          // = tingkat manager (lihat laporan & harga)
    bisaAdmin: bolehAdmin_(u),
    lihatHpp: bolehLihatHpp_(u),
    bisaPo: bolehPo_(u),
    bisaSo: bolehSo_(u),
    bisaSj: bolehSj_(u),           // v12.9: boleh membuat surat jalan (delivery order)
    bisaKirim: bolehKirim_(u),     // v13: boleh menyiapkan & mengirim kiriman (Manager / Admin dengan GUDANG)
    katalogLap: katalogUntuk_(u),                          // v13.8: laporan PDF per tab menu Laporan
    bisaKeuangan: bolehKeuangan_(u),                       // v13.6: mencatat pembayaran, kas lain-lain, laporan keuangan
    lihatBayarSo: bolehLihatBayar_(u, JENIS_KAS.SO), lihatBayarPo: bolehLihatBayar_(u, JENIS_KAS.PO),
    modul: u.akses,                        // v11: { PO, SO, PRODUKSI, GUDANG, MANAJEMEN }
    metodeHpp: metodeHpp_(),
    kualitas: petaKualitas_().map(function (q) { return { kualitas: q.kualitas, nama: q.nama, biji: q.biji ? q.biji.kode : '', roll: q.roll ? q.roll.kode : '', jadi: q.jadi ? q.jadi.kode : '', bs: q.bs ? q.bs.kode : '' }; }),
    bulanTertutup: bulanTerakhirTertutup_(),
    wajibPo: wajibPo_(),
    mataUang: mataUang_(),
    identitasManual: !!u.identitasManual,
    perluNama: !!u.perluNama,
    daftarNama: u.identitasManual ? baca_(SHEET.PENGGUNA)
        .filter(function (r) { return r.Nama && String(r.Aktif).toUpperCase() !== 'TIDAK'; })
        .map(function (r) { return String(r.Nama); }) : [],
    ocrAktif: (getSetting_('OCR_AKTIF') || 'YA').toUpperCase() === 'YA' && typeof Drive !== 'undefined',
    bahasa: getSetting_('BAHASA_DEFAULT') || 'id',
    items: items,
    supplier: supplier,
    customer: customer,
    wajibSjKeluar: (getSetting_('WAJIB_SJ_KELUAR') || 'TIDAK').toUpperCase() === 'YA',
    poDatang: poDatang,
    soHariIni: soHariIni,
    leadTimeHari: leadTimeHari_(),
    ringkasan: {
      perluBeli: perluBeli,
      menungguReview   : menunggu(rcv) + menunggu(snd),
      ditandai         : ditandai(rcv) + ditandai(snd),
      daurBerjalan     : daurBerjalanN,
      shiftHariIni     : shiftHariIni,
      tanpaFoto        : tanpaFoto,
      jadiHariIni      : bulat_(jadiHariIni, 1),
      bsHariIni        : bulat_(bsHariIni, 1),
      masukHariIni     : bulat_(masukHariIni, 1),
      keluarHariIni    : bulat_(keluarHariIni, 1),
      permintaanMenunggu: permintaanMenunggu,
      kerusakanMenunggu: kerusakanMenunggu,
      invoiceMenunggu: invoiceMenunggu,
      poTerbuka: poTerbukaN,
      soTerbuka: soTerbukaN,
      siapKirim: siapKirimN,          // v13
      belumFotoSj: belumFotoSjN       // v13
    }
  };
}

/* =================================================================
   ⓪  PEMBELIAN MASUK & RETUR   (Supplier ↔ GBJ)
   ================================================================= */

/**
 * p = { jenis:'MASUK'|'RETUR', supplier, noSuratJalan, baris:[{kode,qty}],
 *       catatan, foto, qtyOcr, ident }
 */
function simpanPenerimaan(p) {
  var u = penggunaSaatIni_(p && p.ident);
  wajibModul_(u, MODUL.GUDANG);
  if (!p || !p.baris || !p.baris.length) throw new Error('Item belum diisi.');
  var jenis = p.jenis === JENIS_PENERIMAAN.RETUR ? JENIS_PENERIMAAN.RETUR : JENIS_PENERIMAAN.MASUK;
  if (!String(p.supplier || '').trim()) throw new Error('Supplier belum dipilih.');
  /* v12.3: no. surat jalan opsional (bisa diisi belakangan lewat Ubah) */

  var peta = petaItem_();
  var foto = p.foto ? unggahFoto_(p.foto, jenis === JENIS_PENERIMAAN.RETUR ? 'RTR' : 'RCV')
                    : { url: '', id: '' };

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var now = new Date();
    var tanggal = tglValid_(p.tanggal);
    var qtyOcr = angka_(p.qtyOcr);
    var totalQty = 0;
    p.baris.forEach(function (b) { totalQty += angka_(b.qty); });

    /* v7: PO (penerimaan) & penerimaan asal (retur) */
    var poRows = {}, poSemua = null;
    var returSisa = null;
    if (jenis === JENIS_PENERIMAAN.MASUK) {
      poSemua = baca_(SHEET.PO); poSemua.forEach(function (r) { poRows[r.ID] = r; });
      if (wajibPo_() && p.baris.some(function (b) { return !b.idPo; })) throw new Error('Penerimaan wajib merujuk PO (WAJIB_PO = YA).');
    } else {
      returSisa = {}; hitungReturSisa_(null).forEach(function (x) { returSisa[x.id] = x; });
    }

    var ids = [], poDisentuh = {};
    p.baris.forEach(function (b, i) {
      var it = peta[b.kode];
      var qty = angka_(b.qty);
      var idPo = '', harga = '', idAsal = '';
      if (jenis === JENIS_PENERIMAAN.MASUK && b.idPo) {
        var po = poRows[b.idPo];
        if (!po) throw new Error('PO tidak ditemukan: ' + b.idPo);
        if (po.Status === STATUS_PO.DIBATALKAN) throw new Error('PO ' + po.No_PO + ' sudah dibatalkan.');
        if (String(po.Supplier) !== String(p.supplier)) throw new Error('Supplier tidak sama dengan PO ' + po.No_PO + ' (' + po.Supplier + ').');
        it = peta[po.Kode_Item]; idPo = po.ID; harga = angka_(po.Harga_Per_Kg); poDisentuh[po.ID] = 1;
      }
      if (jenis === JENIS_PENERIMAAN.RETUR) {
        if (!b.idAsal) throw new Error('Retur harus merujuk penerimaan yang sudah tercatat (pilih barang yang diterima).');
        var asal = returSisa[b.idAsal];
        if (!asal) throw new Error('Penerimaan asal tidak ditemukan / sudah habis diretur: ' + b.idAsal);
        if (qty > asal.sisa + 0.0001) throw new Error('Qty retur ' + it.nama + ' melebihi yang bisa diretur (' + asal.sisa + ' kg).');
        if (String(asal.supplier) !== String(p.supplier)) throw new Error('Supplier tidak sama dengan penerimaan asal (' + asal.supplier + ').');
        it = peta[asal.kode]; idAsal = asal.id; asal.sisa -= qty;
      }
      if (!it) throw new Error('Item tidak dikenal: ' + b.kode);
      if (qty <= 0) throw new Error('Qty harus lebih dari 0 untuk ' + it.nama);

      var id = buatId_(jenis === JENIS_PENERIMAAN.RETUR ? 'RTR' : 'RCV');
      ids.push(id);
      tambah_(SHEET.PENERIMAAN, {
        ID: id, Waktu: now, Tanggal: tanggal, Jenis: jenis,
        Supplier: p.supplier, No_Surat_Jalan: p.noSuratJalan || '',
        Kode_Item: it.kode, Nama_Item: it.nama, Qty_Kg: qty,
        Qty_OCR: (i === 0 && qtyOcr) ? qtyOcr : '',
        Selisih_OCR: (i === 0 && qtyOcr) ? bulat_(totalQty - qtyOcr, 3) : '',
        Foto_URL: foto.url, Foto_ID: foto.id,
        Dicatat_Oleh: u.email || ('manual:' + u.nama), Nama_Pencatat: u.nama,
        Status: STATUS_TRANSFER.DISETUJUI,          // v11: tidak ada review — langsung final
        Ditinjau_Oleh: 'otomatis', Waktu_Tinjau: now, Catatan_Tinjau: '',
        Catatan: p.catatan || '', Log_Edit: '',
        ID_PO: idPo, Harga_Per_Kg: harga, ID_Penerimaan_Asal: idAsal, Catatan_QC: p.catatanQc || ''
      });
    });
    Object.keys(poDisentuh).forEach(sinkronPo_);

    catatLog_(jenis === JENIS_PENERIMAAN.RETUR ? 'RETUR' : 'PENERIMAAN',
              ids.join(','), p.supplier + ' • ' + bulat_(totalQty, 2) + ' kg');
    return { ok: true, ids: ids, jumlah: ids.length, totalKg: bulat_(totalQty, 2), jenis: jenis, tanpaPo: jenis === JENIS_PENERIMAAN.MASUK && !Object.keys(poDisentuh).length };
  } finally {
    lock.releaseLock();
  }
}

/* =================================================================
   ④  PENJUALAN KELUAR & RETUR DARI CUSTOMER   (GBJ ↔ Customer)
   ================================================================= */

/**
 * p = { jenis:'KELUAR'|'RETUR_MASUK', customer, noSuratJalan, baris:[{kode,qty}],
 *       catatan, foto, ident }
 */
function simpanPengiriman(p) {
  var u = penggunaSaatIni_(p && p.ident);
  wajibModul_(u, MODUL.GUDANG);
  if (!p || !p.baris || !p.baris.length) throw new Error('Item belum diisi.');
  var jenis = p.jenis === JENIS_PENGIRIMAN.RETUR_MASUK ? JENIS_PENGIRIMAN.RETUR_MASUK
                                                       : JENIS_PENGIRIMAN.KELUAR;
  if (!String(p.customer || '').trim()) throw new Error('Customer belum dipilih.');

  /* v12.3: no. surat jalan opsional — setting WAJIB_SJ_KELUAR tetap ada (YA = wajib), bawaan sekarang TIDAK */
  var wajibSJ = (getSetting_('WAJIB_SJ_KELUAR') || 'TIDAK').toUpperCase() === 'YA';
  if (jenis === JENIS_PENGIRIMAN.KELUAR && wajibSJ && !String(p.noSuratJalan || '').trim()) {
    throw new Error('No. surat jalan wajib diisi untuk barang keluar.');
  }

  var peta = petaItem_();
  var foto = p.foto ? unggahFoto_(p.foto, jenis === JENIS_PENGIRIMAN.RETUR_MASUK ? 'RTC' : 'OUT')
                    : { url: '', id: '' };

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var now = new Date();
    var tanggal = tglValid_(p.tanggal);
    var rataJual = (jenis === JENIS_PENGIRIMAN.KELUAR && metodeHpp_() !== 'MASTER') ? hitungRata_() : null;
    var ids = [], total = 0;
    /* v8: sales order — baris pengiriman boleh merujuk baris SO (item ikut SO, customer harus sama, tidak melebihi sisa) */
    var soRows = {}, soDisentuh = {};
    if (jenis === JENIS_PENGIRIMAN.KELUAR && p.baris.some(function (b) { return b.idSo; })) {
      baca_(SHEET.SO).forEach(function (r) { soRows[r.ID] = r; });
    }

    p.baris.forEach(function (b) {
      var it = peta[b.kode], idSo = '';
      if (jenis === JENIS_PENGIRIMAN.KELUAR && b.idSo) {
        var so = soRows[b.idSo];
        if (!so) throw new Error('Sales order tidak ditemukan: ' + b.idSo);
        if (so.Status === STATUS_SO.DIBATALKAN || so.Status === STATUS_SO.SELESAI) throw new Error('SO ' + so.No_SO + ' sudah ' + so.Status + '.');
        if (String(so.Customer) !== String(p.customer)) throw new Error('Customer tidak sama dengan SO ' + so.No_SO + ' (' + so.Customer + ').');
        var sisaSo = angka_(so.Qty_Kg) - angka_(so.Qty_Dikirim_Kg) - (soDisentuh[so.ID] || 0);
        if (angka_(b.qty) > sisaSo + 0.0001) throw new Error('Qty ' + so.Nama_Item + ' melebihi sisa SO ' + so.No_SO + ' (' + bulat_(sisaSo, 2) + ' kg).');
        it = peta[so.Kode_Item]; idSo = so.ID; soDisentuh[so.ID] = (soDisentuh[so.ID] || 0) + angka_(b.qty);
      }
      if (!it) throw new Error('Item tidak dikenal: ' + b.kode);
      var qty = angka_(b.qty);
      if (qty <= 0) throw new Error('Qty harus lebih dari 0 untuk ' + it.nama);
      total += qty;

      var id = buatId_(jenis === JENIS_PENGIRIMAN.RETUR_MASUK ? 'RTC' : 'OUT');
      ids.push(id);
      tambah_(SHEET.PENGIRIMAN, {
        ID: id, Waktu: now, Tanggal: tanggal, Jenis: jenis,
        Customer: p.customer, No_Surat_Jalan: p.noSuratJalan || '',
        Kode_Item: it.kode, Nama_Item: it.nama, Qty_Kg: qty,
        Foto_URL: foto.url, Foto_ID: foto.id,
        Dicatat_Oleh: u.email || ('manual:' + u.nama), Nama_Pencatat: u.nama,
        Status: STATUS_TRANSFER.DISETUJUI,          // v11: tidak ada review — langsung final
        Ditinjau_Oleh: 'otomatis', Waktu_Tinjau: now, Catatan_Tinjau: '',
        Catatan: p.catatan || '', Log_Edit: '',
        HPP_Per_Kg: rataJual ? bulat_(hargaRataItem_(rataJual, it.kode, peta), 2) : (it.harga || ''),
        ID_SO: idSo
      });
    });
    Object.keys(soDisentuh).forEach(function (idSo) { sinkronSo_(idSo); });

    catatLog_(jenis === JENIS_PENGIRIMAN.RETUR_MASUK ? 'RETUR_CUSTOMER' : 'PENJUALAN',
              ids.join(','), p.customer + ' • ' + bulat_(total, 2) + ' kg');
    return { ok: true, ids: ids, jumlah: ids.length, totalKg: bulat_(total, 2), jenis: jenis };
  } finally {
    lock.releaseLock();
  }
}

/* =================================================================
   ANTRIAN REVIEW  (penerimaan + pengiriman)
   ================================================================= */

/**
 * status: 'MENUNGGU' (default) atau 'DITANDAI' (arsip untuk direvisi).
 */
function antrianReview(ident, status) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u)) throw new Error('Hanya Supervisor / Admin yang bisa membuka antrian review.');
  var target = (status === STATUS_TRANSFER.DITANDAI) ? STATUS_TRANSFER.DITANDAI : STATUS_TRANSFER.MENUNGGU;

  var out = [];

  var noPoDariId = {};
  baca_(SHEET.PO).forEach(function (p) { noPoDariId[p.ID] = { noPo: p.No_PO, spesifikasi: p.Spesifikasi || '' }; });
  baca_(SHEET.PENERIMAAN).forEach(function (r) {
    if (r.Status !== target) return;
    var po = r.ID_PO ? noPoDariId[r.ID_PO] : null;
    out.push({
      id: r.ID, sumber: 'PENERIMAAN', jenis: r.Jenis, tanggal: r.Tanggal,
      idPo: r.ID_PO || '', noPo: po ? po.noPo : '', spesifikasi: po ? po.spesifikasi : '', catatanQc: r.Catatan_QC || '',
      tanpaPo: r.Jenis === JENIS_PENERIMAAN.MASUK && !r.ID_PO,
      label: r.Jenis === JENIS_PENERIMAAN.RETUR ? 'GBJ → ' + r.Supplier : r.Supplier + ' → GBJ',
      waktuRaw: new Date(r.Waktu).getTime(), waktu: jam_(r.Waktu),
      item: r.Nama_Item, kode: r.Kode_Item, qty: angka_(r.Qty_Kg),
      noSuratJalan: r.No_Surat_Jalan, supplier: r.Supplier,
      qtyOcr: r.Qty_OCR === '' ? null : angka_(r.Qty_OCR),
      selisih: r.Selisih_OCR === '' ? null : angka_(r.Selisih_OCR),
      foto: r.Foto_URL, fotoId: r.Foto_ID, pencatat: r.Nama_Pencatat, catatan: r.Catatan,
      catatanTinjau: r.Catatan_Tinjau, ditinjauOleh: r.Ditinjau_Oleh
    });
  });

  baca_(SHEET.PENGIRIMAN).forEach(function (r) {
    if (r.Status !== target) return;
    out.push({
      id: r.ID, sumber: 'PENGIRIMAN', jenis: r.Jenis,
      label: r.Jenis === JENIS_PENGIRIMAN.RETUR_MASUK ? r.Customer + ' → GBJ' : 'GBJ → ' + r.Customer,
      waktuRaw: new Date(r.Waktu).getTime(), waktu: jam_(r.Waktu),
      item: r.Nama_Item, kode: r.Kode_Item, qty: angka_(r.Qty_Kg),
      noSuratJalan: r.No_Surat_Jalan, supplier: r.Customer,
      qtyOcr: null, selisih: null,
      foto: r.Foto_URL, fotoId: r.Foto_ID, pencatat: r.Nama_Pencatat, catatan: r.Catatan,
      catatanTinjau: r.Catatan_Tinjau, ditinjauOleh: r.Ditinjau_Oleh
    });
  });

  return out.sort(function (a, b) { return b.waktuRaw - a.waktuRaw; });
}

/**
 * aksi: 'setuju' → DISETUJUI (final)
 *       'tandai' → DITANDAI  (diarsipkan, bisa dibuka lagi; tetap dihitung di stok)
 *       'batal'  → DIBATALKAN (final; tidak dihitung di stok)
 * MENUNGGU boleh ke mana saja. DITANDAI boleh ke DISETUJUI / DIBATALKAN.
 */
function tinjauTransfer(id, aksi, catatan, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u)) throw new Error('Hanya Manager / Admin.');
  wajibModul_(u, MODUL.GUDANG);
  /* v11: proses review dihapus — entri sudah final saat disimpan; yang tersisa hanya pembatalan. */
  if (aksi !== 'batal') throw new Error('Tidak ada proses review lagi — entri langsung final saat disimpan. Yang bisa dilakukan: ubah atau batalkan.');
  catatan = alasanWajib_(catatan);
  var status = STATUS_TRANSFER.DIBATALKAN;
  var nama = sheetDariId_(id);

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var rows = baca_(nama);
    for (var i = 0; i < rows.length; i++) {
      if (rows[i].ID === id) {
        var skrg = rows[i].Status;
        if (skrg === STATUS_TRANSFER.DIBATALKAN) throw new Error('Entri ini sudah dibatalkan.');
        if (bulanTertutup_(rows[i].Tanggal)) throw new Error(pesanKunci_('BULAN_TUTUP'));
        if (!dalamBatasEdit_(rows[i])) throw new Error(pesanKunci_('LEWAT_BATAS'));
        var catatanBaru = [rows[i].Catatan_Tinjau, catatan].filter(String).join(' | ');
        ubahBaris_(nama, rows[i]._baris, {
          Status: status, Ditinjau_Oleh: u.nama, Waktu_Tinjau: new Date(),
          Catatan_Tinjau: catatanBaru
        });
        if (nama === SHEET.PENERIMAAN && rows[i].ID_PO) sinkronPo_(rows[i].ID_PO);
        if (nama === SHEET.PENGIRIMAN && rows[i].ID_SO) sinkronSo_(rows[i].ID_SO);
        catatLog_('REVIEW', id, status);
        return { ok: true, status: status };
      }
    }
    throw new Error('Entri tidak ditemukan: ' + id);
  } finally {
    lock.releaseLock();
  }
}

function tinjauMassal(ids, aksi, catatan, ident) {
  var hasil = { ok: 0, gagal: 0 };
  (ids || []).forEach(function (id) {
    try { tinjauTransfer(id, aksi, catatan, ident); hasil.ok++; } catch (e) { hasil.gagal++; }
  });
  return hasil;
}

/* =================================================================
   LAPORAN
   ================================================================= */

/**
 * Stok berjalan + dari mana asalnya. Satu lokasi (GBJ).
 * GBJ = stok awal + pembelian − retur ke supplier + retur dari customer − terjual
 *       − biji plastik diambil blowing + roll hasil blowing − roll dipakai cutting + polybag hasil cutting + BS
 *       − BS ke chassen + biji plastik daur ulang − rusak (disetujui) ± penyesuaian opname
 */
/* v12.6: sampaiTanggal (YYYY-MM-DD, opsional) = posisi stok AKHIR hari itu — hanya transaksi bertanggal ≤ tanggal itu.
   Dipakai stock opname bertanggal: hitung pagi sebelum produksi = posisi akhir hari sebelumnya. */
function hitungStokSemua_(sampaiTanggal) {
  var peta = petaItem_();
  var stok = {};
  var batas = String(sampaiTanggal || '').slice(0, 10);
  function masuk(t) { return !batas || String(t || '').slice(0, 10) <= batas; }

  function sel(kode) {
    if (!stok[kode]) {
      var it = peta[kode] || { nama: kode };
      stok[kode] = { kode: kode, nama: it.nama, kategori: it.kategori || '',
                     awal: it.awal || 0,
                     beli: 0, retur: 0, jual: 0, returCust: 0,
                     dipakai: 0, dihasilkan: 0, daurKirim: 0, daurHasil: 0,
                     opname: 0, rusak: 0,
                     gbj: it.awal || 0 };
    }
    return stok[kode];
  }
  Object.keys(peta).forEach(sel);

  baca_(SHEET.PENERIMAAN).forEach(function (r) {
    if (!dihitung_(r) || !masuk(r.Tanggal)) return;
    var s = sel(r.Kode_Item), q = angka_(r.Qty_Kg);
    if (r.Jenis === JENIS_PENERIMAAN.RETUR) { s.retur += q; s.gbj -= q; }
    else { s.beli += q; s.gbj += q; }
  });

  baca_(SHEET.PENGIRIMAN).forEach(function (r) {
    if (!dihitung_(r) || !masuk(r.Tanggal)) return;
    var s = sel(r.Kode_Item), q = angka_(r.Qty_Kg);
    if (r.Jenis === JENIS_PENGIRIMAN.RETUR_MASUK) { s.returCust += q; s.gbj += q; }
    else { s.jual += q; s.gbj -= q; }
  });

  /* v10: laporan shift — AMBIL (biji plastik keluar) & PAKAI_ROLL (roll keluar) mengurangi; HASIL (roll/polybag) & BS menambah */
  var shiftOk = shiftAktif_();
  baca_(SHEET.SHIFT_DETAIL).forEach(function (d) {
    if (!shiftOk[d.ID_Shift] || !masuk(shiftOk[d.ID_Shift].Tanggal)) return;
    var s = sel(d.Kode_Item), q = angka_(d.Qty_Kg);
    if (d.Jenis === JENIS_SHIFT.AMBIL || d.Jenis === JENIS_SHIFT.PAKAI_ROLL) { s.dipakai += q; s.gbj -= q; }
    else { s.dihasilkan += q; s.gbj += q; }
  });

  /* v9: daur ulang — scrap keluar ke chassen, biji plastik kembali (batch DIBATALKAN tidak dihitung) */
  var daurAktif = {};
  baca_(SHEET.DAUR).forEach(function (r) { if (r.Status !== STATUS_DAUR.DIBATALKAN) daurAktif[r.ID] = r; });
  baca_(SHEET.DAUR_DETAIL).forEach(function (d) {
    var dr = daurAktif[d.ID_Daur]; if (!dr) return;
    var s = sel(d.Kode_Item), q = angka_(d.Qty_Kg);
    if (d.Jenis === JENIS_DAUR_DETAIL.SCRAP) { if (!masuk(dr.Tanggal)) return; s.daurKirim += q; s.gbj -= q; }
    else { if (!masuk(dr.Tanggal_Terima || dr.Tanggal)) return; s.daurHasil += q; s.gbj += q; }
  });

  /* barang rusak yang sudah disetujui manager */
  baca_(SHEET.KERUSAKAN).forEach(function (r) {
    if (r.Status !== STATUS_TRANSFER.DISETUJUI || !masuk(r.Tanggal)) return;
    var s = sel(r.Kode_Item), q = angka_(r.Qty_Kg);
    s.rusak += q; s.gbj -= q;
  });

  /* penyesuaian dari stock opname: selisih = fisik − sistem saat dihitung */
  baca_(SHEET.OPNAME).forEach(function (r) {
    if (!masuk(r.Tanggal)) return;
    var s = sel(r.Kode_Item), d = angka_(r.Selisih);
    s.opname += d; s.gbj += d;
  });
  return stok;
}
/** v12.6: tanggal opname = posisi akhir hari itu. Kosong / hari ini → stok saat ini (tanpa batas tanggal). */
function tanggalOpname_(tanggal) {
  var hariIni = tglStr_(new Date());
  var t = String(tanggal || '').trim();
  if (!t || t === hariIni) return { tanggal: hariIni, batas: '' };
  return { tanggal: tglValid_(t), batas: tglValid_(t) };
}

function laporanStok(ident) {
  penggunaSaatIni_(ident);
  var stok = hitungStokSemua_();

  var daftar = Object.keys(stok).map(function (k) {
    var s = stok[k];
    ['awal','beli','retur','jual','returCust','dipakai','dihasilkan','daurKirim','daurHasil','opname','rusak','gbj'].forEach(function (f) {
      s[f] = bulat_(s[f], 2);
    });
    s.total = s.gbj;
    return s;
  }).filter(function (s) {
    return s.awal || s.beli || s.retur || s.jual || s.returCust ||
           s.dipakai || s.dihasilkan || s.daurKirim || s.daurHasil || s.opname || s.rusak;
  }).sort(function (a, b) { return b.total - a.total; });

  var tot = { beli: 0, retur: 0, jual: 0, returCust: 0, rusak: 0, daurKirim: 0, daurHasil: 0, gbj: 0, total: 0 };
  daftar.forEach(function (s) {
    tot.beli += s.beli; tot.retur += s.retur;
    tot.jual += s.jual; tot.returCust += s.returCust;
    tot.rusak += s.rusak; tot.daurKirim += s.daurKirim; tot.daurHasil += s.daurHasil;
    tot.gbj += s.gbj; tot.total += s.total;
  });
  Object.keys(tot).forEach(function (k) { tot[k] = bulat_(tot[k], 2); });

  return { total: tot, daftar: daftar };
}

/** Riwayat pembelian & retur. */
function riwayatPenerimaan(hari, ident) {
  penggunaSaatIni_(ident);
  var batas = new Date();
  batas.setDate(batas.getDate() - (hari || 30));
  var rows = baca_(SHEET.PENERIMAAN).filter(function (r) { return new Date(r.Waktu) >= batas; });

  var totMasuk = 0, totRetur = 0;
  rows.forEach(function (r) {
    if (!dihitung_(r)) return;
    if (r.Jenis === JENIS_PENERIMAAN.RETUR) totRetur += angka_(r.Qty_Kg);
    else totMasuk += angka_(r.Qty_Kg);
  });

  var perSupplier = {}, perHari = {};
  rows.forEach(function (r) {
    if (!dihitung_(r)) return;
    var k = r.Supplier || '(tanpa supplier)';
    if (!perSupplier[k]) perSupplier[k] = { supplier: k, masuk: 0, retur: 0 };
    if (r.Jenis === JENIS_PENERIMAAN.RETUR) perSupplier[k].retur += angka_(r.Qty_Kg);
    else perSupplier[k].masuk += angka_(r.Qty_Kg);
    var h = tglBaris_(r);
    if (!perHari[h]) perHari[h] = { tanggal: h, masuk: 0, retur: 0 };
    if (r.Jenis === JENIS_PENERIMAAN.RETUR) perHari[h].retur += angka_(r.Qty_Kg);
    else perHari[h].masuk += angka_(r.Qty_Kg);
  });

  return {
    hari: hari || 30,
    total: { masuk: bulat_(totMasuk, 2), retur: bulat_(totRetur, 2), bersih: bulat_(totMasuk - totRetur, 2) },
    /* v12.10: kg per tanggal transaksi (untuk grafik tren) — tanpa harga */
    perHari: Object.keys(perHari).sort().map(function (k) { var x = perHari[k]; return { tanggal: k, masuk: bulat_(x.masuk, 2), retur: bulat_(x.retur, 2) }; }),
    perSupplier: Object.keys(perSupplier).map(function (k) {
      var s = perSupplier[k];
      s.masuk = bulat_(s.masuk, 2); s.retur = bulat_(s.retur, 2);
      s.bersih = bulat_(s.masuk - s.retur, 2);
      return s;
    }).sort(function (a, b) { return b.bersih - a.bersih; }),
    detail: rows.map(function (r) {
      return { id: r.ID, waktu: jam_(r.Waktu), jenis: r.Jenis, supplier: r.Supplier,
               noSuratJalan: r.No_Surat_Jalan, item: r.Nama_Item, qty: angka_(r.Qty_Kg),
               status: r.Status, pencatat: r.Nama_Pencatat, foto: r.Foto_URL, fotoId: r.Foto_ID };
    }).reverse().slice(0, 150)
  };
}

/** Barang keluar ke customer + retur dari customer. */
function laporanPenjualan(hari, ident) {
  penggunaSaatIni_(ident);
  var batas = new Date();
  batas.setDate(batas.getDate() - (hari || 30));
  var rows = baca_(SHEET.PENGIRIMAN).filter(function (r) { return new Date(r.Waktu) >= batas; });

  var totKeluar = 0, totRetur = 0;
  var perCustomer = {}, perItem = {}, perHari = {};

  rows.forEach(function (r) {
    if (!dihitung_(r)) return;
    var q = angka_(r.Qty_Kg);
    var retur = r.Jenis === JENIS_PENGIRIMAN.RETUR_MASUK;
    if (retur) totRetur += q; else totKeluar += q;

    var h = tglBaris_(r);
    if (!perHari[h]) perHari[h] = { tanggal: h, keluar: 0, retur: 0 };
    if (retur) perHari[h].retur += q; else perHari[h].keluar += q;

    var c = r.Customer || '(tanpa customer)';
    if (!perCustomer[c]) perCustomer[c] = { customer: c, keluar: 0, retur: 0 };
    if (retur) perCustomer[c].retur += q; else perCustomer[c].keluar += q;

    var k = r.Kode_Item;
    if (!perItem[k]) perItem[k] = { kode: k, nama: r.Nama_Item, keluar: 0, retur: 0 };
    if (retur) perItem[k].retur += q; else perItem[k].keluar += q;
  });

  function rapikan(obj) {
    return Object.keys(obj).map(function (k) {
      var x = obj[k];
      x.keluar = bulat_(x.keluar, 2); x.retur = bulat_(x.retur, 2);
      x.bersih = bulat_(x.keluar - x.retur, 2);
      return x;
    }).sort(function (a, b) { return b.bersih - a.bersih; });
  }

  return {
    hari: hari || 30,
    total: { keluar: bulat_(totKeluar, 2), retur: bulat_(totRetur, 2),
             bersih: bulat_(totKeluar - totRetur, 2) },
    /* v12.10: kg per tanggal transaksi (untuk grafik tren) — tanpa harga */
    perHari: Object.keys(perHari).sort().map(function (k) { var x = perHari[k]; return { tanggal: k, keluar: bulat_(x.keluar, 2), retur: bulat_(x.retur, 2) }; }),
    perCustomer: rapikan(perCustomer),
    perItem: rapikan(perItem),
    detail: rows.map(function (r) {
      return { id: r.ID, waktu: jam_(r.Waktu), jenis: r.Jenis, customer: r.Customer,
               noSuratJalan: r.No_Surat_Jalan, item: r.Nama_Item, qty: angka_(r.Qty_Kg),
               status: r.Status, pencatat: r.Nama_Pencatat, foto: r.Foto_URL, fotoId: r.Foto_ID };
    }).reverse().slice(0, 150)
  };
}

/* =================================================================
   RIWAYAT INPUT & EDIT
   -----------------------------------------------------------------
   Aturan:
   - Supervisor / Admin : boleh edit entri apa pun, status apa pun.
   - STAF               : hanya entri yang dia catat sendiri dan masih MENUNGGU.
   - Setiap edit dicatat di kolom Log_Edit (siapa, kapan, apa yang berubah)
     dan di Log_Audit. Status tidak berubah karena edit.
   ================================================================= */

var JENIS_RIWAYAT = {
  BELI_MASUK : { sheet: 'PENERIMAAN', filter: function (r) { return r.Jenis === JENIS_PENERIMAAN.MASUK; } },
  BELI_RETUR : { sheet: 'PENERIMAAN', filter: function (r) { return r.Jenis === JENIS_PENERIMAAN.RETUR; } },
  JUAL_KELUAR: { sheet: 'PENGIRIMAN', filter: function (r) { return r.Jenis === JENIS_PENGIRIMAN.KELUAR; } },
  JUAL_RETUR : { sheet: 'PENGIRIMAN', filter: function (r) { return r.Jenis === JENIS_PENGIRIMAN.RETUR_MASUK; } }
};

function penandaPencatat_(u) { return u.email || ('manual:' + u.nama); }

/* Batas edit: entri lebih tua dari MAKS_EDIT_HARI (bawaan 30 hari, dihitung dari tanggal transaksi)
   dikunci untuk SEMUA peran — periode lama dianggap sudah ditutup. */
function maksEditHari_() { var n = parseInt(getSetting_('MAKS_EDIT_HARI'), 10); return isNaN(n) || n <= 0 ? 30 : n; }
function umurHari_(tanggal, waktu) {
  var d = tanggal ? new Date(String(tanggal) + 'T00:00:00') : new Date(waktu);
  if (isNaN(d.getTime())) d = new Date(waktu);
  return Math.floor((Date.now() - d.getTime()) / 86400000);
}
function dalamBatasEdit_(r) { return umurHari_(r.Tanggal, r.Waktu) <= maksEditHari_(); }
/* Aturan v8:
   - STAF: entri sendiri, hanya selama masih MENUNGGU → ubah/batalkan langsung (tanpa usulan). Setelah disetujui: lihat saja.
   - SUPERVISOR/ADMIN: ubah kapan saja (termasuk yang sudah disetujui).
   - Semua: tidak bisa lagi setelah MAKS_EDIT_HARI. */
/* v11 (tanpa review): STAF boleh ubah/batalkan entri sendiri selama 24 jam sejak dicatat;
   SUPERVISOR/ADMIN dengan akses GUDANG boleh ubah apa saja sampai MAKS_EDIT_HARI / bulan ditutup. */
var BATAS_EDIT_STAF_JAM_ = 24;
function alasanKunci_(u, r) {
  if (r.Status === STATUS_TRANSFER.DIBATALKAN) return 'DIBATALKAN';
  if (bulanTertutup_(r.Tanggal)) return 'BULAN_TUTUP';
  if (!dalamBatasEdit_(r)) return 'LEWAT_BATAS';
  if (bolehReview_(u)) return bolehModul_(u, MODUL.GUDANG) ? '' : 'BUKAN_MODUL';
  if (r.Dicatat_Oleh !== penandaPencatat_(u)) return 'BUKAN_MILIK';
  var jam = (Date.now() - new Date(r.Waktu).getTime()) / 36e5;
  if (!(jam <= BATAS_EDIT_STAF_JAM_)) return 'LEWAT_24JAM';
  return '';
}
function bolehEditEntri_(u, r) { return alasanKunci_(u, r) === ''; }

/** v11.2: setiap pembatalan WAJIB beralasan (anak-anak masih uji coba — jejaknya harus jelas). */
function alasanWajib_(alasan) {
  var a = String(alasan || '').trim();
  if (a.length < 3) throw new Error('Alasan pembatalan wajib diisi (minimal 3 huruf).');
  return a;
}

/* ---------- v11.2: foto menyusul ----------
   Foto bukti tidak lagi wajib saat input (supaya operasional tidak tertahan); diunggah belakangan dari riwayat.
   Boleh menambah foto: ADMIN; SUPERVISOR dengan modul sheet itu (GUDANG / PRODUKSI); STAF untuk entri sendiri —
   tanpa batas 24 jam, selama bulan belum ditutup dan masih dalam MAKS_EDIT_HARI. Foto yang sudah ada tidak diganti. */
function modulSheet_(nama) { return nama === SHEET.SHIFT ? MODUL.PRODUKSI : MODUL.GUDANG; }
function bolehFoto_(u, nama, r) {
  if (!u || !r) return false;
  if (r.Status === STATUS_TRANSFER.DIBATALKAN) return false;
  if (bulanTertutup_(r.Tanggal)) return false;
  if (!dalamBatasEdit_(r)) return false;
  if (u.peran === PERAN.ADMIN) return true;
  if (bolehReview_(u)) return bolehModul_(u, modulSheet_(nama));
  return r.Dicatat_Oleh === penandaPencatat_(u);
}
function sheetFoto_(id) {
  var pre = String(id).slice(0, 4);
  if (pre === 'DMG-') return SHEET.KERUSAKAN;
  return sheetDariId_(id);
}
/**
 * Tambah foto bukti ke entri yang disimpan tanpa foto. id: RCV/RTR/OUT/RTC/SHF/DMG; daur ulang pakai opsi.bagian 'kirim'|'terima'.
 * Mengembalikan { ok, foto (URL) }.
 */
function tambahFoto(id, foto, ident, opsi) {
  var u = penggunaSaatIni_(ident);
  if (!foto || String(foto).indexOf('data:image') !== 0) throw new Error('Foto belum dipilih.');
  var nama = sheetFoto_(id);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var r = cariEntri_(nama, id);
    if (!bolehFoto_(u, nama, r)) throw new Error('Tidak bisa menambah foto ke entri ini (bukan entri kamu / bulan sudah ditutup / sudah dibatalkan).');
    var kolUrl = 'Foto_URL', kolId = 'Foto_ID', prefix;
    if (nama === SHEET.DAUR) {
      var bagian = opsi && opsi.bagian === 'terima' ? 'terima' : 'kirim';
      kolUrl = bagian === 'terima' ? 'Foto_Terima_URL' : 'Foto_Kirim_URL'; kolId = ''; prefix = bagian === 'terima' ? 'DAUR-TERIMA' : 'DAUR-KIRIM';
    } else if (nama === SHEET.SHIFT) { kolId = ''; prefix = 'SHIFT'; }
    else if (nama === SHEET.KERUSAKAN) prefix = 'RUSAK';
    else prefix = String(id).slice(0, 3);
    /* v12.7: foto yang sudah ada boleh DIGANTI (opsi.ganti) — foto lama dihapus dari penyimpanan */
    var ganti = !!r[kolUrl];
    if (ganti && !(opsi && opsi.ganti)) throw new Error('Entri ini sudah punya foto — pakai "Ganti foto".');
    var f = unggahFoto_(foto, prefix);
    if (!f.url) throw new Error('Foto gagal disimpan' + (f.error ? ': ' + f.error : '.'));
    if (ganti) hapusFotoFile_(kolId ? r[kolId] : '', r[kolUrl]);
    var ubah = {}; ubah[kolUrl] = f.url; if (kolId) ubah[kolId] = f.id;
    if (HEADER[nama].indexOf('Log_Edit') >= 0) {
      ubah.Log_Edit = [r.Log_Edit, Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': ' + (ganti ? 'foto diganti' : 'foto ditambahkan')].filter(String).join('\n');
    }
    ubahBaris_(nama, r._baris, ubah);
    catatLog_(ganti ? 'FOTO_GANTI' : 'FOTO_TAMBAH', id, nama + (kolUrl !== 'Foto_URL' ? ' ' + kolUrl : ''));
    return { ok: true, foto: f.url, ganti: ganti };
  } finally { lock.releaseLock(); }
}

function sheetDariId_(id) {
  var pre = String(id).slice(0, 4);
  if (pre === 'OUT-' || pre === 'RTC-') return SHEET.PENGIRIMAN;
  if (pre === 'DUR-') return SHEET.DAUR;
  if (pre === 'SHF-') return SHEET.SHIFT;
  return SHEET.PENERIMAAN;
}

function ringkasEntri_(r, nama, u, tertunda) {
  var o = {
    id: r.ID, waktu: jam_(r.Waktu), tanggal: r.Tanggal,
    item: r.Nama_Item, kode: r.Kode_Item, qty: angka_(r.Qty_Kg),
    status: r.Status, pencatat: r.Nama_Pencatat, catatan: r.Catatan,
    noSuratJalan: r.No_Surat_Jalan || '',
    foto: r.Foto_URL, fotoId: r.Foto_ID, bolehFoto: !r.Foto_URL && bolehFoto_(u, nama, r), bolehGanti: !!r.Foto_URL && bolehFoto_(u, nama, r),
    catatanTinjau: r.Catatan_Tinjau || '', logEdit: r.Log_Edit || '',
    idPo: r.ID_PO || '', idAsal: r.ID_Penerimaan_Asal || '', catatanQc: r.Catatan_QC || '', idSo: r.ID_SO || '',
    bolehEdit: bolehEditEntri_(u, r),
    bolehBatal: bolehEditEntri_(u, r),
    kunci: alasanKunci_(u, r),            // '' | LEWAT_24JAM | LEWAT_BATAS | BUKAN_MILIK | BUKAN_MODUL | BULAN_TUTUP | DIBATALKAN
    perluPersetujuan: false,
    usulan: (tertunda && tertunda[r.ID]) || null,
    ditinjauOleh: r.Ditinjau_Oleh || '', lokasi: r.Lokasi || '',
    kelompok: kelompokWaktu_(r.Waktu)     // v12.9: baris yang disimpan sekaligus (satu kiriman) punya Waktu sama → satu surat jalan
  };
  if (nama === SHEET.PENERIMAAN) { o.partner = r.Supplier; o.jenis = r.Jenis; }
  if (nama === SHEET.PENGIRIMAN) { o.partner = r.Customer; o.jenis = r.Jenis; o.idKiriman = r.ID_Kiriman || ''; o.bolehSj = r.Jenis === JENIS_PENGIRIMAN.KELUAR && r.Status !== STATUS_TRANSFER.DIBATALKAN && !r.ID_Kiriman && bolehSj_(u); }
  return o;
}

function kelompokWaktu_(w) { var d = new Date(w); return isNaN(d) ? String(w || '') : String(d.getTime()); }

/** Riwayat input satu proses, terbaru dulu. */
function riwayatInput(jenis, hari, ident) {
  var u = penggunaSaatIni_(ident);
  var def = JENIS_RIWAYAT[jenis];
  if (!def) throw new Error('Jenis riwayat tidak dikenal: ' + jenis);
  var nama = SHEET[def.sheet];
  var batas = new Date();
  batas.setDate(batas.getDate() - (hari || 14));
  var tertunda = permintaanTertunda_();
  return baca_(nama)
    .filter(function (r) { return def.filter(r) && new Date(r.Waktu) >= batas; })
    .map(function (r) { return ringkasEntri_(r, nama, u, tertunda); })
    .reverse()
    .slice(0, 60);
}

/** Satu entri lengkap untuk form edit. */
function ambilEntri(id, ident) {
  var u = penggunaSaatIni_(ident);
  var nama = sheetDariId_(id);
  if (nama === SHEET.SHIFT) throw new Error('Pakai ambilLaporanShift untuk laporan shift.');
  if (nama === SHEET.DAUR) throw new Error('Pakai ambilDaurUlang untuk daur ulang.');
  var rows = baca_(nama);
  for (var i = 0; i < rows.length; i++) {
    if (rows[i].ID === id) {
      var o = ringkasEntri_(rows[i], nama, u, permintaanTertunda_());
      o.sheet = nama;
      return o;
    }
  }
  throw new Error('Entri tidak ditemukan: ' + id);
}

/** Susun perubahan untuk satu entri: validasi + kolom yang berubah + log manusiawi. Tidak menulis. */
function susunEdit_(nama, r, perubahan) {
  perubahan = perubahan || {};
  var peta = petaItem_();
  var ubah = {}, log = [];

  if (perubahan.kode !== undefined && perubahan.kode !== r.Kode_Item) {
    var it = peta[perubahan.kode];
    if (!it) throw new Error('Item tidak dikenal: ' + perubahan.kode);
    ubah.Kode_Item = it.kode; ubah.Nama_Item = it.nama;
    log.push('item: ' + r.Nama_Item + ' → ' + it.nama);
  }
  if (perubahan.qty !== undefined) {
    var q = angka_(perubahan.qty);
    if (q <= 0) throw new Error('Qty harus lebih dari 0.');
    if (q !== angka_(r.Qty_Kg)) { ubah.Qty_Kg = q; log.push('qty: ' + angka_(r.Qty_Kg) + ' → ' + q + ' kg'); }
  }
  if (perubahan.tanggal !== undefined) {
    var tg = tglValid_(perubahan.tanggal);
    if (tg !== String(r.Tanggal)) { ubah.Tanggal = tg; log.push('tanggal: ' + r.Tanggal + ' → ' + tg); }
  }
  if (perubahan.partner !== undefined) {
    var kolom = nama === SHEET.PENERIMAAN ? 'Supplier' : nama === SHEET.PENGIRIMAN ? 'Customer' : null;
    if (kolom && String(perubahan.partner) !== String(r[kolom])) {
      if (!String(perubahan.partner).trim()) throw new Error(kolom + ' tidak boleh kosong.');
      ubah[kolom] = perubahan.partner; log.push(kolom.toLowerCase() + ': ' + r[kolom] + ' → ' + perubahan.partner);
    }
  }
  if (perubahan.noSuratJalan !== undefined &&
      String(perubahan.noSuratJalan) !== String(r.No_Surat_Jalan || '')) {
    ubah.No_Surat_Jalan = perubahan.noSuratJalan;
    log.push('surat jalan: ' + (r.No_Surat_Jalan || '—') + ' → ' + (perubahan.noSuratJalan || '—'));
  }
  if (perubahan.catatan !== undefined && String(perubahan.catatan) !== String(r.Catatan || '')) {
    ubah.Catatan = perubahan.catatan; log.push('catatan diubah');
  }
  return { ubah: ubah, log: log };
}

function cariEntri_(nama, id) {
  var rows = baca_(nama);
  for (var i = 0; i < rows.length; i++) if (rows[i].ID === id) return rows[i];
  throw new Error('Entri tidak ditemukan: ' + id);
}

/** Terapkan perubahan ke entri (dipanggil oleh supervisor langsung, atau saat usulan disetujui). */
function terapkanEdit_(nama, id, perubahan, olehNama, awalan) {
  var r = cariEntri_(nama, id);
  if (bulanTertutup_(r.Tanggal)) throw new Error(pesanKunci_('BULAN_TUTUP'));
  var hasil = susunEdit_(nama, r, perubahan);
  if (!hasil.log.length) return { ok: true, berubah: false };
  if (hasil.ubah.Kode_Item && (r.ID_PO || r.ID_Penerimaan_Asal || r.ID_SO)) throw new Error('Item tidak bisa diganti karena entri ini merujuk PO / SO / penerimaan asal. Batalkan lalu buat baru.');
  var stempel = Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + olehNama + ': ' + (awalan || '') + hasil.log.join('; ');
  hasil.ubah.Log_Edit = [r.Log_Edit, stempel].filter(String).join('\n');
  ubahBaris_(nama, r._baris, hasil.ubah);
  var ubahQtyTgl = hasil.ubah.Qty_Kg !== undefined || hasil.ubah.Tanggal !== undefined;   // v12.1: tanggal ikut (jatuh tempo dari tanggal kirim/terima)
  if (nama === SHEET.PENERIMAAN && r.ID_PO && ubahQtyTgl) sinkronPo_(r.ID_PO);
  if (nama === SHEET.PENGIRIMAN && r.ID_SO && ubahQtyTgl) sinkronSo_(r.ID_SO);
  catatLog_('EDIT', id, hasil.log.join('; '));
  return { ok: true, berubah: true, log: hasil.log };
}

/**
 * perubahan = { kode, qty, tanggal, partner, noSuratJalan, catatan }  (yang tidak dikirim = tidak diubah)
 * v8: STAF mengubah langsung entri sendiri yang masih MENUNGGU; setelah ditinjau hanya SUPERVISOR/ADMIN.
 * Semua peran terkunci setelah MAKS_EDIT_HARI. (Mekanisme usulan Permintaan_Ubah tetap ada untuk data lama.)
 */
function simpanEditEntri(id, perubahan, ident, alasan) {
  var u = penggunaSaatIni_(ident);
  var nama = sheetDariId_(id);
  if (nama === SHEET.SHIFT) throw new Error('Pakai ubahLaporanShift untuk laporan shift.');
  if (nama === SHEET.DAUR) throw new Error('Pakai ubahDaurUlang untuk daur ulang.');
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var r = cariEntri_(nama, id);
    var kunci = alasanKunci_(u, r);
    if (kunci) throw new Error(pesanKunci_(kunci));
    return terapkanEdit_(nama, id, perubahan, u.nama, bolehReview_(u) ? '' : 'staf');
  } finally {
    lock.releaseLock();
  }
}

function pesanKunci_(kunci) {
  return kunci === 'SUDAH_DITINJAU' ? 'Entri sudah ditinjau supervisor — hanya supervisor/manager yang bisa mengubahnya.'
       : kunci === 'LEWAT_24JAM' ? 'Entri lebih dari ' + BATAS_EDIT_STAF_JAM_ + ' jam — hanya manager gudang yang bisa mengubahnya.'
       : kunci === 'BUKAN_MODUL' ? 'Akun ini tidak punya akses modul gudang.'
       : kunci === 'LEWAT_BATAS' ? 'Entri lebih tua dari ' + maksEditHari_() + ' hari — periode sudah ditutup, tidak bisa diubah.'
       : kunci === 'BULAN_TUTUP' ? 'Bulan entri ini sudah ditutup (tutup buku) — tidak bisa diubah.'
       : kunci === 'BUKAN_MILIK' ? 'Hanya entri yang kamu catat sendiri yang bisa diubah.'
       : kunci === 'DIBATALKAN' ? 'Entri sudah dibatalkan.' : 'Entri terkunci.';
}
/** Batal: supervisor lewat tinjauTransfer; staf → entri sendiri yang masih MENUNGGU langsung dibatalkan. */
function batalkanEntriSendiri(id, alasan, ident) {
  var u = penggunaSaatIni_(ident);
  var nama = sheetDariId_(id);
  if (nama === SHEET.DAUR) return batalkanDaurUlang(id, alasan, ident);
  alasan = alasanWajib_(alasan);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var r = cariEntri_(nama, id);
    var kunci = alasanKunci_(u, r);
    if (kunci) throw new Error(pesanKunci_(kunci));
    if (bolehReview_(u)) { lock.releaseLock(); lock = null; return tinjauTransfer(id, 'batal', alasan, ident); }
    ubahBaris_(nama, r._baris, {
      Status: STATUS_TRANSFER.DIBATALKAN, Ditinjau_Oleh: u.nama + ' (sendiri)', Waktu_Tinjau: new Date(),
      Catatan_Tinjau: [r.Catatan_Tinjau, 'dibatalkan sendiri' + (alasan ? ': ' + alasan : '')].filter(String).join(' | ')
    });
    if (nama === SHEET.PENERIMAAN && r.ID_PO) sinkronPo_(r.ID_PO);
    if (nama === SHEET.PENGIRIMAN && r.ID_SO) sinkronSo_(r.ID_SO);
    catatLog_('BATAL_SENDIRI', id, r.Nama_Item + ' ' + angka_(r.Qty_Kg) + ' kg' + (alasan ? ' | ' + alasan : ''));
    return { ok: true, status: STATUS_TRANSFER.DIBATALKAN };
  } finally {
    if (lock) lock.releaseLock();
  }
}

/* ---------- permintaan perubahan (usulan staf → persetujuan supervisor) ---------- */

function ajukanPermintaan_(u, jenis, nama, r, usulan, alasan, ringkasan) {
  var tertunda = baca_(SHEET.PERMINTAAN).filter(function (p) {
    return p.ID_Entri === r.ID && p.Status === STATUS_PERMINTAAN.MENUNGGU;
  });
  if (tertunda.length) throw new Error('Sudah ada usulan yang menunggu untuk entri ini (' + tertunda[0].ID + '). Tunggu supervisor meninjau.');
  var id = buatId_('REQ');
  tambah_(SHEET.PERMINTAAN, {
    ID: id, Waktu: new Date(), Jenis: jenis, ID_Entri: r.ID, Sheet_Entri: nama,
    Ringkasan: ringkasan || '', Usulan: JSON.stringify(usulan || {}), Alasan: alasan || '',
    Diajukan_Oleh: penandaPencatat_(u), Nama_Pengaju: u.nama,
    Status: STATUS_PERMINTAAN.MENUNGGU, Ditinjau_Oleh: '', Waktu_Tinjau: '', Catatan_Tinjau: ''
  });
  catatLog_('AJUKAN_' + jenis, r.ID, (ringkasan || '') + (alasan ? ' | ' + alasan : ''));
  return { ok: true, berubah: false, diajukan: true, idPermintaan: id, jenis: jenis };
}

/** Peta ID_Entri → usulan yang masih menunggu (untuk tanda di riwayat). */
function permintaanTertunda_() {
  var peta = {};
  baca_(SHEET.PERMINTAAN).forEach(function (p) {
    if (p.Status === STATUS_PERMINTAAN.MENUNGGU) peta[p.ID_Entri] = { id: p.ID, jenis: p.Jenis, ringkasan: p.Ringkasan, pengaju: p.Nama_Pengaju };
  });
  return peta;
}

/** Antrian usulan untuk supervisor. status: MENUNGGU (default) | DISETUJUI | DITOLAK */
function daftarPermintaan(ident, status) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u)) throw new Error('Hanya Supervisor / Admin yang bisa melihat usulan perubahan.');
  status = status || STATUS_PERMINTAAN.MENUNGGU;
  var cache = {};
  function entri(nama, id) {
    if (!cache[nama]) cache[nama] = baca_(nama);
    for (var i = 0; i < cache[nama].length; i++) if (cache[nama][i].ID === id) return cache[nama][i];
    return null;
  }
  return baca_(SHEET.PERMINTAAN).filter(function (p) { return p.Status === status; }).map(function (p) {
    var r = entri(p.Sheet_Entri, p.ID_Entri);
    var usulan = {}; try { usulan = JSON.parse(p.Usulan || '{}'); } catch (e) {}
    var o = { id: p.ID, waktu: jam_(p.Waktu), jenis: p.Jenis, idEntri: p.ID_Entri, sheet: p.Sheet_Entri,
              ringkasan: p.Ringkasan, alasan: p.Alasan, pengaju: p.Nama_Pengaju, status: p.Status,
              ditinjau: p.Ditinjau_Oleh, catatanTinjau: p.Catatan_Tinjau, usulan: usulan, entri: null };
    if (r) {
      o.entri = { item: r.Nama_Item, kode: r.Kode_Item, qty: angka_(r.Qty_Kg), tanggal: r.Tanggal, status: r.Status,
                  partner: r.Supplier || r.Customer || '', noSuratJalan: r.No_Surat_Jalan || '', catatan: r.Catatan || '',
                  jenis: r.Jenis || r.Arah, foto: r.Foto_URL, fotoId: r.Foto_ID, pencatat: r.Nama_Pencatat };
      if (usulan.kode && usulan.kode !== r.Kode_Item) { var it = petaItem_()[usulan.kode]; o.usulanNamaItem = it ? it.nama : usulan.kode; }
    }
    return o;
  }).reverse().slice(0, 80);
}

/** Supervisor: setuju (terapkan) / tolak usulan. */
function tinjauPermintaan(id, aksi, catatan, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u)) throw new Error('Hanya Supervisor / Admin yang bisa meninjau usulan.');
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var p = cariEntri_(SHEET.PERMINTAAN, id);
    if (p.Status !== STATUS_PERMINTAAN.MENUNGGU) throw new Error('Usulan sudah ditinjau (' + p.Status + ').');
    var usulan = {}; try { usulan = JSON.parse(p.Usulan || '{}'); } catch (e) {}
    var hasil = null;
    if (aksi === 'setuju') {
      var awalan = 'disetujui dari usulan ' + p.Nama_Pengaju + ' (' + p.ID + '): ';
      if (p.Jenis === JENIS_PERMINTAAN.EDIT) {
        hasil = terapkanEdit_(p.Sheet_Entri, p.ID_Entri, usulan, u.nama, awalan);
      } else if (p.Jenis === JENIS_PERMINTAAN.BATAL) {
        hasil = tinjauTransfer(p.ID_Entri, 'batal', [p.Alasan, catatan].filter(String).join(' | '), ident);
      } else throw new Error('Jenis usulan tidak dikenal: ' + p.Jenis);
    } else if (aksi !== 'tolak') throw new Error('Aksi tidak dikenal: ' + aksi);

    ubahBaris_(SHEET.PERMINTAAN, p._baris, {
      Status: aksi === 'setuju' ? STATUS_PERMINTAAN.DISETUJUI : STATUS_PERMINTAAN.DITOLAK,
      Ditinjau_Oleh: u.nama, Waktu_Tinjau: new Date(), Catatan_Tinjau: catatan || ''
    });
    catatLog_(aksi === 'setuju' ? 'SETUJU_USULAN' : 'TOLAK_USULAN', p.ID_Entri, p.ID + ' ' + p.Jenis + (catatan ? ' | ' + catatan : ''));
    return { ok: true, status: aksi === 'setuju' ? STATUS_PERMINTAAN.DISETUJUI : STATUS_PERMINTAAN.DITOLAK, hasil: hasil };
  } finally {
    lock.releaseLock();
  }
}

/* =================================================================
   ADMINISTRASI
   ================================================================= */

/* ---------- pengguna (ADMIN) ---------- */

function daftarPengguna(ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehAdmin_(u)) throw new Error('Hanya Admin yang bisa mengelola pengguna.');
  return baca_(SHEET.PENGGUNA).map(function (r) {
    return { baris: r._baris, email: r.Email || '', nama: r.Nama, peran: r.Peran || PERAN.STAF,
             lokasi: r.Lokasi || '', punyaPin: !!String(r.PIN || '').trim(),
             aktif: String(r.Aktif).toUpperCase() !== 'TIDAK',
             akses: aksesTeks_(r.Akses), modul: aksesPengguna_(r.Peran || PERAN.STAF, r.Akses) };
  });
}

/**
 * p = { baris (kosong = tambah baru), nama, email, peran, lokasi, pin (kosong = tidak diubah;
 *       'HAPUS' = kosongkan), aktif, akses: ['PO','SO',...] (SUPERVISOR saja; kosong = semua modul) }
 */
function simpanPengguna(p, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehAdmin_(u)) throw new Error('Hanya Admin yang bisa mengelola pengguna.');
  p = p || {};
  var nama = String(p.nama || '').trim();
  if (!nama) throw new Error('Nama wajib diisi.');
  var peran = [PERAN.STAF, PERAN.SUPERVISOR, PERAN.ADMIN].indexOf(p.peran) >= 0 ? p.peran : PERAN.STAF;
  var pin = p.pin === undefined || p.pin === null ? undefined : String(p.pin).trim();
  if (pin !== undefined && pin !== '' && pin !== 'HAPUS' && !/^\d{4,8}$/.test(pin)) {
    throw new Error('PIN harus 4–8 angka.');
  }
  var akses = peran === PERAN.SUPERVISOR ? aksesTeks_(p.akses) : '';   // ADMIN = semua, STAF = gudang

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var rows = baca_(SHEET.PENGGUNA);
    // nama harus unik
    for (var i = 0; i < rows.length; i++) {
      if (String(rows[i].Nama).toLowerCase() === nama.toLowerCase() && rows[i]._baris !== p.baris) {
        throw new Error('Nama "' + nama + '" sudah dipakai.');
      }
    }
    // jangan sampai admin terakhir dinonaktifkan / diturunkan
    var adminAktif = rows.filter(function (r) {
      return r.Peran === PERAN.ADMIN && String(r.Aktif).toUpperCase() !== 'TIDAK';
    });
    var target = null;
    for (var k = 0; k < rows.length; k++) if (rows[k]._baris === p.baris) target = rows[k];
    if (target && target.Peran === PERAN.ADMIN && adminAktif.length <= 1 &&
        (peran !== PERAN.ADMIN || p.aktif === false)) {
      throw new Error('Tidak bisa — ini admin terakhir yang aktif.');
    }

    var log;
    if (target) {
      var ubah = { Nama: nama, Email: p.email || '', Peran: peran, Lokasi: p.lokasi || '',
                   Aktif: p.aktif === false ? 'TIDAK' : 'YA', Akses: akses };
      if (pin === 'HAPUS') ubah.PIN = '';
      else if (pin) ubah.PIN = pin;
      ubahBaris_(SHEET.PENGGUNA, target._baris, ubah);
      log = 'ubah ' + nama + ' → ' + peran + (akses ? ' [' + akses + ']' : '') + (ubah.Aktif === 'TIDAK' ? ' (nonaktif)' : '') + (pin ? ' (PIN diubah)' : '');
    } else {
      tambah_(SHEET.PENGGUNA, { Email: p.email || '', Nama: nama, Peran: peran, Lokasi: p.lokasi || '',
                                PIN: (pin && pin !== 'HAPUS') ? pin : '', Aktif: p.aktif === false ? 'TIDAK' : 'YA', Akses: akses });
      log = 'tambah ' + nama + ' (' + peran + (akses ? ' [' + akses + ']' : '') + ')';
    }
    catatLog_('ADMIN_PENGGUNA', nama, log);
    return { ok: true };
  } finally {
    lock.releaseLock();
  }
}

/** Aktivitas satu pengguna (atau semua kalau nama kosong) dalam N hari. */
function aktivitasStaf(nama, hari, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u) || !bolehModul_(u, MODUL.MANAJEMEN)) throw new Error('Hanya akun dengan akses Manajemen (Manager / Admin).');
  hari = hari || 30;
  var batas = new Date(); batas.setDate(batas.getDate() - hari);
  var target = String(nama || '').trim().toLowerCase();
  function cocok(n) { return !target || String(n || '').toLowerCase() === target; }

  var per = {};
  function tambah(n, jenis, kg, waktu, label) {
    if (!cocok(n)) return;
    var k = n || '(tanpa nama)';
    if (!per[k]) per[k] = { nama: k, total: 0, kg: 0, jenis: {}, terakhir: 0, kejadian: [] };
    var x = per[k];
    x.total++; x.kg += kg;
    x.jenis[jenis] = (x.jenis[jenis] || 0) + 1;
    var t = new Date(waktu).getTime();
    if (t > x.terakhir) x.terakhir = t;
    x.kejadian.push({ t: t, waktu: jam_(waktu), jenis: jenis, label: label, kg: kg });
  }

  baca_(SHEET.PENERIMAAN).forEach(function (r) {
    if (new Date(r.Waktu) < batas) return;
    tambah(r.Nama_Pencatat, r.Jenis === JENIS_PENERIMAAN.RETUR ? 'RETUR_SUPPLIER' : 'MASUK', angka_(r.Qty_Kg), r.Waktu, r.Nama_Item + ' · ' + r.Supplier);
  });
  baca_(SHEET.PENGIRIMAN).forEach(function (r) {
    if (new Date(r.Waktu) < batas) return;
    tambah(r.Nama_Pencatat, r.Jenis === JENIS_PENGIRIMAN.RETUR_MASUK ? 'RETUR_CUSTOMER' : 'KELUAR', angka_(r.Qty_Kg), r.Waktu, r.Nama_Item + ' · ' + r.Customer);
  });
  baca_(SHEET.DAUR).forEach(function (r) {
    if (r.Status === STATUS_DAUR.DIBATALKAN) return;
    if (new Date(r.Waktu_Kirim) >= batas) tambah(r.Nama_Pencatat, 'DAUR_KIRIM', angka_(r.Total_Scrap_Kg), r.Waktu_Kirim, r.Vendor);
    if (r.Status === STATUS_DAUR.SELESAI && r.Waktu_Terima && new Date(r.Waktu_Terima) >= batas) tambah(r.Nama_Penerima, 'DAUR_TERIMA', angka_(r.Total_Hasil_Kg), r.Waktu_Terima, r.Vendor);
  });
  baca_(SHEET.SHIFT).forEach(function (r) {
    if (r.Status === STATUS_SHIFT.DIBATALKAN || new Date(r.Waktu) < batas) return;
    tambah(r.Nama_Pencatat, 'SHIFT', angka_(r.Total_Polybag_Kg), r.Waktu, 'S' + r.Shift + ' · blowing: ' + (r.Operator_Blowing || '—') + ' · cutting: ' + (r.Operator_Cutting || '—'));
  });
  baca_(SHEET.OPNAME).forEach(function (r) {
    if (new Date(r.Waktu) < batas) return;
    tambah(r.Nama_Pencatat, 'OPNAME', Math.abs(angka_(r.Selisih)), r.Waktu, r.Nama_Item + ' · ' + r.Lokasi);
  });
  // review & edit dari log audit
  baca_(SHEET.LOG).forEach(function (r) {
    if (new Date(r.Waktu) < batas) return;
    if (r.Aksi !== 'REVIEW' && r.Aksi !== 'EDIT' && r.Aksi !== 'SHIFT_UBAH' && r.Aksi !== 'BATAL_SENDIRI') return;
    // nama pelaku ada di detail? Log_Audit menyimpan email; untuk manual-ident pakai Ditinjau_Oleh — cukup hitung per aksi
  });

  var daftar = Object.keys(per).map(function (k) {
    var x = per[k];
    x.kg = bulat_(x.kg, 1);
    x.terakhirTxt = x.terakhir ? jam_(new Date(x.terakhir)) : '';
    x.kejadian.sort(function (a, b) { return b.t - a.t; });
    x.kejadian = x.kejadian.slice(0, 80);
    return x;
  }).sort(function (a, b) { return b.total - a.total; });

  return { hari: hari, daftar: daftar };
}

/* ---------- SKU (SUPERVISOR / ADMIN) ---------- */

function daftarSku(ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u)) throw new Error('Hanya Supervisor / Admin.');
  var dipakai = skuDipakai_();
  var lihatHpp = bolehLihatHpp_(u);
  return baca_(SHEET.ITEM).map(function (r) {
    var o = { baris: r._baris, kode: r.Kode_Item, nama: r.Nama_Item, kategori: r.Kategori, kualitas: String(r.Kualitas || '').trim(),
              ukuran: String(r.Ukuran || '').trim(), awal: angka_(r.Stok_Awal),
              aktif: String(r.Aktif).toUpperCase() !== 'TIDAK', dipakai: !!dipakai[r.Kode_Item] };
    if (lihatHpp) o.harga = angka_(r.Harga_Per_Kg);
    return o;
  });
}

function skuDipakai_() {
  var d = {};
  [SHEET.PENERIMAAN, SHEET.PENGIRIMAN, SHEET.SHIFT_DETAIL, SHEET.OPNAME, SHEET.DAUR_DETAIL, SHEET.PO, SHEET.SO].forEach(function (nama) {
    baca_(nama).forEach(function (r) { if (r.Kode_Item) d[r.Kode_Item] = true; });
  });
  return d;
}

/** p = { baris (kosong = baru), kode, nama, kategori, harga, awal, aktif } */
function simpanSku(p, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u) || !bolehModul_(u, MODUL.MANAJEMEN)) throw new Error('Hanya akun dengan akses Manajemen (Manager / Admin).');
  p = p || {};
  var kode = String(p.kode || '').trim().toUpperCase().replace(/\s+/g, '-');
  var nama = String(p.nama || '').trim();
  if (!kode || !nama) throw new Error('Kode dan nama wajib diisi.');
  if (!/^[A-Z0-9][A-Z0-9\-_.]{1,30}$/.test(kode)) throw new Error('Kode: huruf/angka/strip saja, 2–31 karakter.');
  var kat = [KATEGORI_ITEM.BAHAN_BAKU, KATEGORI_ITEM.BARANG_JADI, KATEGORI_ITEM.KEDUANYA, KATEGORI_ITEM.ROLL, KATEGORI_ITEM.SCRAP].indexOf(p.kategori) >= 0
            ? p.kategori : KATEGORI_ITEM.BAHAN_BAKU;
  var kual = String(p.kualitas || '').trim().toUpperCase().replace(/\s+/g, '_');
  if (kual && !KUALITAS[kual]) throw new Error('Kualitas tidak dikenal: ' + p.kualitas + ' (pilih KW / SUPER / SUPER_PLUS atau kosong).');

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var rows = baca_(SHEET.ITEM), target = null;
    for (var i = 0; i < rows.length; i++) {
      if (rows[i]._baris === p.baris) target = rows[i];
      else if (String(rows[i].Kode_Item).toUpperCase() === kode) throw new Error('Kode "' + kode + '" sudah ada.');
    }
    var ubah = { Kode_Item: kode, Nama_Item: nama, Kategori: kat, Kualitas: kual, Ukuran: String(p.ukuran || '').trim().slice(0, 60),
                 Stok_Awal: angka_(p.awal !== undefined ? p.awal : p.awalGBJ),
                 Aktif: p.aktif === false ? 'TIDAK' : 'YA' };
    if (p.harga !== undefined && p.harga !== null && String(p.harga) !== '') ubah.Harga_Per_Kg = angka_(p.harga);
    if (target) {
      if (target.Kode_Item !== kode && skuDipakai_()[target.Kode_Item]) {
        throw new Error('Kode tidak bisa diganti — SKU ini sudah dipakai di transaksi. Nonaktifkan lalu buat yang baru.');
      }
      ubahBaris_(SHEET.ITEM, target._baris, ubah);
      catatLog_('ADMIN_SKU', kode, 'ubah ' + nama);
    } else {
      if (ubah.Harga_Per_Kg === undefined) ubah.Harga_Per_Kg = '';
      tambah_(SHEET.ITEM, ubah);
      catatLog_('ADMIN_SKU', kode, 'tambah ' + nama);
    }
    return { ok: true, kode: kode };
  } finally {
    lock.releaseLock();
  }
}

/** Hapus beneran kalau belum pernah dipakai; kalau sudah, nonaktifkan. v13.2: alasan wajib (tercatat di Log_Audit). */
function hapusSku(kode, ident, alasan) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u) || !bolehModul_(u, MODUL.MANAJEMEN)) throw new Error('Hanya akun dengan akses Manajemen (Manager / Admin).');
  alasan = alasanWajib_(alasan);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var rows = baca_(SHEET.ITEM), target = null;
    for (var i = 0; i < rows.length; i++) if (rows[i].Kode_Item === kode) target = rows[i];
    if (!target) throw new Error('SKU tidak ditemukan: ' + kode);
    if (skuDipakai_()[kode]) {
      ubahBaris_(SHEET.ITEM, target._baris, { Aktif: 'TIDAK' });
      catatLog_('ADMIN_SKU', kode, 'nonaktif (sudah dipakai) — ' + alasan);
      return { ok: true, dihapus: false, dinonaktifkan: true };
    }
    sheet_(SHEET.ITEM).deleteRow(target._baris);
    lupakanMemo_(SHEET.ITEM);
    catatLog_('ADMIN_SKU', kode, 'hapus ' + (target.Nama_Item || '') + ' — ' + alasan);
    return { ok: true, dihapus: true, dinonaktifkan: false };
  } finally {
    lock.releaseLock();
  }
}

/* ---------- STOCK OPNAME (SUPERVISOR / ADMIN) ---------- */

/**
 * Daftar item + stok sistem, siap diisi stok fisik. v9: satu lokasi (GBJ).
 */
function siapkanOpname(ident, tanggal) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u) || !bolehModul_(u, MODUL.MANAJEMEN)) throw new Error('Hanya akun dengan akses Manajemen (Manager / Admin).');
  var lokasi = LOKASI.GBJ;
  var to = tanggalOpname_(tanggal);
  var stok = hitungStokSemua_(to.batas);
  var items = baca_(SHEET.ITEM).filter(function (r) {
    return r.Kode_Item && String(r.Aktif).toUpperCase() !== 'TIDAK';
  }).map(function (r) {
    var s = stok[r.Kode_Item];
    return { kode: r.Kode_Item, nama: r.Nama_Item, kategori: r.Kategori, sistem: s ? s.gbj : 0 };
  });
  return { lokasi: lokasi, waktu: jam_(new Date()), tanggal: to.tanggal, akhirHari: !!to.batas, items: items };
}

/**
 * p = { baris:[{kode, fisik}], catatan }
 * Baris yang fisik-nya kosong dilewati. Selisih 0 tetap dicatat (bukti sudah dihitung).
 */
function simpanOpname(p, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u) || !bolehModul_(u, MODUL.MANAJEMEN)) throw new Error('Hanya akun dengan akses Manajemen (Manager / Admin).');
  if (!p || !p.baris || !p.baris.length) throw new Error('Belum ada item yang dihitung.');
  var lokasi = LOKASI.GBJ;

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var peta = petaItem_();
    var to = tanggalOpname_(p.tanggal);
    var stok = hitungStokSemua_(to.batas);
    var now = new Date();
    var idSesi = buatId_('OPN');
    var n = 0, totalSelisih = 0, plus = 0, minus = 0;

    p.baris.forEach(function (b) {
      if (b.fisik === '' || b.fisik === null || b.fisik === undefined) return;
      var it = peta[b.kode]; if (!it) throw new Error('Item tidak dikenal: ' + b.kode);
      var fisik = angka_(b.fisik);
      if (fisik < 0) throw new Error('Stok fisik tidak boleh negatif (' + it.nama + ').');
      var s = stok[b.kode];
      var sistem = s ? s.gbj : 0;
      var selisih = bulat_(fisik - sistem, 3);
      n++; totalSelisih += selisih;
      if (selisih > 0) plus += selisih; else minus += -selisih;
      tambah_(SHEET.OPNAME, {
        ID: buatId_('OPI'), ID_Sesi: idSesi, Waktu: now, Tanggal: to.tanggal, Lokasi: lokasi,
        Kode_Item: it.kode, Nama_Item: it.nama,
        Stok_Sistem: bulat_(sistem, 3), Stok_Fisik: fisik, Selisih: selisih,
        Catatan: b.catatan || p.catatan || '',
        Dicatat_Oleh: penandaPencatat_(u), Nama_Pencatat: u.nama
      });
    });
    if (!n) throw new Error('Belum ada item yang diisi stok fisiknya.');

    catatLog_('OPNAME', idSesi, lokasi + ' • ' + to.tanggal + ' • ' + n + ' item • selisih ' + bulat_(totalSelisih, 2) + ' kg');
    return { ok: true, idSesi: idSesi, lokasi: lokasi, tanggal: to.tanggal, jumlahItem: n,
             selisih: bulat_(totalSelisih, 2), lebih: bulat_(plus, 2), kurang: bulat_(minus, 2) };
  } finally {
    lock.releaseLock();
  }
}

function riwayatOpname(hari, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u) || !bolehModul_(u, MODUL.MANAJEMEN)) throw new Error('Hanya akun dengan akses Manajemen (Manager / Admin).');
  var batas = new Date(); batas.setDate(batas.getDate() - (hari || 90));
  var sesi = {};
  baca_(SHEET.OPNAME).forEach(function (r) {
    if (new Date(r.Waktu) < batas) return;
    var k = r.ID_Sesi;
    if (!sesi[k]) sesi[k] = { idSesi: k, waktuRaw: new Date(r.Waktu).getTime(), waktu: jam_(r.Waktu), tanggal: String(r.Tanggal || '').slice(0, 10),
                              lokasi: r.Lokasi, oleh: r.Nama_Pencatat, jumlahItem: 0,
                              lebih: 0, kurang: 0, item: [] };
    var x = sesi[k], d = angka_(r.Selisih);
    x.jumlahItem++;
    if (d > 0) x.lebih += d; else x.kurang += -d;
    x.item.push({ nama: r.Nama_Item, kode: r.Kode_Item, sistem: angka_(r.Stok_Sistem),
                  fisik: angka_(r.Stok_Fisik), selisih: d, catatan: r.Catatan });
  });
  return Object.keys(sesi).map(function (k) {
    var x = sesi[k];
    x.lebih = bulat_(x.lebih, 2); x.kurang = bulat_(x.kurang, 2);
    x.item.sort(function (a, b) { return Math.abs(b.selisih) - Math.abs(a.selisih); });
    return x;
  }).sort(function (a, b) { return b.waktuRaw - a.waktuRaw; });
}

/* =================================================================
   KALENDER AKTIVITAS  (Beranda)
   ================================================================= */

/**
 * bulan: 'yyyy-MM'. Mengembalikan ringkasan per hari + daftar kejadian.
 * HPP / harga tidak pernah ikut di sini.
 */
function kalender(bulan, ident) {
  penggunaSaatIni_(ident);
  var m = /^(\d{4})-(\d{2})$/.exec(String(bulan || ''));
  var now = new Date();
  var thn = m ? parseInt(m[1], 10) : now.getFullYear();
  var bln = m ? parseInt(m[2], 10) - 1 : now.getMonth();
  var awal = new Date(thn, bln, 1), akhir = new Date(thn, bln + 1, 1);

  var hari = {};
  function h(d) {
    var k = tglStr_(d);
    if (!hari[k]) hari[k] = { tanggal: k, masuk: 0, keluar: 0, daur: 0, shift: 0,
                              susutTinggi: 0, menunggu: 0, ditandai: 0, kg: 0, kejadian: [] };
    return hari[k];
  }
  function dalam(d) { return d >= awal && d < akhir; }
  function pushK(d, obj) { var x = h(d); x.kejadian.push(obj); }

  baca_(SHEET.PENERIMAAN).forEach(function (r) {
    var d = new Date(r.Waktu); if (!dalam(d) || !dihitung_(r)) return;
    var x = h(d), q = angka_(r.Qty_Kg);
    var retur = r.Jenis === JENIS_PENERIMAAN.RETUR;
    if (retur) x.keluar += q; else { x.masuk += q; x.kg += q; }
    if (r.Status === STATUS_TRANSFER.MENUNGGU) x.menunggu++;
    if (r.Status === STATUS_TRANSFER.DITANDAI) x.ditandai++;
    pushK(d, { t: d.getTime(), jam: Utilities.formatDate(d, APP.zona, 'HH:mm'),
      jenis: retur ? 'RETUR_SUPPLIER' : 'MASUK', label: (retur ? 'GBJ → ' : '') + r.Supplier + (retur ? '' : ' → GBJ'),
      item: r.Nama_Item, qty: q, status: r.Status, oleh: r.Nama_Pencatat, id: r.ID, sheet: 'entri' });
  });

  baca_(SHEET.PENGIRIMAN).forEach(function (r) {
    var d = new Date(r.Waktu); if (!dalam(d) || !dihitung_(r)) return;
    var x = h(d), q = angka_(r.Qty_Kg);
    var retur = r.Jenis === JENIS_PENGIRIMAN.RETUR_MASUK;
    if (retur) x.masuk += q; else x.keluar += q;
    if (r.Status === STATUS_TRANSFER.MENUNGGU) x.menunggu++;
    if (r.Status === STATUS_TRANSFER.DITANDAI) x.ditandai++;
    pushK(d, { t: d.getTime(), jam: Utilities.formatDate(d, APP.zona, 'HH:mm'),
      jenis: retur ? 'RETUR_CUSTOMER' : 'KELUAR', label: retur ? r.Customer + ' → GBJ' : 'GBJ → ' + r.Customer,
      item: r.Nama_Item, qty: q, status: r.Status, oleh: r.Nama_Pencatat, id: r.ID, sheet: 'entri' });
  });

  /* v9: daur ulang scrap — kirim ke chassen & terima biji plastik */
  baca_(SHEET.DAUR).forEach(function (r) {
    if (r.Status === STATUS_DAUR.DIBATALKAN) return;
    var dk = new Date(r.Waktu_Kirim);
    if (dalam(dk)) {
      var xk = h(dk); xk.daur = (xk.daur || 0) + 1;
      pushK(dk, { t: dk.getTime(), jam: Utilities.formatDate(dk, APP.zona, 'HH:mm'),
        jenis: 'DAUR_KIRIM', label: 'Scrap → ' + r.Vendor, item: '', qty: angka_(r.Total_Scrap_Kg),
        status: r.Status, oleh: r.Nama_Pencatat, id: r.ID, sheet: 'daur' });
    }
    if (r.Status === STATUS_DAUR.SELESAI && r.Waktu_Terima) {
      var dt = new Date(r.Waktu_Terima);
      if (dalam(dt)) {
        var xt = h(dt); xt.daur = (xt.daur || 0) + 1;
        if (r.Status_Susut && r.Status_Susut !== 'NORMAL') xt.susutTinggi++;
        pushK(dt, { t: dt.getTime(), jam: Utilities.formatDate(dt, APP.zona, 'HH:mm'),
          jenis: 'DAUR_TERIMA', label: r.Vendor + ' → GBJ', item: '', qty: angka_(r.Total_Hasil_Kg),
          status: r.Status_Susut, susut: angka_(r.Susut_Kg), persen: angka_(r.Susut_Persen),
          oleh: r.Nama_Penerima, id: r.ID, sheet: 'daur' });
      }
    }
  });

  /* v10: laporan shift — satu kejadian per laporan (blowing / cutting) */
  baca_(SHEET.SHIFT).forEach(function (r) {
    if (r.Status === STATUS_SHIFT.DIBATALKAN) return;
    var ds = new Date(String(r.Tanggal) + 'T12:00:00'); if (isNaN(ds.getTime())) ds = new Date(r.Waktu);
    if (!dalam(ds)) return;
    var x = h(ds); x.shift++;
    var bagian = [];
    if (r.Operator_Blowing || angka_(r.Total_Roll_Kg)) bagian.push('Blowing (' + (r.Operator_Blowing || '—') + ') roll ' + bulat_(angka_(r.Total_Roll_Kg), 1) + ' kg');
    if (r.Operator_Cutting || angka_(r.Total_Polybag_Kg)) bagian.push('Cutting (' + (r.Operator_Cutting || '—') + ') polybag ' + bulat_(angka_(r.Total_Polybag_Kg), 1) + ' kg');
    pushK(ds, { t: new Date(r.Waktu).getTime(), jam: 'S' + r.Shift,
      jenis: 'SHIFT', label: bagian.join(' · '),
      item: 'polybag', qty: angka_(r.Total_Polybag_Kg), roll: angka_(r.Total_Roll_Kg), ambil: angka_(r.Total_Ambil_Kg),
      bs: angka_(r.Total_BS_Blowing_Kg) + angka_(r.Total_BS_Cutting_Kg),
      status: '', oleh: r.Nama_Pencatat, id: r.ID, sheet: 'shift' });
  });

  var sesiOpn = {};
  baca_(SHEET.OPNAME).forEach(function (r) {
    var d = new Date(r.Waktu); if (!dalam(d)) return;
    var k = r.ID_Sesi;
    if (!sesiOpn[k]) { sesiOpn[k] = { d: d, lokasi: r.Lokasi, n: 0, selisih: 0, oleh: r.Nama_Pencatat }; }
    sesiOpn[k].n++; sesiOpn[k].selisih += angka_(r.Selisih);
  });
  Object.keys(sesiOpn).forEach(function (k) {
    var o = sesiOpn[k]; var x = h(o.d); x.opname = (x.opname || 0) + 1;
    pushK(o.d, { t: o.d.getTime(), jam: Utilities.formatDate(o.d, APP.zona, 'HH:mm'),
      jenis: 'OPNAME', label: o.lokasi + ' · ' + o.n + ' item', item: '', qty: bulat_(o.selisih, 1),
      status: '', oleh: o.oleh });
  });

  var daftar = Object.keys(hari).sort().map(function (k) {
    var x = hari[k];
    x.kejadian.sort(function (a, b) { return b.t - a.t; });
    x.masuk = bulat_(x.masuk, 1); x.keluar = bulat_(x.keluar, 1); x.kg = bulat_(x.kg, 1);
    return x;
  });

  return {
    bulan: Utilities.formatDate(awal, APP.zona, 'yyyy-MM'),
    hariIni: tglStr_(now),
    jumlahHari: new Date(thn, bln + 1, 0).getDate(),
    hariPertama: awal.getDay(),           // 0 = Minggu
    hari: daftar
  };
}

/* ==== Media.gs ==== */
/**********************************************************************
 * IPC — Inventory & Production Control (MVP)
 * File 3 of 3 : Media.gs   — foto bukti + OCR surat jalan
 **********************************************************************/

/* ================= FOTO BUKTI ================= */

function dataUrlKeBlob_(dataUrl, namaFile) {
  var m = String(dataUrl).match(/^data:([^;]+);base64,(.*)$/);
  if (!m) throw new Error('Format foto tidak valid.');
  var bytes = Utilities.base64Decode(m[2]);
  return Utilities.newBlob(bytes, m[1], namaFile);
}

/**
 * Simpan foto ke folder Drive, atur agar bisa dilihat via link.
 * return { url, id }
 */
function unggahFoto_(dataUrl, prefix) {
  try {
    var stempel = Utilities.formatDate(new Date(), APP.zona, 'yyyyMMdd-HHmmss');
    var nama = (prefix || 'IPC') + '_' + stempel + '_' + emailAktif_().split('@')[0] + '.jpg';
    var blob = dataUrlKeBlob_(dataUrl, nama);
    var folder = ambilAtauBuatFolder_();
    var file = folder.createFile(blob);
    try {
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    } catch (e) {
      // domain bisa melarang link sharing — foto tetap tersimpan
    }
    return { url: file.getUrl(), id: file.getId() };
  } catch (e) {
    catatLog_('FOTO_GAGAL', '', String(e));
    return { url: '', id: '', error: String(e) };
  }
}

/** v12.7: hapus file foto lama (saat foto diganti). id boleh kosong → diambil dari URL /foto/<id>.jpg. Gagal = diabaikan (foto yatim dibersihkan belakangan). */
function hapusFotoFile_(id, url) {
  var fid = String(id || '').trim();
  if (!fid) { var m = String(url || '').match(/\/foto\/([A-Za-z0-9_-]+)\.jpg/); if (m) fid = m[1]; }
  if (!fid) return false;
  try { DriveApp.getFileById(fid).setTrashed(true); return true; } catch (e) { return false; }
}

/** Dipanggil dari UI (upload duluan, lalu simpan transfer). */
function unggahFoto(dataUrl, prefix) {
  penggunaSaatIni_();
  return unggahFoto_(dataUrl, prefix);
}

/* ================= OCR SURAT JALAN ================= */

/**
 * Baca surat jalan dari foto. Butuh Advanced Drive Service (v2 atau v3).
 * return { ok, teks, noSuratJalan, kandidatQty:[{qty,satuan,konteks}], qtySaran }
 */
function ocrSuratJalan(dataUrl) {
  penggunaSaatIni_();
  if ((getSetting_('OCR_AKTIF') || 'YA').toUpperCase() !== 'YA') {
    return { ok: false, pesan: 'OCR dimatikan di Pengaturan.' };
  }
  if (typeof Drive === 'undefined') {
    return { ok: false, pesan: 'Advanced Drive Service belum diaktifkan (Services > Drive API).' };
  }

  var docId = null;
  try {
    var blob = dataUrlKeBlob_(dataUrl, 'ocr_' + Date.now() + '.jpg');
    var bahasa = getSetting_('OCR_BAHASA') || 'id';
    var res;

    if (Drive.Files && typeof Drive.Files.insert === 'function') {           // Drive v2
      res = Drive.Files.insert(
        { title: 'OCR_TEMP_' + Date.now(), mimeType: 'application/vnd.google-apps.document' },
        blob, { ocr: true, ocrLanguage: bahasa });
    } else if (Drive.Files && typeof Drive.Files.create === 'function') {    // Drive v3
      res = Drive.Files.create(
        { name: 'OCR_TEMP_' + Date.now(), mimeType: 'application/vnd.google-apps.document' },
        blob, { ocrLanguage: bahasa });
    } else {
      return { ok: false, pesan: 'Drive API tidak mendukung OCR di project ini.' };
    }

    docId = res.id;
    var teks = DocumentApp.openById(docId).getBody().getText();
    var hasil = parseSuratJalan_(teks);
    hasil.ok = true;
    hasil.teks = teks.slice(0, 3000);
    catatLog_('OCR', hasil.noSuratJalan || '', 'saran qty: ' + hasil.qtySaran);
    return hasil;

  } catch (e) {
    return { ok: false, pesan: 'OCR gagal: ' + e };
  } finally {
    if (docId) { try { DriveApp.getFileById(docId).setTrashed(true); } catch (e2) {} }
  }
}

/**
 * Ambil no surat jalan + kandidat qty dari teks OCR.
 * Murni string parsing — aman dites di luar Apps Script.
 */
function parseSuratJalan_(teks) {
  var t = String(teks || '').replace(/ /g, ' ');
  var baris = t.split(/\r?\n/);

  /* --- nomor surat jalan --- */
  var noSJ = '';
  var polaNo = [
    /(?:surat\s*jalan|no\.?\s*sj|nomor\s*sj|sj\s*no|delivery\s*(?:order|note))\s*[:#.\-]?\s*([A-Z0-9][A-Z0-9\/\-\.]{3,})/i,
    /\b(SJ[\/\-][A-Z0-9\/\-\.]{3,})\b/i,
    /\b(DO[\/\-][A-Z0-9\/\-\.]{3,})\b/i
  ];
  for (var i = 0; i < polaNo.length && !noSJ; i++) {
    var m = t.match(polaNo[i]);
    if (m) noSJ = m[1].replace(/[.,;:]+$/, '').trim();
  }

  /* --- kandidat kuantitas --- */
  var satuanPola = '(kg|kgs|kilogram|gr|gram|ltr|liter|pcs|pc|pack|pak|bks|ctn|carton|karton|dus|box|sak|zak|bal|roll|unit)';
  var kandidat = [];
  var reQty = new RegExp('(\\d{1,3}(?:[.,]\\d{3})*(?:[.,]\\d{1,3})?|\\d+(?:[.,]\\d{1,3})?)\\s*' + satuanPola + '\\b', 'gi');

  baris.forEach(function (b) {
    var mm;
    reQty.lastIndex = 0;
    while ((mm = reQty.exec(b)) !== null) {
      var q = normalisasiAngka_(mm[1]);
      if (q > 0 && q < 10000000) {
        kandidat.push({ qty: q, satuan: mm[2].toLowerCase(), konteks: b.trim().slice(0, 90) });
      }
    }
  });

  /* baris yang menyebut jumlah/qty/total tanpa satuan */
  var reLabel = /(?:qty|quantity|jumlah|jml|total|banyaknya|netto|net\s*weight|berat)\s*[:=]?\s*(\d{1,3}(?:[.,]\d{3})*(?:[.,]\d{1,3})?|\d+(?:[.,]\d{1,3})?)/gi;
  var mL;
  while ((mL = reLabel.exec(t)) !== null) {
    var qv = normalisasiAngka_(mL[1]);
    if (qv > 0 && qv < 10000000) {
      kandidat.push({ qty: qv, satuan: '', konteks: potongSekitar_(t, mL.index) });
    }
  }

  /* dedupe, prioritas: punya satuan dulu, lalu nilai terbesar */
  var seen = {}, unik = [];
  kandidat.forEach(function (k) {
    var key = k.qty + '|' + k.satuan;
    if (seen[key]) return;
    seen[key] = true;
    unik.push(k);
  });
  unik.sort(function (a, b) {
    if (!!b.satuan !== !!a.satuan) return b.satuan ? 1 : -1;
    return b.qty - a.qty;
  });

  return {
    noSuratJalan: noSJ,
    kandidatQty: unik.slice(0, 8),
    qtySaran: unik.length ? unik[0].qty : null,
    satuanSaran: unik.length ? unik[0].satuan : ''
  };
}

/** "1.250,5" / "1,250.5" / "1250" -> 1250.5 */
function normalisasiAngka_(s) {
  var v = String(s).trim();
  var adaTitik = v.indexOf('.') >= 0, adaKoma = v.indexOf(',') >= 0;
  if (adaTitik && adaKoma) {
    if (v.lastIndexOf(',') > v.lastIndexOf('.')) v = v.replace(/\./g, '').replace(',', '.');
    else v = v.replace(/,/g, '');
  } else if (adaKoma) {
    var bagian = v.split(',');
    if (bagian.length === 2 && bagian[1].length === 3 && bagian[0].length <= 3) v = v.replace(',', '');
    else v = v.replace(',', '.');
  } else if (adaTitik) {
    var bg = v.split('.');
    if (bg.length > 2) v = v.replace(/\./g, '');
    else if (bg.length === 2 && bg[1].length === 3 && bg[0].length <= 3) v = v.replace('.', '');
  }
  var n = parseFloat(v);
  return isNaN(n) ? 0 : n;
}

function potongSekitar_(teks, idx) {
  var a = Math.max(0, idx - 30), b = Math.min(teks.length, idx + 50);
  return teks.slice(a, b).replace(/\s+/g, ' ').trim();
}

/* ================= TES CEPAT (jalankan manual di editor) ================= */

function tesParserSuratJalan() {
  var contoh = [
    'PT CONTOH PANGAN NUSANTARA',
    'SURAT JALAN No: SJ/2026/09/0184',
    'Kepada: Gudang Produksi',
    '1. Kacang Mete Mentah W240 ......... 250 kg',
    '2. Kacang Tanah Java .............. 1.250,5 kg',
    'Total Netto : 1500,5',
    'Jumlah koli: 32 karton'
  ].join('\n');
  Logger.log(JSON.stringify(parseSuratJalan_(contoh), null, 2));
}

/* ==== Pembelian.gs ==== */
/**********************************************************************
 * IPC — Inventory & Production Control (v10)
 * File 4 : Pembelian.gs
 *
 * Modul: migrasi skema, Pesanan Pembelian (PO), penerimaan vs PO,
 * retur dari penerimaan, invoice + validasi, harga rata-rata bergerak (v10),
 * laporan barang rusak, prediksi beli.
 **********************************************************************/

/* ================= MIGRASI SKEMA (otomatis sekali per versi) ================= */

/** Tambah sheet/kolom/setting yang belum ada. Aman dijalankan berulang. */
function migrasiSkema() {
  lupakanMemo_();
  var ss = ss_();
  migrasiV9_(ss);
  migrasiV10_(ss);
  migrasiV10_1_(ss);
  migrasiV11_(ss);
  migrasiV11_1_(ss);
  migrasiV12_0_1_(ss);
  migrasiV12_3_(ss);
  migrasiV13_6_(ss);
  Object.keys(SHEET).forEach(function (k) {
    var nama = SHEET[k], head = HEADER[nama];
    var sh = ss.getSheetByName(nama);
    if (!sh) {
      sh = ss.insertSheet(nama);
      sh.getRange(1, 1, 1, head.length).setValues([head]);
      sh.setFrozenRows(1);
      return;
    }
    var maxKol = sh.getMaxColumns();
    var ada = sh.getRange(1, 1, 1, maxKol).getValues()[0].map(String);
    var kurang = head.filter(function (h) { return ada.indexOf(h) < 0; });
    if (!kurang.length) return;
    var terakhir = 0;
    for (var i = ada.length - 1; i >= 0; i--) if (ada[i]) { terakhir = i + 1; break; }
    if (terakhir + kurang.length > maxKol) sh.insertColumnsAfter(Math.max(terakhir, 1), terakhir + kurang.length - maxKol);
    sh.getRange(1, terakhir + 1, 1, kurang.length).setValues([kurang]);
  });
  /* setting baru */
  var rows = baca_(SHEET.SETTING), adaKunci = {};
  rows.forEach(function (r) { adaKunci[r.Kunci] = true; });
  var shS = sheet_(SHEET.SETTING);
  DEFAULT_SETTING.forEach(function (d) { if (!adaKunci[d[0]]) shS.appendRow(d); });
  lupakanMemo_();
  try { PropertiesService.getScriptProperties().setProperty('SKEMA_VERSI', APP.versi); } catch (e) {}
  return 'Skema v' + APP.versi + ' siap.';
}

/**
 * v9: gudang produksi (GP) dihapus → satu lokasi.
 *  - Master_Item: Stok_Awal_GP digabung ke Stok_Awal_GBJ, kolomnya dihapus, header jadi 'Stok_Awal'.
 *  - Sheet 'Transfer' lama tidak dipakai lagi → diganti nama 'Transfer_lama' (data tetap ada, tidak dihitung;
 *    transfer GBJ↔GP dalam satu gudang memang saling meniadakan).
 * Aman dijalankan berulang.
 */
function migrasiV9_(ss) {
  var sh = ss.getSheetByName(SHEET.ITEM);
  if (sh) {
    var maxKol = sh.getMaxColumns();
    var head = sh.getRange(1, 1, 1, maxKol).getValues()[0].map(String);
    var iGbj = head.indexOf('Stok_Awal_GBJ'), iGp = head.indexOf('Stok_Awal_GP'), n = sh.getLastRow();
    if (iGbj >= 0 && iGp >= 0 && n >= 2) {
      var vG = sh.getRange(2, iGbj + 1, n - 1, 1).getValues(), vP = sh.getRange(2, iGp + 1, n - 1, 1).getValues();
      sh.getRange(2, iGbj + 1, n - 1, 1).setValues(vG.map(function (r, i) { return [angka_(r[0]) + angka_(vP[i][0])]; }));
    }
    if (iGp >= 0) { sh.deleteColumn(iGp + 1); if (iGp < iGbj) iGbj--; }
    if (iGbj >= 0) sh.getRange(1, iGbj + 1).setValue('Stok_Awal');
    lupakanMemo_(SHEET.ITEM);
  }
  var trf = ss.getSheetByName('Transfer');
  if (trf) { try { trf.setName('Transfer_lama'); } catch (e) {} }
}

/**
 * v10: pekerjaan per job diganti laporan shift (blowing / cutting); HPP FIFO diganti rata-rata bergerak + COGS bulanan.
 *  - Sheet 'Pekerjaan', 'Pekerjaan_Detail', 'Master_Standar_Susut' tidak dipakai lagi → diganti nama '<nama>_lama' (data tetap ada, tidak dihitung).
 *  - Master_Item: kolom Kualitas diisi otomatis untuk SKU standar; SKU roll / polybag / BS per kualitas ditambah kalau belum ada.
 *  - Setting METODE_HPP 'FIFO' → 'RATA'.
 * Aman dijalankan berulang.
 */
/** v13.3: kode SKU yang sengaja dihapus (ADMIN_SKU "hapus …") atau digabung (GABUNG_ITEM "A → B", A) — dari Log_Audit. */
function skuDihapusAdmin_() {
  var d = {};
  baca_(SHEET.LOG).forEach(function (r) {
    if (r.Aksi === 'ADMIN_SKU' && /^hapus/i.test(String(r.Detail || ''))) d[String(r.Referensi || '').toUpperCase()] = true;
    else if (r.Aksi === 'GABUNG_ITEM') { var a = String(r.Referensi || '').split(' → ')[0]; if (a) d[a.trim().toUpperCase()] = true; }
  });
  return d;
}

function migrasiV10_(ss) {
  ['Pekerjaan', 'Pekerjaan_Detail', 'Master_Standar_Susut'].forEach(function (n) {
    var sh = ss.getSheetByName(n);
    if (sh && !ss.getSheetByName(n + '_lama')) { try { sh.setName(n + '_lama'); } catch (e) {} }
  });
  lupakanMemo_();
  var sh = ss.getSheetByName(SHEET.ITEM);
  if (sh) {
    var maxKol = sh.getMaxColumns();
    var head = sh.getRange(1, 1, 1, maxKol).getValues()[0].map(String);
    if (head.indexOf('Kualitas') < 0) {
      var terakhir = 0; for (var i = head.length - 1; i >= 0; i--) if (head[i]) { terakhir = i + 1; break; }
      if (terakhir + 1 > maxKol) sh.insertColumnsAfter(Math.max(terakhir, 1), 1);
      sh.getRange(1, terakhir + 1).setValue('Kualitas');
      lupakanMemo_(SHEET.ITEM);
    }
    /* kualitas + SKU baru dari DUMMY_ITEM (yang belum ada).
       v13.3: migrasi ini jalan di setiap impor & setiap versi baru — SKU bawaan yang SENGAJA dihapus / digabung admin
       (tercatat di Log_Audit) tidak ditambah lagi, dan BS per kualitas tidak ditambah kalau sudah ada BS umum (SCR-BS). */
    var rows = baca_(SHEET.ITEM), ada = {}, dihapus = skuDihapusAdmin_(), adaBsUmum = !!bsUmum_();
    rows.forEach(function (r) { ada[String(r.Kode_Item).toUpperCase()] = r; });
    DUMMY_ITEM.forEach(function (d) {
      var r = ada[String(d[0]).toUpperCase()];
      if (!r && (dihapus[String(d[0]).toUpperCase()] || (adaBsUmum && d[2] === KATEGORI_ITEM.SCRAP && d[6]))) return;
      if (!r) tambah_(SHEET.ITEM, { Kode_Item: d[0], Nama_Item: d[1], Kategori: d[2], Harga_Per_Kg: d[3], Stok_Awal: d[4], Aktif: d[5], Kualitas: d[6] || '' });
      else if (!String(r.Kualitas || '').trim() && d[6]) ubahBaris_(SHEET.ITEM, r._baris, { Kualitas: d[6], Kategori: r.Kategori === KATEGORI_ITEM.BAHAN_BAKU && d[2] === KATEGORI_ITEM.SCRAP ? d[2] : r.Kategori });
    });
    /* BS lama yang terdaftar sebagai bahan baku (RM-BS-*) → nonaktif: BS sekarang SCR-BS-* (scrap) */
    rows.forEach(function (r) {
      if (/^RM-BS-/.test(String(r.Kode_Item)) && String(r.Aktif).toUpperCase() !== 'TIDAK') ubahBaris_(SHEET.ITEM, r._baris, { Aktif: 'TIDAK' });
    });
    lupakanMemo_(SHEET.ITEM);
  }
  var rowsS = baca_(SHEET.SETTING), ketS = {};
  DEFAULT_SETTING.forEach(function (d) { ketS[d[0]] = d[2]; });
  rowsS.forEach(function (r) {
    if (r.Kunci === 'METODE_HPP' && String(r.Nilai).toUpperCase() === 'FIFO') ubahBaris_(SHEET.SETTING, r._baris, { Nilai: 'RATA', Keterangan: ketS.METODE_HPP });
    else if (r.Kunci === 'BIAYA_PROSES_PER_KG' && ketS[r.Kunci] && r.Keterangan !== ketS[r.Kunci]) ubahBaris_(SHEET.SETTING, r._baris, { Keterangan: ketS[r.Kunci] });
  });
  /* akun manager produksi & sales manager (PIN bawaan — GANTI setelah login pertama) */
  var shP = ss.getSheetByName(SHEET.PENGGUNA);
  if (shP) {
    var adaNama = {};
    baca_(SHEET.PENGGUNA).forEach(function (r) { adaNama[String(r.Nama || '').trim().toLowerCase()] = true; });
    DUMMY_PENGGUNA.forEach(function (d) {
      if (d[3] !== 'Produksi' && d[3] !== 'Sales') return;
      if (adaNama[String(d[1]).toLowerCase()]) return;
      tambah_(SHEET.PENGGUNA, { Email: d[0], Nama: d[1], Peran: d[2], Lokasi: d[3], PIN: d[4], Aktif: d[5], Akses: d[6] || '' });
    });
  }
  lupakanMemo_();
}

/**
 * v11 (revamp akses): kolom Akses di Master_Pengguna (modul per akun); proses review dihapus —
 * entri MENUNGGU yang masih ada jadi DISETUJUI (sudah dihitung di stok sejak awal; laporan rusak MENUNGGU ikut final);
 * akun Yansen (PO), Deny (SO), Bastari (PRODUKSI) ditambahkan, akun lama Manager Produksi / Sales Manager dinonaktifkan. Aman diulang.
 */
function migrasiV11_(ss) {
  var shP = ss.getSheetByName(SHEET.PENGGUNA); if (!shP) return;
  var maxKol = shP.getMaxColumns();
  var head = shP.getRange(1, 1, 1, maxKol).getValues()[0].map(String);
  var baru = head.indexOf('Akses') < 0;
  if (baru) {
    var terakhir = 0; for (var i = head.length - 1; i >= 0; i--) if (head[i]) { terakhir = i + 1; break; }
    if (terakhir + 1 > maxKol) shP.insertColumnsAfter(Math.max(terakhir, 1), 1);
    shP.getRange(1, terakhir + 1).setValue('Akses');
    lupakanMemo_(SHEET.PENGGUNA);
  }
  var adaNama = {};
  baca_(SHEET.PENGGUNA).forEach(function (r) { adaNama[String(r.Nama || '').trim().toLowerCase()] = r; });
  var ditambah = 0;
  DUMMY_PENGGUNA.forEach(function (d) {
    if (!d[6] || d[2] !== PERAN.SUPERVISOR) return;                 // hanya akun modul (Yansen / Deny / Bastari)
    if (adaNama[String(d[1]).toLowerCase()]) return;
    tambah_(SHEET.PENGGUNA, { Email: d[0], Nama: d[1], Peran: d[2], Lokasi: d[3], PIN: d[4], Aktif: d[5], Akses: d[6] });
    ditambah++;
  });
  if (ditambah) {                                                    // hanya saat pertama kali: akun lama diganti akun modul
    ['manager produksi', 'sales manager'].forEach(function (n) {
      var r = adaNama[n]; if (r && String(r.Aktif).toUpperCase() !== 'TIDAK') ubahBaris_(SHEET.PENGGUNA, r._baris, { Aktif: 'TIDAK' });
    });
  }
  lupakanMemo_(SHEET.PENGGUNA);
  /* review dihapus: MENUNGGU → DISETUJUI (penerimaan & pengiriman sudah dihitung di stok; rusak MENUNGGU ikut final) */
  var n = 0, now = new Date();
  [SHEET.PENERIMAAN, SHEET.PENGIRIMAN, SHEET.KERUSAKAN].forEach(function (nama) {
    if (!ss.getSheetByName(nama)) return;
    baca_(nama).forEach(function (r) {
      if (r.Status !== STATUS_TRANSFER.MENUNGGU) return;
      ubahBaris_(nama, r._baris, { Status: STATUS_TRANSFER.DISETUJUI, Ditinjau_Oleh: 'sistem (review dihapus v11)', Waktu_Tinjau: now });
      n++;
    });
  });
  lupakanMemo_();
  if (n) {
    var rata = hitungRata_();
    baca_(SHEET.KERUSAKAN).forEach(function (r) {
      if (r.Ditinjau_Oleh === 'sistem (review dihapus v11)' && !angka_(r.Nilai_Kerugian)) ubahBaris_(SHEET.KERUSAKAN, r._baris, { Nilai_Kerugian: bulat_(rata.biaya[r.ID] || 0, 0) });
    });
  }
  if (baru || ditambah || n) catatLog_('MIGRASI_V11', '', (ditambah ? ditambah + ' akun modul ditambah; ' : '') + n + ' entri MENUNGGU difinalkan');
  lupakanMemo_();
}

/** v11.1: gudang dikerjakan Yansen (akses PO,GUDANG); akun Staff Gudang dinonaktifkan. Aman diulang. */
function migrasiV11_1_(ss) {
  if (!ss.getSheetByName(SHEET.PENGGUNA)) return;
  var n = 0, rows = baca_(SHEET.PENGGUNA);
  /* akun "Staff Gudang" bawaan hanya ada di DB yang dibuat sebelum v11.1 (ditandai akun lama Manager Produksi / Sales Manager);
     akun STAF bernama sama yang dibuat admin di instalasi baru tidak disentuh */
  var lama = rows.some(function (r) { var nm = String(r.Nama || '').trim().toLowerCase(); return nm === 'manager produksi' || nm === 'sales manager'; });
  rows.forEach(function (r) {
    var nama = String(r.Nama || '').trim().toLowerCase();
    if (nama === 'yansen' && aksesTeks_(r.Akses) === 'PO') { ubahBaris_(SHEET.PENGGUNA, r._baris, { Akses: 'PO,GUDANG' }); n++; }
    if (lama && nama === 'staff gudang' && String(r.Aktif).toUpperCase() !== 'TIDAK') { ubahBaris_(SHEET.PENGGUNA, r._baris, { Aktif: 'TIDAK' }); n++; }
  });
  if (n) { lupakanMemo_(SHEET.PENGGUNA); catatLog_('MIGRASI_V11_1', '', 'Yansen → PO,GUDANG; Staff Gudang nonaktif'); }
}

/** v12.0.1: Yansen juga membuat SO (sekali saja — kalau admin nanti mencabut SO, tidak dikembalikan). */
function migrasiV12_0_1_(ss) {
  if (!ss.getSheetByName(SHEET.PENGGUNA) || !ss.getSheetByName(SHEET.LOG)) return;
  if (baca_(SHEET.LOG).some(function (l) { return l.Aksi === 'MIGRASI_V12_0_1'; })) return;
  var n = 0;
  baca_(SHEET.PENGGUNA).forEach(function (r) {
    if (String(r.Nama || '').trim().toLowerCase() !== 'yansen') return;
    var ak = aksesTeks_(r.Akses);
    if (!ak || ak.split(',').indexOf('SO') >= 0) return;
    var baru = ak.split(','); baru.splice(Math.min(1, baru.length), 0, 'SO');
    ubahBaris_(SHEET.PENGGUNA, r._baris, { Akses: aksesTeks_(baru) }); n++;
  });
  lupakanMemo_(SHEET.PENGGUNA);
  catatLog_('MIGRASI_V12_0_1', '', n ? 'Yansen + SO' : 'tidak ada perubahan');
}

/** v13.6: modul KEUANGAN — sekali saja: manager yang sudah memegang PO + SO (pembelian & penjualan) ikut mendapat Keuangan.
 *  Akun dengan Akses kosong (semua modul) dan ADMIN sudah otomatis punya. Sesudah itu admin bebas mengubahnya di Admin → Pengguna. */
function migrasiV13_6_(ss) {
  if (!ss.getSheetByName(SHEET.PENGGUNA) || !ss.getSheetByName(SHEET.LOG)) return;
  if (baca_(SHEET.LOG).some(function (l) { return l.Aksi === 'MIGRASI_V13_6'; })) return;
  /* James, 9 Des 2026: yang mencatat keuangan adalah Yansen. Akun lain diberi lewat Admin → Pengguna (centang KEUANGAN).
     Akun dengan Akses kosong (semua modul) dan ADMIN sudah otomatis punya. */
  var nama = [];
  baca_(SHEET.PENGGUNA).forEach(function (r) {
    if (r.Peran !== PERAN.SUPERVISOR || String(r.Nama).trim().toLowerCase() !== 'yansen') return;
    var ak = aksesTeks_(r.Akses); if (!ak) return;
    var list = ak.split(',');
    if (list.indexOf('KEUANGAN') >= 0) return;
    list.push('KEUANGAN');
    ubahBaris_(SHEET.PENGGUNA, r._baris, { Akses: aksesTeks_(list) }); nama.push(r.Nama);
  });
  lupakanMemo_(SHEET.PENGGUNA);
  catatLog_('MIGRASI_V13_6', '', nama.length ? 'Keuangan untuk: ' + nama.join(', ') : 'tidak ada perubahan');
}

/** v12.3: no. surat jalan jadi opsional — setting WAJIB_SJ_KELUAR YA (bawaan lama) → TIDAK, sekali saja (admin boleh menyalakan lagi). */
function migrasiV12_3_(ss) {
  if (!ss.getSheetByName(SHEET.SETTING) || !ss.getSheetByName(SHEET.LOG)) return;
  if (baca_(SHEET.LOG).some(function (l) { return l.Aksi === 'MIGRASI_V12_3'; })) return;
  var ubah = (getSetting_('WAJIB_SJ_KELUAR') || '').toUpperCase() === 'YA';
  if (ubah) setSetting_('WAJIB_SJ_KELUAR', 'TIDAK');
  catatLog_('MIGRASI_V12_3', '', ubah ? 'WAJIB_SJ_KELUAR YA → TIDAK (no. surat jalan opsional)' : 'tidak ada perubahan');
}

/** Dipanggil di awal tiap request: migrasi hanya kalau versi skema berubah (1 property read). */
/**
 * v10.1: Laporan_Shift dari "satu baris per mesin" (kolom Mesin + Operator) → "satu baris per shift" (Operator_Blowing / Operator_Cutting,
 * total per mesin). Detail mendapat kolom Mesin. Sheet lama diarsipkan sebagai *_lama. Aman diulang.
 */
function migrasiV10_1_(ss) {
  var sh = ss.getSheetByName(SHEET.SHIFT); if (!sh) return;
  var head = sh.getRange(1, 1, 1, sh.getMaxColumns()).getValues()[0].map(String);
  if (head.indexOf('Mesin') < 0) return;   // sudah format v10.1 (atau sheet kosong baru)
  lupakanMemo_();
  /* baca_() memakai HEADER v10.1 → sheet lama dibaca dengan header barisnya sendiri */
  function bacaLama(sheet) {
    if (!sheet || sheet.getLastRow() < 2) return [];
    var h = sheet.getRange(1, 1, 1, sheet.getMaxColumns()).getValues()[0].map(String);
    return sheet.getRange(2, 1, sheet.getLastRow() - 1, h.length).getValues().filter(function (v) { return v.join('') !== ''; }).map(function (v) {
      var o = {}; h.forEach(function (k, i) { if (!k) return; var x = v[i]; if (KOLOM_TANGGAL_.test(k) && Object.prototype.toString.call(x) === '[object Date]') x = tglStr_(x); o[k] = x; }); return o;
    });
  }
  var shD = ss.getSheetByName(SHEET.SHIFT_DETAIL);
  var lama = bacaLama(sh), detLama = bacaLama(shD);
  if (!ss.getSheetByName(SHEET.SHIFT + '_lama')) sh.setName(SHEET.SHIFT + '_lama'); else sh.setName(SHEET.SHIFT + '_lama2');
  if (shD) { if (!ss.getSheetByName(SHEET.SHIFT_DETAIL + '_lama')) shD.setName(SHEET.SHIFT_DETAIL + '_lama'); else shD.setName(SHEET.SHIFT_DETAIL + '_lama2'); }
  lupakanMemo_();
  [SHEET.SHIFT, SHEET.SHIFT_DETAIL].forEach(function (n) {
    var s2 = ss.insertSheet(n); s2.getRange(1, 1, 1, HEADER[n].length).setValues([HEADER[n]]); s2.setFrozenRows(1);
  });
  lupakanMemo_();
  /* gabungkan per tanggal+shift (yang AKTIF); yang dibatalkan dibiarkan di arsip */
  var grup = {}, urut = [];
  lama.forEach(function (r) {
    if (r.Status === STATUS_SHIFT.DIBATALKAN) return;
    var k = String(r.Tanggal) + '|' + String(r.Shift);
    if (!grup[k]) { grup[k] = { rows: [] }; urut.push(k); }
    grup[k].rows.push(r);
  });
  var detPer = {}; detLama.forEach(function (d) { (detPer[d.ID_Shift] = detPer[d.ID_Shift] || []).push(d); });
  urut.forEach(function (k) {
    var rows = grup[k], r0 = rows.rows[0], id = buatId_('SHF');
    var o = { ID: id, Waktu: r0.Waktu, Tanggal: r0.Tanggal, Shift: String(r0.Shift), Operator_Blowing: '', Operator_Cutting: '',
              Total_Ambil_Kg: 0, Total_Roll_Kg: 0, Total_BS_Blowing_Kg: 0, Total_Roll_Pakai_Kg: 0, Total_Polybag_Kg: 0, Total_BS_Cutting_Kg: 0,
              Dicatat_Oleh: r0.Dicatat_Oleh, Nama_Pencatat: r0.Nama_Pencatat, Foto_URL: r0.Foto_URL || '', Catatan: '', Log_Edit: '', Status: STATUS_SHIFT.AKTIF };
    var catatan = [], log = [];
    rows.rows.forEach(function (r) {
      var mesin = r.Mesin === MESIN.CUTTING ? MESIN.CUTTING : MESIN.BLOWING;
      if (mesin === MESIN.BLOWING) { o.Operator_Blowing = r.Operator; o.Total_Ambil_Kg += angka_(r.Total_Ambil_Kg); o.Total_Roll_Kg += angka_(r.Total_Hasil_Kg); o.Total_BS_Blowing_Kg += angka_(r.Total_BS_Kg); }
      else { o.Operator_Cutting = r.Operator; o.Total_Roll_Pakai_Kg += angka_(r.Total_Roll_Pakai_Kg); o.Total_Polybag_Kg += angka_(r.Total_Hasil_Kg); o.Total_BS_Cutting_Kg += angka_(r.Total_BS_Kg); }
      if (r.Catatan) catatan.push(r.Catatan); if (r.Log_Edit) log.push(r.Log_Edit);
      (detPer[r.ID] || []).forEach(function (d) {
        tambah_(SHEET.SHIFT_DETAIL, { ID: buatId_('SDT'), ID_Shift: id, Mesin: mesin, Jenis: d.Jenis, Kode_Item: d.Kode_Item, Nama_Item: d.Nama_Item, Kualitas: d.Kualitas || '', Qty_Kg: angka_(d.Qty_Kg), Waktu: d.Waktu || r0.Waktu });
      });
    });
    o.Catatan = catatan.join(' | '); o.Log_Edit = log.join('\n');
    tambah_(SHEET.SHIFT, o);
  });
  lupakanMemo_();
  catatLog_('MIGRASI_V10_1', '', urut.length + ' laporan shift digabung per shift');
}

function pastikanSkema_() {
  if (typeof PropertiesService === 'undefined') return;
  try {
    var v = PropertiesService.getScriptProperties().getProperty('SKEMA_VERSI');
    if (v !== APP.versi) migrasiSkema();
  } catch (e) {}
}

/* ================= UTIL ================= */

function metodeHpp_() { return (getSetting_('METODE_HPP') || 'RATA').toUpperCase() === 'MASTER' ? 'MASTER' : 'RATA'; }
function wajibPo_()   { return (getSetting_('WAJIB_PO') || 'TIDAK').toUpperCase() === 'YA'; }

/** Kunci urutan kronologis: tanggal transaksi + jam pencatatan (supaya backdate tetap urut). */
function kunciWaktu_(tanggal, waktu) {
  var jam = '00:00:00.000';
  try { jam = Utilities.formatDate(new Date(waktu), APP.zona, 'HH:mm:ss.SSS'); } catch (e) {}
  return String(tanggal || '') + 'T' + jam;
}
/* urutan kalau waktu sama persis: penambahan dulu, baru pemakaian */
var PRIORITAS_EV_ = { MASUK: 0, RETUR_CUST: 0, DAUR_TERIMA: 0, OPNAME: 1, SHIFT: 2, RETUR: 3, JUAL: 3, RUSAK: 3, DAUR_KIRIM: 3 };

/* =================================================================
   PESANAN PEMBELIAN (PO) — manager
   ================================================================= */

function bolehPo_(u) { return bolehReview_(u) && bolehModul_(u, MODUL.PO); }
function bolehSo_(u) { return bolehReview_(u) && bolehModul_(u, MODUL.SO); }

function nomorPoBaru_() {
  var tgl = Utilities.formatDate(new Date(), APP.zona, 'yyMMdd');
  var n = baca_(SHEET.PO).filter(function (r) { return String(r.No_PO).indexOf('PO-' + tgl) === 0; })
    .map(function (r) { return String(r.No_PO); });
  var uniq = {}; n.forEach(function (x) { uniq[x] = 1; });
  return 'PO-' + tgl + '-' + String(Object.keys(uniq).length + 1).padStart(2, '0');
}

/**
 * p = { supplier, tanggal, perkiraanDatang, topHari, catatan,
 *       baris:[{ kode, qty, harga, spesifikasi }] }   (v10: topHari = termin pembayaran, jatuh tempo = perkiraan datang + TOP)
 */
function simpanPo(p, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehPo_(u)) throw new Error('Hanya Manager / Admin yang bisa membuat pesanan pembelian.');
  if (!p || !String(p.supplier || '').trim()) throw new Error('Supplier belum dipilih.');
  if (!p.baris || !p.baris.length) throw new Error('Item PO belum diisi.');
  var peta = petaItem_();
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var now = new Date(), tanggal = tglValid_(p.tanggal);
    var datang = String(p.perkiraanDatang || '').trim();
    if (datang && !/^\d{4}-\d{2}-\d{2}$/.test(datang)) throw new Error('Format perkiraan datang harus YYYY-MM-DD.');
    var top = topValid_(p.topHari), topDari = topDariValid_(p.topDari);
    var jatuhTempo = jatuhTempo_(topDari === 'DOKUMEN' ? tanggal : (datang || tanggal), top);
    var noPo = nomorPoBaru_(), ids = [], total = 0, nilai = 0;
    /* v12.4: periksa semua baris dulu, baru tulis */
    var siap = p.baris.map(function (b, i) {
      var it = peta[b.kode]; if (!it) throw new Error('Baris #' + (i + 1) + ': item tidak dikenal (' + b.kode + ')');
      var q = angka_(b.qty), h = angka_(b.harga);
      if (q <= 0) throw new Error('Baris #' + (i + 1) + ' (' + it.nama + '): qty harus > 0');
      if (h <= 0) throw new Error('Baris #' + (i + 1) + ' (' + it.nama + '): harga beli per kg belum diisi');
      return { it: it, q: q, h: h, ukuran: b.ukuran, spesifikasi: b.spesifikasi };
    });
    siap.forEach(function (b) {
      var it = b.it, q = b.q, h = b.h;
      var id = buatId_('PO'); ids.push(id); total += q; nilai += q * h;
      tambah_(SHEET.PO, {
        ID: id, No_PO: noPo, Waktu: now, Tanggal: tanggal, Supplier: p.supplier,
        Kode_Item: it.kode, Nama_Item: it.nama, Qty_Kg: q, Harga_Per_Kg: h,
        Spesifikasi: b.spesifikasi || '', Perkiraan_Datang: datang, Qty_Diterima_Kg: 0,
        Status: STATUS_PO.TERBUKA, Dibuat_Oleh: penandaPencatat_(u), Nama_Pembuat: u.nama,
        Catatan: p.catatan || '', Log_Edit: '', TOP_Hari: top, Jatuh_Tempo: jatuhTempo,
        Ukuran: ukuranBaris_(b.ukuran, it), TOP_Dari: topDari
      });
    });
    catatLog_('PO_BUAT', noPo, p.supplier + ' • ' + ids.length + ' item • ' + bulat_(total, 2) + ' kg • ' + mataUang_() + ' ' + bulat_(nilai, 0));
    return { ok: true, noPo: noPo, ids: ids, totalKg: bulat_(total, 2), nilai: bulat_(nilai, 0) };
  } finally { lock.releaseLock(); }
}

/** perubahan = { qty, harga, spesifikasi, perkiraanDatang, catatan } untuk satu baris PO */
function ubahPo(id, perubahan, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehPo_(u)) throw new Error('Hanya Manager / Admin yang bisa mengubah PO.');
  perubahan = perubahan || {};
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var r = cariEntri_(SHEET.PO, id);
    if (r.Status === STATUS_PO.DIBATALKAN) throw new Error('PO sudah dibatalkan.');
    var ubah = {}, log = [], hargaTerima = null;
    /* v13.5: barang boleh diganti selama baris ini belum ada penerimaan */
    if (perubahan.kode !== undefined && String(perubahan.kode || '') && String(perubahan.kode) !== String(r.Kode_Item)) {
      if (angka_(r.Qty_Diterima_Kg) > 0) throw new Error('Barang tidak bisa diganti karena sudah ada penerimaan (' + angka_(r.Qty_Diterima_Kg) + ' kg).');
      var itB = petaItem_()[perubahan.kode];
      if (!itB || String(itB.aktif).toUpperCase() === 'TIDAK') throw new Error('Barang tidak dikenal / sudah nonaktif: ' + perubahan.kode);
      ubah.Kode_Item = itB.kode; ubah.Nama_Item = itB.nama; log.push('barang: ' + r.Nama_Item + ' → ' + itB.nama);
    }
    if (perubahan.qty !== undefined) {
      var q = angka_(perubahan.qty);
      if (q <= 0) throw new Error('Qty harus > 0.');
      if (q < angka_(r.Qty_Diterima_Kg)) throw new Error('Qty tidak boleh lebih kecil dari yang sudah diterima (' + angka_(r.Qty_Diterima_Kg) + ' kg).');
      if (q !== angka_(r.Qty_Kg)) { ubah.Qty_Kg = q; log.push('qty: ' + angka_(r.Qty_Kg) + ' → ' + q); }
    }
    if (perubahan.harga !== undefined) {
      var h = angka_(perubahan.harga);
      if (h <= 0) throw new Error('Harga harus > 0.');
      if (h !== angka_(r.Harga_Per_Kg)) { ubah.Harga_Per_Kg = h; log.push('harga: ' + angka_(r.Harga_Per_Kg) + ' → ' + h); hargaTerima = h; }
    }
    if (perubahan.spesifikasi !== undefined && String(perubahan.spesifikasi) !== String(r.Spesifikasi || '')) { ubah.Spesifikasi = perubahan.spesifikasi; log.push('spesifikasi diubah'); }
    if (perubahan.perkiraanDatang !== undefined && String(perubahan.perkiraanDatang) !== String(r.Perkiraan_Datang || '')) { ubah.Perkiraan_Datang = perubahan.perkiraanDatang; log.push('perkiraan datang: ' + (r.Perkiraan_Datang || '—') + ' → ' + (perubahan.perkiraanDatang || '—')); }
    if (perubahan.topHari !== undefined && topValid_(perubahan.topHari) !== angka_(r.TOP_Hari)) { ubah.TOP_Hari = topValid_(perubahan.topHari); log.push('TOP: ' + angka_(r.TOP_Hari) + ' → ' + ubah.TOP_Hari + ' hari'); }
    if (perubahan.ukuran !== undefined && String(perubahan.ukuran || '').trim() !== String(r.Ukuran || '')) { ubah.Ukuran = String(perubahan.ukuran || '').trim().slice(0, 60); log.push('ukuran: ' + (r.Ukuran || '—') + ' → ' + (ubah.Ukuran || '—')); }
    if (perubahan.topDari !== undefined && topDariValid_(perubahan.topDari) !== topDariValid_(r.TOP_Dari)) { ubah.TOP_Dari = topDariValid_(perubahan.topDari); log.push('TOP dihitung dari ' + (ubah.TOP_Dari === 'DOKUMEN' ? 'tanggal PO' : 'tanggal diterima')); }
    if (perubahan.catatan !== undefined && String(perubahan.catatan) !== String(r.Catatan || '')) { ubah.Catatan = perubahan.catatan; log.push('catatan diubah'); }
    if (!log.length) return { ok: true, berubah: false };
    /* v13.5: harga baris yang sudah diterima ikut ke penerimaannya (sama seperti validasi invoice) — kecuali bulannya sudah ditutup */
    var terima = hargaTerima === null ? [] : penerimaanPo_(id);
    terima.forEach(function (x) {
      if (bulanTertutup_(x.Tanggal)) throw new Error('Harga tidak bisa diubah: penerimaan PO ini tanggal ' + String(x.Tanggal).slice(0, 10) + ' ada di bulan yang sudah ditutup.');
    });
    var stempel = Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': ' + log.join('; ');
    ubah.Log_Edit = [r.Log_Edit, stempel].filter(String).join('\n');
    ubahBaris_(SHEET.PO, r._baris, ubah);
    terima.forEach(function (x) {
      var st = Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': harga ikut PO ' + r.No_PO + ': ' + angka_(x.Harga_Per_Kg) + ' → ' + hargaTerima;
      ubahBaris_(SHEET.PENERIMAAN, x._baris, { Harga_Per_Kg: hargaTerima, Log_Edit: [x.Log_Edit, st].filter(String).join('\n') });
    });
    if (ubah.Qty_Kg !== undefined) sinkronPo_(id); else sinkronJatuhTempoPo_(r.No_PO);
    catatLog_('PO_UBAH', id, log.join('; ') + (terima.length ? ' • harga ' + terima.length + ' penerimaan ikut diubah' : ''));
    return { ok: true, berubah: true, log: log, penerimaanIkut: terima.length };
  } finally { lock.releaseLock(); }
}

/** Penerimaan MASUK (yang dihitung) yang merujuk satu baris PO. */
function penerimaanPo_(idPo) {
  return baca_(SHEET.PENERIMAAN).filter(function (x) { return x.ID_PO === idPo && x.Jenis === JENIS_PENERIMAAN.MASUK && dihitung_(x); });
}

/* v13.5 (Max 8 Des 2026): PO yang sudah diterima / selesai boleh dihapus. Penerimaannya ikut dibatalkan (stok turun) —
   hanya kalau pengguna sudah menyetujuinya (opsi.ikutPenerimaan) dan punya akses Gudang (atau Admin). Ditolak kalau ada
   penerimaan di bulan yang sudah ditutup, lewat MAKS_EDIT_HARI, sudah ada retur ke supplier, atau sudah ada invoice supplier. */
function cekBatalPo_(u, r, opsi) {
  if (r.Status === STATUS_PO.DIBATALKAN) throw new Error('PO sudah dibatalkan.');
  var terima = penerimaanPo_(r.ID);
  if (!terima.length) return terima;
  var kg = terima.reduce(function (t, x) { return t + angka_(x.Qty_Kg); }, 0);
  if (!opsi || !opsi.ikutPenerimaan) throw new Error('PO ' + r.No_PO + ' (' + r.Nama_Item + ') sudah ada penerimaan (' + bulat_(kg, 2) + ' kg). Kalau dihapus, penerimaannya ikut dibatalkan dan stok berkurang — konfirmasi dulu.');
  if (!bolehAdmin_(u) && !bolehModul_(u, MODUL.GUDANG)) throw new Error('Penerimaan PO ini ikut dibatalkan, jadi perlu akses Gudang. Minta manager atau admin.');
  var ids = {};
  terima.forEach(function (x) {
    if (bulanTertutup_(x.Tanggal)) throw new Error('Penerimaan tanggal ' + String(x.Tanggal).slice(0, 10) + ' ada di bulan yang sudah ditutup — PO ' + r.No_PO + ' tidak bisa dihapus.');
    if (!dalamBatasEdit_(x)) throw new Error('Penerimaan tanggal ' + String(x.Tanggal).slice(0, 10) + ' sudah lewat ' + maksEditHari_() + ' hari — PO ' + r.No_PO + ' tidak bisa dihapus.');
    ids[x.ID] = 1;
  });
  baca_(SHEET.PENERIMAAN).forEach(function (x) {
    if (x.ID_Penerimaan_Asal && ids[x.ID_Penerimaan_Asal] && dihitung_(x)) throw new Error('Penerimaan PO ' + r.No_PO + ' sudah ada retur ke supplier (' + x.ID + ') — batalkan returnya dulu.');
  });
  baca_(SHEET.INVOICE).forEach(function (v) {
    if (String(v.No_PO) === String(r.No_PO) && (v.Status === STATUS_INVOICE.MENUNGGU || v.Status === STATUS_INVOICE.VALID)) throw new Error('PO ' + r.No_PO + ' sudah ada invoice supplier ' + v.No_Invoice + ' (' + v.Status + ') — PO tidak bisa dihapus.');
  });
  return terima;
}
function terapkanBatalPo_(u, r, alasan, terima) {
  var now = new Date(), kg = 0;
  terima.forEach(function (x) {
    kg += angka_(x.Qty_Kg);
    ubahBaris_(SHEET.PENERIMAAN, x._baris, { Status: STATUS_TRANSFER.DIBATALKAN, Ditinjau_Oleh: u.nama, Waktu_Tinjau: now,
      Catatan_Tinjau: [x.Catatan_Tinjau, 'PO ' + r.No_PO + ' dihapus: ' + alasan].filter(String).join(' | ') });
    catatLog_('REVIEW', x.ID, STATUS_TRANSFER.DIBATALKAN + ' • ikut PO ' + r.No_PO + ' dihapus');
  });
  var stempel = Utilities.formatDate(now, APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': dibatalkan' + (alasan ? ' — ' + alasan : '') +
                (terima.length ? ' (penerimaan ' + bulat_(kg, 2) + ' kg ikut dibatalkan)' : '');
  ubahBaris_(SHEET.PO, r._baris, { Status: STATUS_PO.DIBATALKAN, Log_Edit: [r.Log_Edit, stempel].filter(String).join('\n') });
  if (terima.length) sinkronPo_(r.ID);
  catatLog_('PO_BATAL', r.ID, (alasan || '') + (terima.length ? ' • penerimaan ' + bulat_(kg, 2) + ' kg ikut dibatalkan' : ''));
  return { kg: kg, penerimaan: terima.length };
}
/** Batalkan satu baris PO. opsi.ikutPenerimaan = true → penerimaannya ikut dibatalkan (v13.5). */
function batalkanPo(id, alasan, ident, opsi) {
  var u = penggunaSaatIni_(ident);
  if (!bolehPo_(u)) throw new Error('Hanya Manager / Admin yang bisa membatalkan PO.');
  alasan = alasanWajib_(alasan);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var r = cariEntri_(SHEET.PO, id);
    var terima = cekBatalPo_(u, r, opsi);
    var h = terapkanBatalPo_(u, r, alasan, terima);
    var dok = tutupDokumenJikaBatalSemua_('PO', r.No_PO, u, alasan);
    return { ok: true, penerimaanDibatalkan: h.penerimaan, kg: bulat_(h.kg, 2), dokumenDibatalkan: dok };
  } finally { lock.releaseLock(); }
}
/** v13.5: hapus satu PO (semua baris aktif). Semua baris dicek dulu, baru dibatalkan — tidak ada yang setengah jalan. */
function hapusPo(noPo, alasan, ident, opsi) {
  var u = penggunaSaatIni_(ident);
  if (!bolehPo_(u)) throw new Error('Hanya Manager / Admin yang bisa menghapus PO.');
  alasan = alasanWajib_(alasan);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var baris = baca_(SHEET.PO).filter(function (r) { return String(r.No_PO) === String(noPo) && r.Status !== STATUS_PO.DIBATALKAN; });
    if (!baris.length) throw new Error('PO ' + noPo + ' tidak ditemukan / sudah dibatalkan.');
    var cek = baris.map(function (r) { return cekBatalPo_(u, r, opsi); });
    var kg = 0, n = 0;
    baris.forEach(function (r, i) { var h = terapkanBatalPo_(u, r, alasan, cek[i]); kg += h.kg; n += h.penerimaan; });
    var dok = tutupDokumenJikaBatalSemua_('PO', noPo, u, alasan);
    catatLog_('PO_HAPUS', String(noPo), alasan + ' • ' + baris.length + ' baris' + (n ? ' • penerimaan ' + bulat_(kg, 2) + ' kg ikut dibatalkan' : ''));
    return { ok: true, baris: baris.length, penerimaanDibatalkan: n, kg: bulat_(kg, 2), dokumenDibatalkan: dok };
  } finally { lock.releaseLock(); }
}

/** v13.5: semua baris PO / SO sudah dibatalkan → dokumennya (PO; SO + invoice) ikut dibatalkan, link-nya mati. */
function tutupDokumenJikaBatalSemua_(jenis, nomor, u, alasan) {
  var sheet = jenis === 'PO' ? SHEET.PO : SHEET.SO, kol = jenis === 'PO' ? 'No_PO' : 'No_SO';
  if (baca_(sheet).some(function (r) { return String(r[kol]) === String(nomor) && r.Status !== 'DIBATALKAN'; })) return 0;
  var jenisDok = jenis === 'PO' ? { PO: 1 } : { SO: 1, INVOICE: 1 }, n = 0;
  var stempel = Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': dibatalkan — ' + jenis + ' ' + nomor + ' dihapus' + (alasan ? ': ' + alasan : '');
  baca_(SHEET.DOKUMEN).forEach(function (d) {
    if (!jenisDok[d.Jenis] || String(d.Ref) !== String(nomor) || d.Status !== 'AKTIF') return;
    ubahBaris_(SHEET.DOKUMEN, d._baris, { Status: 'DIBATALKAN', Log_Edit: [d.Log_Edit, stempel].filter(String).join('\n') }); n++;
  });
  return n;
}

/** Hitung ulang Qty_Diterima & Status satu baris PO dari semua penerimaan (yang dihitung) yang merujuknya. */
function sinkronPo_(idPo) {
  var r = null, rows = baca_(SHEET.PO);
  for (var i = 0; i < rows.length; i++) if (rows[i].ID === idPo) r = rows[i];
  if (!r) return;
  var diterima = 0;
  baca_(SHEET.PENERIMAAN).forEach(function (p) {
    if (p.ID_PO === idPo && p.Jenis === JENIS_PENERIMAAN.MASUK && dihitung_(p)) diterima += angka_(p.Qty_Kg);
  });
  var status = r.Status === STATUS_PO.DIBATALKAN ? STATUS_PO.DIBATALKAN
             : diterima <= 0 ? STATUS_PO.TERBUKA
             : diterima + 0.0001 >= angka_(r.Qty_Kg) ? STATUS_PO.SELESAI : STATUS_PO.SEBAGIAN;
  ubahBaris_(SHEET.PO, r._baris, { Qty_Diterima_Kg: bulat_(diterima, 3), Status: status });
  sinkronJatuhTempoPo_(r.No_PO);
}
/** v12.1: jatuh tempo PO — DOKUMEN = tanggal PO; KIRIM = penerimaan pertama (selama belum ada: perkiraan datang / tanggal PO). */
function sinkronJatuhTempoPo_(noPo) {
  if (!noPo) return;
  var rows = baca_(SHEET.PO).filter(function (r) { return String(r.No_PO) === String(noPo); });
  if (!rows.length) return;
  var ids = {}; rows.forEach(function (r) { ids[r.ID] = 1; });
  var pertama = '';
  baca_(SHEET.PENERIMAAN).forEach(function (p) {
    if (!p.ID_PO || !ids[p.ID_PO] || p.Jenis !== JENIS_PENERIMAAN.MASUK || !dihitung_(p)) return;
    var d = String(p.Tanggal || '').slice(0, 10); if (d && (!pertama || d < pertama)) pertama = d;
  });
  rows.forEach(function (r) {
    var dasar = topDariValid_(r.TOP_Dari) === 'DOKUMEN' ? r.Tanggal : (pertama || r.Perkiraan_Datang || r.Tanggal);
    var jt = jatuhTempo_(String(dasar || '').slice(0, 10), angka_(r.TOP_Hari));
    if (jt && jt !== String(r.Jatuh_Tempo || '')) ubahBaris_(SHEET.PO, r._baris, { Jatuh_Tempo: jt });
  });
}

function ringkasPo_(r, lihatHarga) {
  var o = {
    id: r.ID, noPo: r.No_PO, tanggal: r.Tanggal, supplier: r.Supplier,
    kode: r.Kode_Item, item: r.Nama_Item, qty: angka_(r.Qty_Kg), diterima: angka_(r.Qty_Diterima_Kg),
    sisa: bulat_(Math.max(0, angka_(r.Qty_Kg) - angka_(r.Qty_Diterima_Kg)), 3),
    spesifikasi: r.Spesifikasi || '', perkiraanDatang: r.Perkiraan_Datang || '', status: r.Status,
    pembuat: r.Nama_Pembuat, catatan: r.Catatan || '', logEdit: r.Log_Edit || '',
    topHari: angka_(r.TOP_Hari), jatuhTempo: r.Jatuh_Tempo || '',
    ukuran: String(r.Ukuran || ''), topDari: topDariValid_(r.TOP_Dari)
  };
  if (lihatHarga) { o.harga = angka_(r.Harga_Per_Kg); o.nilai = bulat_(o.qty * o.harga, 0); }
  return o;
}

/** v10: termin pembayaran (hari) — 0 = tunai. */
function topValid_(v) { var n = parseInt(v, 10); if (isNaN(n) || n < 0) return 0; if (n > 365) throw new Error('TOP maksimal 365 hari.'); return n; }
/** Jatuh tempo = tanggal acuan + TOP hari (YYYY-MM-DD). */
function jatuhTempo_(tanggal, top) {
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(tanggal || '')); if (!m) return '';
  var d = new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10) + (parseInt(top, 10) || 0));
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}

/** Daftar PO. status: '' (semua aktif = TERBUKA+SEBAGIAN) | TERBUKA | SEBAGIAN | SELESAI | DIBATALKAN | SEMUA */
function daftarPo(ident, status, hari) {
  var u = penggunaSaatIni_(ident);
  var lihatHarga = bolehLihatHpp_(u);
  var batas = new Date(); batas.setDate(batas.getDate() - (hari || 90));
  var byr = petaInfoBayar_(u, JENIS_KAS.PO);   // v13.6: status bayar per nomor PO (null kalau tidak boleh lihat)
  return baca_(SHEET.PO).filter(function (r) {
    var buka = r.Status === STATUS_PO.TERBUKA || r.Status === STATUS_PO.SEBAGIAN;
    if (status === 'LENGKAP') return buka || new Date(r.Waktu) >= batas;   // v13.6
    if (status === 'SEMUA') return new Date(r.Waktu) >= batas;
    if (!status) return buka;
    return r.Status === status && new Date(r.Waktu) >= batas;
  }).map(function (r) { var o = ringkasPo_(r, lihatHarga); if (byr && byr[o.noPo]) o.bayar = byr[o.noPo]; return o; }).reverse();
}

/** Baris PO yang masih bisa diterima (untuk form penerimaan staf) — tanpa harga. */
function poTerbuka(ident) {
  penggunaSaatIni_(ident);
  return baca_(SHEET.PO).filter(function (r) {
    return r.Status === STATUS_PO.TERBUKA || r.Status === STATUS_PO.SEBAGIAN;
  }).map(function (r) { return ringkasPo_(r, false); });
}

/* =================================================================
   RETUR: hanya dari penerimaan yang sudah tercatat
   ================================================================= */

/** Penerimaan MASUK yang masih bisa diretur: sisa = diterima − retur yang sudah merujuknya. */
function returTersedia(ident, supplier) {
  penggunaSaatIni_(ident);
  return hitungReturSisa_(supplier);
}
function hitungReturSisa_(supplier) {
  var rows = baca_(SHEET.PENERIMAAN);
  var sudah = {};
  rows.forEach(function (r) {
    if (r.Jenis === JENIS_PENERIMAAN.RETUR && r.ID_Penerimaan_Asal && dihitung_(r)) {
      sudah[r.ID_Penerimaan_Asal] = (sudah[r.ID_Penerimaan_Asal] || 0) + angka_(r.Qty_Kg);
    }
  });
  return rows.filter(function (r) {
    return r.Jenis === JENIS_PENERIMAAN.MASUK && dihitung_(r) && (!supplier || r.Supplier === supplier);
  }).map(function (r) {
    var sisa = bulat_(angka_(r.Qty_Kg) - (sudah[r.ID] || 0), 3);
    return { id: r.ID, tanggal: r.Tanggal, supplier: r.Supplier, kode: r.Kode_Item, item: r.Nama_Item,
             diterima: angka_(r.Qty_Kg), sudahRetur: bulat_(sudah[r.ID] || 0, 3), sisa: sisa,
             noSuratJalan: r.No_Surat_Jalan || '', idPo: r.ID_PO || '', status: r.Status };
  }).filter(function (x) { return x.sisa > 0; }).reverse().slice(0, 100);
}

/* =================================================================
   INVOICE — manager unggah & validasi
   ================================================================= */

/** Σ(qty diterima × harga PO) untuk satu No_PO + rincian per baris. */
function ringkasanPo(noPo, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehLihatHpp_(u)) throw new Error('Hanya Manager / Admin.');
  var baris = baca_(SHEET.PO).filter(function (r) { return r.No_PO === noPo; });
  if (!baris.length) throw new Error('PO tidak ditemukan: ' + noPo);
  var total = 0, totalDiterima = 0, nilaiDiterima = 0;
  var rincian = baris.map(function (r) {
    var o = ringkasPo_(r, true);
    o.nilaiDiterima = bulat_(o.diterima * o.harga, 0);
    total += o.nilai; totalDiterima += o.diterima; nilaiDiterima += o.nilaiDiterima;
    return o;
  });
  var invoices = baca_(SHEET.INVOICE).filter(function (r) { return r.No_PO === noPo; }).map(ringkasInvoice_);
  return { noPo: noPo, supplier: baris[0].Supplier, tanggal: baris[0].Tanggal, status: statusPoGabungan_(baris),
           nilaiPo: bulat_(total, 0), kgDiterima: bulat_(totalDiterima, 2), nilaiDiterima: bulat_(nilaiDiterima, 0),
           baris: rincian, invoices: invoices };
}

function statusPoGabungan_(baris) {
  var aktif = baris.filter(function (r) { return r.Status !== STATUS_PO.DIBATALKAN; });
  if (!aktif.length) return STATUS_PO.DIBATALKAN;
  if (aktif.every(function (r) { return r.Status === STATUS_PO.SELESAI; })) return STATUS_PO.SELESAI;
  if (aktif.some(function (r) { return angka_(r.Qty_Diterima_Kg) > 0; })) return STATUS_PO.SEBAGIAN;
  return STATUS_PO.TERBUKA;
}

function ringkasInvoice_(r) {
  return { id: r.ID, tanggal: r.Tanggal, noPo: r.No_PO, supplier: r.Supplier, noInvoice: r.No_Invoice,
           tanggalInvoice: r.Tanggal_Invoice || '', totalInvoice: angka_(r.Total_Invoice), totalSistem: angka_(r.Total_Sistem),
           selisih: angka_(r.Selisih), file: r.File_URL || '', fileId: r.File_ID || '', status: r.Status,
           pengunggah: r.Nama_Pengunggah, validator: r.Divalidasi_Oleh || '', catatan: r.Catatan || '' };
}

/** p = { noPo, noInvoice, tanggalInvoice, totalInvoice, file (dataUrl), catatan } */
function simpanInvoice(p, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehPo_(u)) throw new Error('Hanya Manager / Admin yang bisa mengunggah invoice.');
  if (!p || !p.noPo) throw new Error('No. PO kosong.');
  if (!String(p.noInvoice || '').trim()) throw new Error('No. invoice wajib diisi.');
  var totalInv = angka_(p.totalInvoice);
  if (totalInv <= 0) throw new Error('Total invoice harus > 0.');
  var rk = ringkasanPo(p.noPo, ident);
  var file = p.file ? unggahFoto_(p.file, 'INV') : { url: '', id: '' };
  var id = buatId_('INV');
  tambah_(SHEET.INVOICE, {
    ID: id, Waktu: new Date(), Tanggal: tglStr_(new Date()), No_PO: p.noPo, Supplier: rk.supplier,
    No_Invoice: p.noInvoice, Tanggal_Invoice: p.tanggalInvoice || '', Total_Invoice: totalInv,
    Total_Sistem: rk.nilaiDiterima, Selisih: bulat_(totalInv - rk.nilaiDiterima, 0),
    File_URL: file.url, File_ID: file.id, Status: STATUS_INVOICE.MENUNGGU,
    Diunggah_Oleh: penandaPencatat_(u), Nama_Pengunggah: u.nama, Divalidasi_Oleh: '', Waktu_Validasi: '', Catatan: p.catatan || ''
  });
  catatLog_('INVOICE_UNGGAH', id, p.noPo + ' • ' + p.noInvoice + ' • ' + mataUang_() + ' ' + bulat_(totalInv, 0) + ' (sistem ' + bulat_(rk.nilaiDiterima, 0) + ')');
  return { ok: true, id: id, totalSistem: rk.nilaiDiterima, selisih: bulat_(totalInv - rk.nilaiDiterima, 0) };
}

/**
 * Validasi invoice. aksi: 'valid' | 'tolak'.
 * hargaBaru = { <kode item>: harga } opsional — kalau harga di invoice beda, harga PO & batch penerimaan diperbarui (dasar FIFO).
 */
function validasiInvoice(id, aksi, hargaBaru, catatan, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehPo_(u)) throw new Error('Hanya Manager / Admin yang bisa memvalidasi invoice.');
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var inv = cariEntri_(SHEET.INVOICE, id);
    if (inv.Status !== STATUS_INVOICE.MENUNGGU) throw new Error('Invoice sudah ' + inv.Status + '.');
    var diubah = [];
    if (aksi === 'valid' && hargaBaru && typeof hargaBaru === 'object') {
      var poRows = baca_(SHEET.PO).filter(function (r) { return r.No_PO === inv.No_PO; });
      var rcv = baca_(SHEET.PENERIMAAN);
      Object.keys(hargaBaru).forEach(function (kode) {
        var h = angka_(hargaBaru[kode]); if (h <= 0) return;
        poRows.forEach(function (r) {
          if (r.Kode_Item !== kode || angka_(r.Harga_Per_Kg) === h) return;
          var stempel = Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': harga ' + angka_(r.Harga_Per_Kg) + ' → ' + h + ' (invoice ' + inv.No_Invoice + ')';
          ubahBaris_(SHEET.PO, r._baris, { Harga_Per_Kg: h, Log_Edit: [r.Log_Edit, stempel].filter(String).join('\n') });
          rcv.forEach(function (p) { if (p.ID_PO === r.ID) ubahBaris_(SHEET.PENERIMAAN, p._baris, { Harga_Per_Kg: h }); });
          diubah.push(r.Nama_Item + ': ' + angka_(r.Harga_Per_Kg) + ' → ' + h);
        });
      });
    }
    var rk = ringkasanPo(inv.No_PO, ident);
    ubahBaris_(SHEET.INVOICE, inv._baris, {
      Status: aksi === 'valid' ? STATUS_INVOICE.VALID : STATUS_INVOICE.DITOLAK,
      Total_Sistem: rk.nilaiDiterima, Selisih: bulat_(angka_(inv.Total_Invoice) - rk.nilaiDiterima, 0),
      Divalidasi_Oleh: u.nama, Waktu_Validasi: new Date(),
      Catatan: [inv.Catatan, catatan, diubah.length ? 'harga diperbarui: ' + diubah.join('; ') : ''].filter(String).join(' | ')
    });
    catatLog_(aksi === 'valid' ? 'INVOICE_VALID' : 'INVOICE_TOLAK', id, inv.No_PO + (diubah.length ? ' • ' + diubah.join('; ') : ''));
    return { ok: true, status: aksi === 'valid' ? STATUS_INVOICE.VALID : STATUS_INVOICE.DITOLAK, hargaDiubah: diubah,
             selisih: bulat_(angka_(inv.Total_Invoice) - rk.nilaiDiterima, 0) };
  } finally { lock.releaseLock(); }
}

function daftarInvoice(ident, status) {
  var u = penggunaSaatIni_(ident);
  if (!bolehLihatHpp_(u)) throw new Error('Hanya Manager / Admin.');
  return baca_(SHEET.INVOICE).filter(function (r) { return !status || r.Status === status; })
    .map(ringkasInvoice_).reverse().slice(0, 100);
}

/* =================================================================
   HARGA RATA-RATA BERGERAK (v10) — satu angka per item, bukan lapisan
   ================================================================= */

/**
 * Putar ulang semua kejadian secara kronologis dengan harga rata-rata tertimbang bergerak.
 *  - Pembelian menambah qty & nilai pada harga PO / penerimaan (tanpa harga → rata-rata saat itu / harga master).
 *  - Pemakaian (jual, retur, rusak, opname minus, ambil produksi, scrap ke chassen) keluar pada rata-rata saat itu.
 *  - BLOWING: nilai biji plastik yang diambil + biaya proses per kg → dibebankan ke roll yang dihasilkan (BS dinilai 0).
 *  - CUTTING: nilai roll yang terpakai (rata-rata) → dibebankan ke polybag yang dihasilkan (BS dinilai 0).
 *  - Daur ulang: BS keluar 0, biji plastik daur ulang masuk pada biaya jasa / kg.
 * sampaiTanggal (opsional, 'YYYY-MM-DD'): posisi per akhir tanggal itu.
 * Hasil: { pos: {kode:{qty,nilai,rata}}, biaya: {idKejadian: nilai keluar}, nilaiDaur: {idDaur: nilai scrap},
 *          proses: {idShift: biaya proses} }
 */
function hitungRata_(sampaiTanggal) {
  var peta = petaItem_();
  var batasK = sampaiTanggal ? String(sampaiTanggal) + 'T23:59:59.999' : null;
  var pos = {};
  /* v13.4: stok minus tidak lagi di-nol-kan. Dulu barang yang keluar melebihi posisi membuat posisi jadi 0, sehingga barang
     masuk berikutnya dihitung penuh → nilai stok memuat barang yang tidak ada (laba jadi terlalu tinggi). Sekarang kekurangan
     dicatat per item (`kurang` kg + `nilaiKurang` taksiran) dan DILUNASI dulu oleh barang masuk berikutnya. Jadi selalu:
       stok kg = qty − kurang  (= hitungStokSemua_)      nilai stok = nilai − nilaiKurang
     Selisih harga antara taksiran dan harga barang yang melunasi masuk COGS periode itu (rumus periodik). */
  function sel(k) { if (!pos[k]) pos[k] = { qty: 0, nilai: 0, kurang: 0, nilaiKurang: 0, akhir: 0 }; return pos[k]; }
  /* harga keluar: rata-rata posisi; posisi kosong / minus → rata-rata terakhir yang diketahui, baru harga master */
  function rata(k) { var p = sel(k); if (p.qty > 0.0000001 && p.nilai !== 0) return p.nilai / p.qty; if (p.qty > 0.0000001) return 0; return p.akhir || (peta[k] ? peta[k].harga : 0) || 0; }
  function masuk(k, q, h) {
    if (q <= 0) return; var p = sel(k);
    if (p.kurang > 0.0000001) {                      // stok sedang minus: lunasi kekurangan dulu
      var s = Math.min(q, p.kurang), hk = p.nilaiKurang / p.kurang;
      p.kurang -= s; p.nilaiKurang -= s * hk;
      if (p.kurang <= 0.0000001) { p.kurang = 0; p.nilaiKurang = 0; }
      q -= s; if (q <= 0.0000001) return;
    }
    p.qty += q; p.nilai += q * h;
    if (p.nilai > 0) p.akhir = p.nilai / p.qty;
  }
  function keluar(k, q) {
    if (q <= 0) return 0; var p = sel(k), h = rata(k);
    var ada = Math.min(q, Math.max(p.qty, 0)), kurang = q - ada, n = ada * h;
    if (ada > 0) { p.qty -= ada; p.nilai -= n; if (p.qty <= 0.0000001) { p.qty = 0; p.nilai = 0; } }
    if (h > 0) p.akhir = h;
    if (kurang > 0.0000001) { p.kurang += kurang; p.nilaiKurang += kurang * h; n += kurang * h; }
    return n;
  }

  Object.keys(peta).forEach(function (k) { masuk(k, peta[k].awal || 0, peta[k].harga || 0); });

  var ev = [];
  var poHarga = {}; baca_(SHEET.PO).forEach(function (r) { poHarga[r.ID] = angka_(r.Harga_Per_Kg); });
  baca_(SHEET.PENERIMAAN).forEach(function (r) {
    if (!dihitung_(r)) return;
    var harga = angka_(r.Harga_Per_Kg) || (r.ID_PO && poHarga[r.ID_PO]) || 0;
    ev.push({ k: kunciWaktu_(r.Tanggal, r.Waktu), t: r.Jenis === JENIS_PENERIMAAN.RETUR ? 'RETUR' : 'MASUK', r: r, harga: harga });
  });
  baca_(SHEET.PENGIRIMAN).forEach(function (r) {
    if (!dihitung_(r)) return;
    ev.push({ k: kunciWaktu_(r.Tanggal, r.Waktu), t: r.Jenis === JENIS_PENGIRIMAN.RETUR_MASUK ? 'RETUR_CUST' : 'JUAL', r: r });
  });
  var detShift = {};
  baca_(SHEET.SHIFT_DETAIL).forEach(function (d) { (detShift[d.ID_Shift] = detShift[d.ID_Shift] || []).push(d); });
  baca_(SHEET.SHIFT).forEach(function (r) {
    if (r.Status === STATUS_SHIFT.DIBATALKAN) return;
    ev.push({ k: kunciWaktu_(r.Tanggal, r.Waktu), t: 'SHIFT', r: r });
  });
  var detDaur = {};
  baca_(SHEET.DAUR_DETAIL).forEach(function (d) { (detDaur[d.ID_Daur] = detDaur[d.ID_Daur] || []).push(d); });
  baca_(SHEET.DAUR).forEach(function (r) {
    if (r.Status === STATUS_DAUR.DIBATALKAN) return;
    ev.push({ k: kunciWaktu_(r.Tanggal, r.Waktu_Kirim), t: 'DAUR_KIRIM', r: r });
    if (r.Status === STATUS_DAUR.SELESAI && r.Waktu_Terima) {
      var tglT = r.Tanggal_Terima || r.Tanggal;
      try { var tt = tglStr_(new Date(r.Waktu_Terima)); if (!r.Tanggal_Terima && tt > String(r.Tanggal || '')) tglT = tt; } catch (e2) {}
      if (String(tglT) < String(r.Tanggal || '')) tglT = r.Tanggal;
      ev.push({ k: kunciWaktu_(tglT, r.Waktu_Terima), t: 'DAUR_TERIMA', r: r });
    }
  });
  baca_(SHEET.OPNAME).forEach(function (r) { ev.push({ k: kunciWaktu_(r.Tanggal, r.Waktu), t: 'OPNAME', r: r }); });
  baca_(SHEET.KERUSAKAN).forEach(function (r) {
    if (r.Status === STATUS_TRANSFER.DISETUJUI) ev.push({ k: kunciWaktu_(r.Tanggal, r.Waktu), t: 'RUSAK', r: r });
  });
  if (batasK) ev = ev.filter(function (e) { return e.k <= batasK; });
  ev.sort(function (a, b) {
    if (a.k !== b.k) return a.k < b.k ? -1 : 1;
    if (a.r === b.r && a.t !== b.t) return a.t === 'DAUR_KIRIM' ? -1 : 1;
    return (PRIORITAS_EV_[a.t] || 0) - (PRIORITAS_EV_[b.t] || 0);
  });

  var biaya = {}, nilaiDaur = {}, proses = {}, biayaProses = biayaProsesPerKg_();
  ev.forEach(function (e) {
    var r = e.r;
    switch (e.t) {
      case 'MASUK':      masuk(r.Kode_Item, angka_(r.Qty_Kg), e.harga || rata(r.Kode_Item)); break;
      case 'RETUR':      biaya[r.ID] = keluar(r.Kode_Item, angka_(r.Qty_Kg)); break;
      case 'JUAL':       biaya[r.ID] = keluar(r.Kode_Item, angka_(r.Qty_Kg)); break;
      case 'RETUR_CUST': masuk(r.Kode_Item, angka_(r.Qty_Kg), rata(r.Kode_Item)); break;
      case 'RUSAK':      biaya[r.ID] = keluar(r.Kode_Item, angka_(r.Qty_Kg)); break;
      case 'OPNAME':
        var d = angka_(r.Selisih);
        if (d > 0) masuk(r.Kode_Item, d, rata(r.Kode_Item));
        else if (d < 0) biaya[r.ID] = keluar(r.Kode_Item, -d);
        break;
      case 'SHIFT':
        /* v10.1: satu laporan = dua mesin. Blowing: biji keluar (rata-rata) + biaya proses → roll. Cutting: roll keluar (rata-rata) → polybag. BS dinilai 0. */
        var det = detShift[r.ID] || [], totalNilai = 0, totalProses = 0;
        [MESIN.BLOWING, MESIN.CUTTING].forEach(function (mesin) {
          var dm = det.filter(function (x) { return (x.Mesin || (x.Jenis === JENIS_SHIFT.PAKAI_ROLL ? MESIN.CUTTING : MESIN.BLOWING)) === mesin; });
          var nilaiMasuk = 0, kgHasil = 0, kgAmbil = 0;
          dm.forEach(function (x) {
            var q = angka_(x.Qty_Kg);
            if (x.Jenis === JENIS_SHIFT.AMBIL || x.Jenis === JENIS_SHIFT.PAKAI_ROLL) { nilaiMasuk += keluar(x.Kode_Item, q); if (x.Jenis === JENIS_SHIFT.AMBIL) kgAmbil += q; }
            else if (x.Jenis === JENIS_SHIFT.HASIL) kgHasil += q;
          });
          var pr = mesin === MESIN.BLOWING ? kgAmbil * biayaProses : 0;
          var hargaHasil = kgHasil > 0 ? (nilaiMasuk + pr) / kgHasil : 0;
          dm.forEach(function (x) {
            var q = angka_(x.Qty_Kg);
            if (x.Jenis === JENIS_SHIFT.HASIL) masuk(x.Kode_Item, q, hargaHasil);
            else if (x.Jenis === JENIS_SHIFT.BS) masuk(x.Kode_Item, q, 0);   // BS dinilai 0 — nilainya muncul lagi lewat jasa chassen
          });
          totalNilai += nilaiMasuk; totalProses += pr;
        });
        proses[r.ID] = totalProses; biaya[r.ID] = totalNilai;
        break;
      case 'DAUR_KIRIM':
        var ns = 0;
        (detDaur[r.ID] || []).forEach(function (x) { if (x.Jenis === JENIS_DAUR_DETAIL.SCRAP) ns += keluar(x.Kode_Item, angka_(x.Qty_Kg)); });
        nilaiDaur[r.ID] = ns; biaya[r.ID] = ns;
        break;
      case 'DAUR_TERIMA':
        var hasilKg = 0; (detDaur[r.ID] || []).forEach(function (x) { if (x.Jenis === JENIS_DAUR_DETAIL.HASIL) hasilKg += angka_(x.Qty_Kg); });
        var hargaDu = hasilKg > 0 ? ((nilaiDaur[r.ID] || 0) + angka_(r.Biaya_Jasa)) / hasilKg : 0;
        (detDaur[r.ID] || []).forEach(function (x) { if (x.Jenis === JENIS_DAUR_DETAIL.HASIL) masuk(x.Kode_Item, angka_(x.Qty_Kg), hargaDu); });
        break;
    }
  });
  Object.keys(pos).forEach(function (k) {
    var p = pos[k];
    p.rata = p.qty > 0.0000001 ? p.nilai / p.qty : (p.akhir || (peta[k] ? peta[k].harga : 0) || 0);
    p.stok = p.qty - p.kurang;                       // kg bersih (bisa minus) — sama dengan hitungStokSemua_
    p.nilaiBersih = p.nilai - p.nilaiKurang;         // nilai stok bersih (minus kalau stoknya minus)
  });
  return { pos: pos, biaya: biaya, nilaiDaur: nilaiDaur, proses: proses };
}

/** Harga rata-rata satu item SEKARANG dari hasil hitungRata_ (fallback harga master). */
function hargaRataItem_(rata, kode, peta) {
  var p = rata.pos[kode];
  if (p && p.qty > 0.0000001) return p.nilai / p.qty;
  if (p && p.akhir > 0) return p.akhir;              // v13.4: stok kosong / minus → rata-rata terakhir
  return peta && peta[kode] ? peta[kode].harga : 0;
}

/** Laporan nilai stok per item (manager) — harga rata-rata bergerak. */
function laporanNilaiStok(ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehLihatHpp_(u)) throw new Error('Hanya Manager / Admin.');
  var peta = petaItem_(), pos = hitungRata_().pos;
  var daftar = [], tot = { qty: 0, nilai: 0 };
  Object.keys(pos).forEach(function (k) {
    var p = pos[k];
    if (Math.abs(p.stok) <= 0.0001) return;          // v13.4: stok minus ikut tampil (kg & nilai minus) supaya total = nilai stok laporan bulanan
    daftar.push({ kode: k, nama: peta[k] ? peta[k].nama : k, kategori: peta[k] ? peta[k].kategori : '',
                  qty: bulat_(p.stok, 2), total: bulat_(p.stok, 2), nilai: bulat_(p.nilaiBersih, 0), rata: bulat_(p.rata, 0) });
    tot.qty += p.stok; tot.nilai += p.nilaiBersih;
  });
  daftar.sort(function (a, b) { return b.nilai - a.nilai; });
  tot.qty = bulat_(tot.qty, 2); tot.nilai = bulat_(tot.nilai, 0);
  return { metode: metodeHpp_(), daftar: daftar, total: tot };
}

/** Hitung ulang HPP tersimpan (HPP pengiriman, nilai kerugian rusak, HPP daur ulang) dari mesin rata-rata. Manager. */
function hitungUlangHpp(ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u)) throw new Error('Hanya Manager / Admin.');
  wajibModul_(u, MODUL.MANAJEMEN);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try { return hitungUlangHpp_(); } finally { lock.releaseLock(); }
}
/** Inti hitung ulang HPP (tanpa cek hak akses) — dipakai hitungUlangHpp dan gabungItem. */
function hitungUlangHpp_() {
  {
    var f = hitungRata_(), diubah = 0, daurDiubah = 0;
    baca_(SHEET.PENGIRIMAN).forEach(function (r) {
      if (r.Jenis !== JENIS_PENGIRIMAN.KELUAR || f.biaya[r.ID] === undefined) return;
      var q = angka_(r.Qty_Kg), h = q > 0 ? bulat_(f.biaya[r.ID] / q, 2) : 0;
      if (Math.abs(h - angka_(r.HPP_Per_Kg)) < 0.5) return;
      ubahBaris_(SHEET.PENGIRIMAN, r._baris, { HPP_Per_Kg: h }); diubah++;
    });
    baca_(SHEET.KERUSAKAN).forEach(function (r) {
      if (r.Status !== STATUS_TRANSFER.DISETUJUI || f.biaya[r.ID] === undefined) return;
      var n = bulat_(f.biaya[r.ID], 0);
      if (Math.abs(n - angka_(r.Nilai_Kerugian)) < 1) return;
      ubahBaris_(SHEET.KERUSAKAN, r._baris, { Nilai_Kerugian: n }); diubah++;
    });
    baca_(SHEET.DAUR).forEach(function (r) {
      if (r.Status !== STATUS_DAUR.SELESAI || f.nilaiDaur[r.ID] === undefined) return;
      var ns = bulat_(f.nilaiDaur[r.ID], 0), hasil = angka_(r.Total_Hasil_Kg);
      var hppT = ns + angka_(r.Biaya_Jasa), hpk = hasil > 0 ? bulat_(hppT / hasil, 0) : 0;
      if (Math.abs(ns - angka_(r.Nilai_Scrap)) < 1 && Math.abs(hpk - angka_(r.HPP_Per_Kg)) < 1) return;
      ubahBaris_(SHEET.DAUR, r._baris, { Nilai_Scrap: ns, HPP_Total: bulat_(hppT, 0), HPP_Per_Kg: hpk });
      baca_(SHEET.DAUR_DETAIL).forEach(function (d) { if (d.ID_Daur === r.ID && d.Jenis === JENIS_DAUR_DETAIL.HASIL) ubahBaris_(SHEET.DAUR_DETAIL, d._baris, { Harga_Per_Kg: hpk, Nilai: bulat_(hpk * angka_(d.Qty_Kg), 0) }); });
      daurDiubah++;
    });
    catatLog_('HPP_HITUNG_ULANG', '', diubah + ' entri, ' + daurDiubah + ' daur ulang diperbarui');
    return { ok: true, diubah: diubah, daurDiubah: daurDiubah };
  }
}

/* =================================================================
   BARANG RUSAK — staf mencatat, manager menyetujui
   ================================================================= */

/** p = { kode, qty, penyebab, tanggal, foto, catatan, ident } — HANYA STAF. (v9: lokasi selalu GBJ) */
function simpanKerusakan(p) {
  var u = penggunaSaatIni_(p && p.ident);
  wajibModul_(u, MODUL.GUDANG);          // v11: siapa pun dengan akses gudang; langsung final (tanpa persetujuan)
  if (!p || !p.kode) throw new Error('Item belum dipilih.');
  var lok = LOKASI.GBJ;
  var q = angka_(p.qty); if (q <= 0) throw new Error('Qty harus > 0.');
  if (!String(p.penyebab || '').trim()) throw new Error('Penyebab kerusakan wajib diisi.');
  var it = petaItem_()[p.kode]; if (!it) throw new Error('Item tidak dikenal: ' + p.kode);
  var foto = p.foto ? unggahFoto_(p.foto, 'RUSAK') : { url: '', id: '' };
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var id = buatId_('DMG');
    tambah_(SHEET.KERUSAKAN, {
      ID: id, Waktu: new Date(), Tanggal: tglValid_(p.tanggal), Lokasi: lok,
      Kode_Item: it.kode, Nama_Item: it.nama, Qty_Kg: q, Penyebab: p.penyebab,
      Foto_URL: foto.url, Foto_ID: foto.id, Dicatat_Oleh: penandaPencatat_(u), Nama_Pencatat: u.nama,
      Status: STATUS_TRANSFER.DISETUJUI, Ditinjau_Oleh: 'otomatis', Waktu_Tinjau: new Date(), Catatan_Tinjau: '',
      Nilai_Kerugian: '', Catatan: p.catatan || '', Log_Edit: ''
    });
    lupakanMemo_();
    var nilai = bulat_(hitungRata_().biaya[id] || 0, 0);
    ubahBaris_(SHEET.KERUSAKAN, cariEntri_(SHEET.KERUSAKAN, id)._baris, { Nilai_Kerugian: nilai });
    catatLog_('RUSAK_LAPOR', id, it.nama + ' ' + q + ' kg @' + lok + ' — ' + p.penyebab + (nilai ? ' • rugi ' + nilai : ''));
    return { ok: true, id: id, item: it.nama, qty: q };
  } finally { lock.releaseLock(); }
}

function ringkasKerusakan_(r, lihatNilai, u) {
  var o = { id: r.ID, waktu: jam_(r.Waktu), tanggal: r.Tanggal, lokasi: r.Lokasi, kode: r.Kode_Item, item: r.Nama_Item,
            qty: angka_(r.Qty_Kg), penyebab: r.Penyebab, foto: r.Foto_URL, fotoId: r.Foto_ID, bolehFoto: !r.Foto_URL && (u ? bolehFoto_(u, SHEET.KERUSAKAN, r) : false), bolehGanti: !!r.Foto_URL && (u ? bolehFoto_(u, SHEET.KERUSAKAN, r) : false), pencatat: r.Nama_Pencatat,
            status: r.Status, ditinjau: r.Ditinjau_Oleh || '', catatanTinjau: r.Catatan_Tinjau || '', catatan: r.Catatan || '' };
  if (lihatNilai) o.nilaiKerugian = angka_(r.Nilai_Kerugian);
  return o;
}

/** status: MENUNGGU (default) | DISETUJUI | DIBATALKAN | SEMUA. Staf hanya melihat laporannya sendiri. */
function daftarKerusakan(ident, status, hari) {
  var u = penggunaSaatIni_(ident);
  var spv = bolehReview_(u);
  var batas = new Date(); batas.setDate(batas.getDate() - (hari || 30));
  status = status || STATUS_TRANSFER.DISETUJUI;
  return baca_(SHEET.KERUSAKAN).filter(function (r) {
    if (!spv && r.Dicatat_Oleh !== penandaPencatat_(u)) return false;
    if (status !== 'SEMUA' && r.Status !== status) return false;
    return new Date(r.Waktu) >= batas;
  }).map(function (r) { return ringkasKerusakan_(r, spv, u); }).reverse().slice(0, 100);
}

/** aksi: 'setuju' (stok berkurang, nilai kerugian dihitung pada harga rata-rata) | 'batal' */
function tinjauKerusakan(id, aksi, catatan, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u)) throw new Error('Hanya Manager / Admin yang bisa membatalkan laporan rusak.');
  wajibModul_(u, MODUL.GUDANG);
  if (aksi !== 'batal') throw new Error('Tidak ada proses persetujuan lagi — laporan rusak langsung final. Yang bisa dilakukan: batalkan.');
  catatan = alasanWajib_(catatan);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();   // di dalam lock: baca ulang dari sheet, jangan pakai memo sebelum lock
  try {
    var r = cariEntri_(SHEET.KERUSAKAN, id);
    if (r.Status === STATUS_TRANSFER.DIBATALKAN) throw new Error('Laporan sudah dibatalkan.');
    if (bulanTertutup_(r.Tanggal)) throw new Error(pesanKunci_('BULAN_TUTUP'));
    var status = STATUS_TRANSFER.DIBATALKAN;
    ubahBaris_(SHEET.KERUSAKAN, r._baris, { Status: status, Ditinjau_Oleh: u.nama, Waktu_Tinjau: new Date(),
      Catatan_Tinjau: [r.Catatan_Tinjau, catatan].filter(String).join(' | ') });
    var nilai = 0;
    if (status === STATUS_TRANSFER.DISETUJUI) {
      nilai = bulat_(hitungRata_().biaya[id] || 0, 0);
      ubahBaris_(SHEET.KERUSAKAN, r._baris, { Nilai_Kerugian: nilai });
    }
    catatLog_(aksi === 'setuju' ? 'RUSAK_SETUJU' : 'RUSAK_BATAL', id, r.Nama_Item + ' ' + angka_(r.Qty_Kg) + ' kg' + (nilai ? ' • rugi ' + nilai : ''));
    return { ok: true, status: status, nilaiKerugian: nilai };
  } finally { lock.releaseLock(); }
}

/* ================= PREDIKSI KAPAN PERLU BELI (manager) ================= */
function leadTimeHari_() { var n = parseInt(getSetting_('LEAD_TIME_HARI'), 10); return isNaN(n) || n < 0 ? 7 : n; }
/**
 * Per bahan baku: pemakaian rata-rata per hari (dari biji plastik yang diambil di laporan shift, N hari terakhir),
 * stok sekarang, sisa hari sampai habis, PO yang masih terbuka, dan saran beli.
 * status: PERLU_BELI (habis sebelum lead time & belum ada PO cukup) | PO_JALAN | AMAN | TIDAK_DIPAKAI
 */
function prediksiBeli(ident, hari) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u)) throw new Error('Hanya Supervisor / Admin.');
  hari = hari || 30;
  var lead = leadTimeHari_(), buffer = 14;
  var batas = new Date(); batas.setDate(batas.getDate() - hari);
  var peta = petaItem_(), stok = hitungStokSemua_();
  var pakai = {}, shiftBaru = {}, batasStr = tglStr_(batas);
  baca_(SHEET.SHIFT).forEach(function (r) { if (r.Status !== STATUS_SHIFT.DIBATALKAN && String(r.Tanggal) >= batasStr) shiftBaru[r.ID] = true; });
  baca_(SHEET.SHIFT_DETAIL).forEach(function (d) {
    if (d.Jenis !== JENIS_SHIFT.AMBIL || !shiftBaru[d.ID_Shift]) return;
    pakai[d.Kode_Item] = (pakai[d.Kode_Item] || 0) + angka_(d.Qty_Kg);
  });
  var poSisa = {}, poEta = {};
  baca_(SHEET.PO).forEach(function (r) {
    if (r.Status !== STATUS_PO.TERBUKA && r.Status !== STATUS_PO.SEBAGIAN) return;
    var sisa = Math.max(0, angka_(r.Qty_Kg) - angka_(r.Qty_Diterima_Kg));
    poSisa[r.Kode_Item] = (poSisa[r.Kode_Item] || 0) + sisa;
    if (r.Perkiraan_Datang && (!poEta[r.Kode_Item] || String(r.Perkiraan_Datang) < poEta[r.Kode_Item])) poEta[r.Kode_Item] = String(r.Perkiraan_Datang);
  });
  var out = [];
  Object.keys(peta).forEach(function (k) {
    var it = peta[k];
    if (it.kategori !== KATEGORI_ITEM.BAHAN_BAKU && it.kategori !== KATEGORI_ITEM.KEDUANYA) return;
    if (String(it.aktif || 'YA').toUpperCase() === 'TIDAK') return;
    var st = stok[k] || { gbj: 0 }, total = st.gbj;
    var rata = (pakai[k] || 0) / hari;
    var sisaHari = rata > 0 ? total / rata : null;
    var sisaPo = poSisa[k] || 0;
    var kebutuhan = rata * (lead + buffer);
    var saran = Math.max(0, kebutuhan - total - sisaPo);
    var status = rata <= 0 ? 'TIDAK_DIPAKAI'
               : (sisaHari <= lead && sisaPo <= 0) ? 'PERLU_BELI'
               : (sisaHari <= lead && sisaPo > 0) ? 'PO_JALAN'
               : 'AMAN';
    out.push({ kode: k, nama: it.nama, stok: bulat_(total, 2),
               rataHari: bulat_(rata, 2), sisaHari: sisaHari === null ? null : bulat_(sisaHari, 1),
               poSisa: bulat_(sisaPo, 2), poEta: poEta[k] || '', saranBeli: bulat_(saran, 0),
               leadTime: lead, status: status });
  });
  out.sort(function (a, b) {
    var ua = a.sisaHari === null ? 1e9 : a.sisaHari, ub = b.sisaHari === null ? 1e9 : b.sisaHari; return ua - ub;
  });
  return out;
}

/* ================= DIAGNOSA KECEPATAN (admin) ================= */
/** Mengukur berapa lama tiap langkah getKonteks di server — untuk mencari bagian yang lambat. */
function diagnosa(ident) {
  var t0 = Date.now(), hasil = [], sebelum = t0;
  function catat(label) { var kini = Date.now(); hasil.push([label, kini - sebelum]); sebelum = kini; }
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u)) throw new Error('Hanya Supervisor / Admin.');
  catat('penggunaSaatIni_');
  lupakanMemo_();
  Object.keys(SHEET).forEach(function (k) { var n = baca_(SHEET[k]).length; catat('baca ' + SHEET[k] + ' (' + n + ' baris)'); });
  hitungStokSemua_(); catat('hitungStokSemua_ (memo)');
  lupakanMemo_(); hitungStokSemua_(); catat('hitungStokSemua_ (dingin)');
  lupakanMemo_(); getKonteks(ident); catat('getKonteks (dingin)');
  getKonteks(ident); catat('getKonteks (memo)');
  return { totalMs: Date.now() - t0, langkah: hasil };
}

/* ==== Penjualan.gs ==== */
/*************************************************************************
 * IPC — Inventory & Production Control (v10)
 * File 5 : Penjualan.gs
 *
 * Modul v8: sales order (pesanan customer), ekspor keuangan bulanan (CSV),
 * backup otomatis harian.
 *************************************************************************/

/* =================================================================
   SALES ORDER — manager membuat, gudang mengirim sesuai SO
   Harga jual HANYA untuk Manager / Direktur / Admin (bolehLihatHpp_).
   ================================================================= */

function nomorSoBaru_() {
  var awalan = 'SO-' + Utilities.formatDate(new Date(), APP.zona, 'yyMMdd') + '-';
  var n = 0;
  baca_(SHEET.SO).forEach(function (r) {
    if (String(r.No_SO).indexOf(awalan) === 0) { var k = parseInt(String(r.No_SO).slice(awalan.length), 10); if (k > n) n = k; }
  });
  return awalan + String(n + 1).padStart(2, '0');
}

/** p = { customer, tanggal, tanggalKirim, topHari, baris:[{kode, qty, harga}], catatan } — v10: TOP wajib diisi (0 = tunai). */
function simpanSo(p, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehSo_(u)) throw new Error('Hanya akun dengan akses Sales order yang bisa membuat SO.');
  if (!p || !String(p.customer || '').trim()) throw new Error('Customer belum dipilih.');
  if (!p.baris || !p.baris.length) throw new Error('Item SO belum diisi.');
  var kirim = String(p.tanggalKirim || '').trim();
  if (!kirim) throw new Error('Tanggal kirim belum diisi.');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(kirim)) throw new Error('Format tanggal kirim harus YYYY-MM-DD.');
  var peta = petaItem_();
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var now = new Date(), tanggal = tglValid_(p.tanggal);
    if (p.topHari === undefined || p.topHari === null || String(p.topHari).trim() === '') throw new Error('TOP (hari) belum diisi — isi 0 untuk tunai.');
    var top = topValid_(p.topHari), topDari = topDariValid_(p.topDari);
    var jatuhTempo = jatuhTempo_(topDari === 'DOKUMEN' ? tanggal : (kirim || tanggal), top);
    var noSo = nomorSoBaru_(), ids = [], total = 0, nilai = 0;
    /* v12.4: periksa SEMUA baris dulu (pesan menyebut nomor baris), baru tulis — tidak ada SO setengah jadi */
    var siap = p.baris.map(function (b, i) {
      var it = peta[b.kode]; if (!it) throw new Error('Baris #' + (i + 1) + ': item tidak dikenal (' + b.kode + ')');
      var q = angka_(b.qty), h = angka_(b.harga);
      if (q <= 0) throw new Error('Baris #' + (i + 1) + ' (' + it.nama + '): qty harus > 0');
      if (b.harga === undefined || b.harga === null || String(b.harga).trim() === '' || h <= 0) throw new Error('Baris #' + (i + 1) + ' (' + it.nama + '): harga jual belum diisi');
      return { it: it, q: q, h: h, ukuran: b.ukuran };
    });
    siap.forEach(function (b) {
      var it = b.it, q = b.q, h = b.h;
      var id = buatId_('SO'); ids.push(id); total += q; nilai += q * h;
      tambah_(SHEET.SO, {
        ID: id, No_SO: noSo, Waktu: now, Tanggal: tanggal, Customer: p.customer,
        Kode_Item: it.kode, Nama_Item: it.nama, Qty_Kg: q, Harga_Per_Kg: h,
        Tanggal_Kirim: kirim, Qty_Dikirim_Kg: 0, Status: STATUS_SO.TERBUKA,
        Dibuat_Oleh: penandaPencatat_(u), Nama_Pembuat: u.nama, Catatan: p.catatan || '', Log_Edit: '',
        TOP_Hari: top, Jatuh_Tempo: jatuhTempo,
        Ukuran: ukuranBaris_(b.ukuran, it), TOP_Dari: topDari
      });
    });
    catatLog_('SO_BUAT', noSo, p.customer + ' • ' + ids.length + ' item • ' + bulat_(total, 2) + ' kg • ' + mataUang_() + ' ' + bulat_(nilai, 0));
    return { ok: true, noSo: noSo, ids: ids, totalKg: bulat_(total, 2), nilai: bulat_(nilai, 0) };
  } finally { lock.releaseLock(); }
}

function ubahSo(id, perubahan, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehSo_(u)) throw new Error('Hanya akun dengan akses Sales order yang bisa mengubah SO.');
  perubahan = perubahan || {};
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var r = cariEntri_(SHEET.SO, id);
    if (r.Status === STATUS_SO.DIBATALKAN) throw new Error('SO sudah dibatalkan.');
    var ubah = {}, log = [];
    /* v13.5: barang boleh diganti selama belum ada pengiriman dan belum dijadwalkan di DO (contoh: Polybag Super → Super Plus) */
    if (perubahan.kode !== undefined && String(perubahan.kode || '') && String(perubahan.kode) !== String(r.Kode_Item)) {
      if (angka_(r.Qty_Dikirim_Kg) > 0) throw new Error('Barang tidak bisa diganti karena sudah ada pengiriman (' + angka_(r.Qty_Dikirim_Kg) + ' kg).');
      var dj = angka_(petaDijadwalkanSo_()[id] || 0);
      if (dj > 0) throw new Error('Barang tidak bisa diganti karena baris ini sudah dijadwalkan di DO (' + dj + ' kg) — ubah atau batalkan DO-nya dulu.');
      var itB = petaItem_()[perubahan.kode];
      if (!itB || String(itB.aktif).toUpperCase() === 'TIDAK') throw new Error('Barang tidak dikenal / sudah nonaktif: ' + perubahan.kode);
      ubah.Kode_Item = itB.kode; ubah.Nama_Item = itB.nama; log.push('barang: ' + r.Nama_Item + ' → ' + itB.nama);
    }
    if (perubahan.qty !== undefined) {
      var q = angka_(perubahan.qty);
      if (q <= 0) throw new Error('Qty harus > 0.');
      if (q < angka_(r.Qty_Dikirim_Kg)) throw new Error('Qty tidak boleh lebih kecil dari yang sudah dikirim (' + angka_(r.Qty_Dikirim_Kg) + ' kg).');
      if (q !== angka_(r.Qty_Kg)) { ubah.Qty_Kg = q; log.push('qty: ' + angka_(r.Qty_Kg) + ' → ' + q); }
    }
    if (perubahan.harga !== undefined) {
      var h = angka_(perubahan.harga);
      if (h < 0) throw new Error('Harga tidak boleh negatif.');
      if (h !== angka_(r.Harga_Per_Kg)) { ubah.Harga_Per_Kg = h; log.push('harga: ' + angka_(r.Harga_Per_Kg) + ' → ' + h); }
    }
    if (perubahan.tanggalKirim !== undefined && String(perubahan.tanggalKirim) !== String(r.Tanggal_Kirim || '')) { ubah.Tanggal_Kirim = perubahan.tanggalKirim; log.push('tanggal kirim: ' + (r.Tanggal_Kirim || '—') + ' → ' + (perubahan.tanggalKirim || '—')); }
    if (perubahan.topHari !== undefined && topValid_(perubahan.topHari) !== angka_(r.TOP_Hari)) { ubah.TOP_Hari = topValid_(perubahan.topHari); log.push('TOP: ' + angka_(r.TOP_Hari) + ' → ' + ubah.TOP_Hari + ' hari'); }
    if (perubahan.catatan !== undefined && String(perubahan.catatan) !== String(r.Catatan || '')) { ubah.Catatan = perubahan.catatan; log.push('catatan diubah'); }
    if (perubahan.ukuran !== undefined && String(perubahan.ukuran || '').trim() !== String(r.Ukuran || '')) { ubah.Ukuran = String(perubahan.ukuran || '').trim().slice(0, 60); log.push('ukuran: ' + (r.Ukuran || '—') + ' → ' + (ubah.Ukuran || '—')); }
    if (perubahan.topDari !== undefined && topDariValid_(perubahan.topDari) !== topDariValid_(r.TOP_Dari)) { ubah.TOP_Dari = topDariValid_(perubahan.topDari); log.push('TOP dihitung dari ' + (ubah.TOP_Dari === 'DOKUMEN' ? 'tanggal SO' : 'tanggal kirim')); }
    if (!log.length) return { ok: true, berubah: false };
    /* v13.5: harga baris yang sudah dikirim mengubah penjualan bulan itu — ditolak kalau bulannya sudah ditutup */
    if (ubah.Harga_Per_Kg !== undefined) pengirimanSo_(id).forEach(function (x) {
      if (bulanTertutup_(x.Tanggal)) throw new Error('Harga tidak bisa diubah: pengiriman baris ini tanggal ' + String(x.Tanggal).slice(0, 10) + ' ada di bulan yang sudah ditutup.');
    });
    var stempel = Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': ' + log.join('; ');
    ubah.Log_Edit = [r.Log_Edit, stempel].filter(String).join('\n');
    ubahBaris_(SHEET.SO, r._baris, ubah);
    if (ubah.Qty_Kg !== undefined) sinkronSo_(id); else sinkronJatuhTempoSo_(r.No_SO);
    catatLog_('SO_UBAH', id, log.join('; '));
    return { ok: true, berubah: true, log: log };
  } finally { lock.releaseLock(); }
}

/** Pengiriman KELUAR (yang dihitung) untuk satu baris SO. */
function pengirimanSo_(idSo) {
  return baca_(SHEET.PENGIRIMAN).filter(function (x) { return x.ID_SO === idSo && x.Jenis === JENIS_PENGIRIMAN.KELUAR && dihitung_(x); });
}
/* v13.5 (Max 8 Des 2026): SO yang sudah dikirim / selesai boleh dihapus. Pengirimannya ikut dibatalkan (stok kembali) —
   hanya kalau pengguna sudah menyetujuinya (opsi.ikutPengiriman) dan punya akses Gudang (atau Admin). DO yang tidak
   punya baris lagi ikut dibatalkan (surat jalannya mati); DO yang masih punya baris lain tetap, total & rinciannya menyesuaikan. */
function cekBatalSo_(u, r, opsi) {
  if (r.Status === STATUS_SO.DIBATALKAN) throw new Error('SO sudah dibatalkan.');
  var kirim = pengirimanSo_(r.ID);
  if (!kirim.length) return kirim;
  var kg = kirim.reduce(function (t, x) { return t + angka_(x.Qty_Kg); }, 0);
  if (!opsi || !opsi.ikutPengiriman) throw new Error('Sudah ada pengiriman untuk baris SO ini (' + r.No_SO + ' · ' + r.Nama_Item + ' ' + bulat_(kg, 2) + ' kg). Kalau dihapus, pengirimannya ikut dibatalkan dan stok kembali — konfirmasi dulu.');
  if (!bolehAdmin_(u) && !bolehModul_(u, MODUL.GUDANG)) throw new Error('Pengiriman SO ini ikut dibatalkan, jadi perlu akses Gudang. Minta manager atau admin.');
  kirim.forEach(function (x) {
    if (bulanTertutup_(x.Tanggal)) throw new Error('Pengiriman tanggal ' + String(x.Tanggal).slice(0, 10) + ' ada di bulan yang sudah ditutup — SO ' + r.No_SO + ' tidak bisa dihapus.');
    if (!dalamBatasEdit_(x)) throw new Error('Pengiriman tanggal ' + String(x.Tanggal).slice(0, 10) + ' sudah lewat ' + maksEditHari_() + ' hari — SO ' + r.No_SO + ' tidak bisa dihapus.');
  });
  return kirim;
}
function terapkanBatalSo_(u, r, alasan, kirim) {
  var now = new Date(), kg = 0, kir = {};
  kirim.forEach(function (x) {
    kg += angka_(x.Qty_Kg);
    ubahBaris_(SHEET.PENGIRIMAN, x._baris, { Status: STATUS_TRANSFER.DIBATALKAN, Ditinjau_Oleh: u.nama, Waktu_Tinjau: now,
      Catatan_Tinjau: [x.Catatan_Tinjau, 'SO ' + r.No_SO + ' dihapus: ' + alasan].filter(String).join(' | ') });
    catatLog_('REVIEW', x.ID, STATUS_TRANSFER.DIBATALKAN + ' • ikut SO ' + r.No_SO + ' dihapus');
    if (x.ID_Kiriman) kir[x.ID_Kiriman] = 1;
  });
  var stempel = Utilities.formatDate(now, APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': dibatalkan' + (alasan ? ' — ' + alasan : '') +
                (kirim.length ? ' (pengiriman ' + bulat_(kg, 2) + ' kg ikut dibatalkan)' : '');
  ubahBaris_(SHEET.SO, r._baris, { Status: STATUS_SO.DIBATALKAN, Log_Edit: [r.Log_Edit, stempel].filter(String).join('\n') });
  if (kirim.length) sinkronSo_(r.ID);
  Object.keys(kir).forEach(function (k) { rapikanKirimanSesudahBatal_(k, u, r.Nama_Item + ' ' + bulat_(kg, 2) + ' kg (' + r.No_SO + ') dibatalkan karena SO dihapus'); });
  catatLog_('SO_BATAL', r.ID, (alasan || '') + (kirim.length ? ' • pengiriman ' + bulat_(kg, 2) + ' kg ikut dibatalkan' : ''));
  return { kg: kg, pengiriman: kirim.length, kiriman: Object.keys(kir).length };
}
/** Batalkan satu baris SO. opsi.ikutPengiriman = true → pengirimannya ikut dibatalkan (v13.5). */
function batalkanSo(id, alasan, ident, opsi) {
  var u = penggunaSaatIni_(ident);
  if (!bolehSo_(u)) throw new Error('Hanya akun dengan akses Sales order yang bisa membatalkan SO.');
  alasan = alasanWajib_(alasan);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var r = cariEntri_(SHEET.SO, id);
    var kirim = cekBatalSo_(u, r, opsi);
    var h = terapkanBatalSo_(u, r, alasan, kirim);
    var dok = tutupDokumenJikaBatalSemua_('SO', r.No_SO, u, alasan);
    return { ok: true, pengirimanDibatalkan: h.pengiriman, kg: bulat_(h.kg, 2), dokumenDibatalkan: dok };
  } finally { lock.releaseLock(); }
}
/** v13.5: hapus satu SO (semua baris aktif). Semua baris dicek dulu, baru dibatalkan — tidak ada yang setengah jalan. */
function hapusSo(noSo, alasan, ident, opsi) {
  var u = penggunaSaatIni_(ident);
  if (!bolehSo_(u)) throw new Error('Hanya akun dengan akses Sales order yang bisa menghapus SO.');
  alasan = alasanWajib_(alasan);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var baris = baca_(SHEET.SO).filter(function (r) { return String(r.No_SO) === String(noSo) && r.Status !== STATUS_SO.DIBATALKAN; });
    if (!baris.length) throw new Error('SO ' + noSo + ' tidak ditemukan / sudah dibatalkan.');
    var cek = baris.map(function (r) { return cekBatalSo_(u, r, opsi); });
    var kg = 0, n = 0;
    baris.forEach(function (r, i) { var h = terapkanBatalSo_(u, cariEntri_(SHEET.SO, r.ID), alasan, cek[i]); kg += h.kg; n += h.pengiriman; });
    var dok = tutupDokumenJikaBatalSemua_('SO', noSo, u, alasan);
    catatLog_('SO_HAPUS', String(noSo), alasan + ' • ' + baris.length + ' baris' + (n ? ' • pengiriman ' + bulat_(kg, 2) + ' kg ikut dibatalkan' : ''));
    return { ok: true, baris: baris.length, pengirimanDibatalkan: n, kg: bulat_(kg, 2), dokumenDibatalkan: dok };
  } finally { lock.releaseLock(); }
}

/** Hitung ulang Qty_Dikirim & status satu baris SO dari Pengiriman KELUAR yang merujuknya. */
function sinkronSo_(idSo) {
  var r = null, rows = baca_(SHEET.SO);
  for (var i = 0; i < rows.length; i++) if (rows[i].ID === idSo) r = rows[i];
  if (!r) return;
  var dikirim = 0;
  baca_(SHEET.PENGIRIMAN).forEach(function (p) {
    if (p.ID_SO === idSo && p.Jenis === JENIS_PENGIRIMAN.KELUAR && dihitung_(p)) dikirim += angka_(p.Qty_Kg);
  });
  var status = r.Status === STATUS_SO.DIBATALKAN ? STATUS_SO.DIBATALKAN
             : dikirim <= 0 ? STATUS_SO.TERBUKA
             : dikirim + 0.0001 >= angka_(r.Qty_Kg) ? STATUS_SO.SELESAI : STATUS_SO.SEBAGIAN;
  ubahBaris_(SHEET.SO, r._baris, { Qty_Dikirim_Kg: bulat_(dikirim, 3), Status: status });
  sinkronJatuhTempoSo_(r.No_SO);
}

/* v12.1: TOP dihitung dari DOKUMEN (tanggal SO/PO dibuat) atau KIRIM (tanggal barang benar-benar dikirim/diterima —
   pengiriman/penerimaan pertama; selama belum ada, pakai rencana tanggal kirim / perkiraan datang). Kosong (data lama) = KIRIM. */
function topDariValid_(v) { return String(v || '').toUpperCase() === 'DOKUMEN' ? 'DOKUMEN' : 'KIRIM'; }
function ukuranBaris_(v, it) { var s = String(v === undefined || v === null ? ((it && it.ukuran) || '') : v).trim(); return s.slice(0, 60); }
/** Tanggal pengiriman KELUAR pertama (yang dihitung) untuk semua baris satu No_SO, '' kalau belum ada. */
function kirimPertamaSo_(idSet) {
  var t = '';
  baca_(SHEET.PENGIRIMAN).forEach(function (p) {
    if (!p.ID_SO || !idSet[p.ID_SO] || p.Jenis !== JENIS_PENGIRIMAN.KELUAR || !dihitung_(p)) return;
    var d = String(p.Tanggal || '').slice(0, 10); if (d && (!t || d < t)) t = d;
  });
  return t;
}
function sinkronJatuhTempoSo_(noSo) {
  if (!noSo) return;
  var rows = baca_(SHEET.SO).filter(function (r) { return String(r.No_SO) === String(noSo); });
  if (!rows.length) return;
  var ids = {}; rows.forEach(function (r) { ids[r.ID] = 1; });
  var pertama = kirimPertamaSo_(ids);
  rows.forEach(function (r) {
    var dasar = topDariValid_(r.TOP_Dari) === 'DOKUMEN' ? r.Tanggal : (pertama || r.Tanggal_Kirim || r.Tanggal);
    var jt = jatuhTempo_(String(dasar || '').slice(0, 10), angka_(r.TOP_Hari));
    if (jt && jt !== String(r.Jatuh_Tempo || '')) ubahBaris_(SHEET.SO, r._baris, { Jatuh_Tempo: jt });
  });
}

/* v13: petaJadwal = kg yang sudah dijadwalkan di draft kiriman per baris SO (petaDijadwalkanSo_) → dijadwalkan / sisaRencana */
function ringkasSo_(r, lihatHarga, petaJadwal) {
  var jadwal = petaJadwal ? angka_(petaJadwal[r.ID] || 0) : 0;
  var o = {
    id: r.ID, noSo: r.No_SO, tanggal: r.Tanggal, customer: r.Customer,
    kode: r.Kode_Item, item: r.Nama_Item, qty: angka_(r.Qty_Kg), dikirim: angka_(r.Qty_Dikirim_Kg),
    sisa: bulat_(Math.max(0, angka_(r.Qty_Kg) - angka_(r.Qty_Dikirim_Kg)), 3),
    tanggalKirim: r.Tanggal_Kirim || '', status: r.Status, pembuat: r.Nama_Pembuat, catatan: r.Catatan || '', logEdit: r.Log_Edit || '',
    topHari: angka_(r.TOP_Hari), jatuhTempo: r.Jatuh_Tempo || '',
    ukuran: String(r.Ukuran || ''), topDari: topDariValid_(r.TOP_Dari),
    dijadwalkan: bulat_(jadwal, 3)
  };
  o.sisaRencana = bulat_(Math.max(0, o.sisa - jadwal), 3);
  if (lihatHarga) { o.harga = angka_(r.Harga_Per_Kg); o.nilai = bulat_(o.qty * o.harga, 0); }
  return o;
}

/** status: '' = terbuka (TERBUKA/SEBAGIAN) | 'SEMUA' | status tertentu. Harga hanya untuk yang boleh lihat HPP. */
function daftarSo(ident, status, hari) {
  var u = penggunaSaatIni_(ident);
  var lihatHarga = bolehLihatHpp_(u);
  var batas = new Date(); batas.setDate(batas.getDate() - (hari || 90));
  var pj = petaDijadwalkanSo_(), pk = kirimanPerSo_();   // v13: kg dijadwalkan per baris + DO per nomor SO
  var byr = petaInfoBayar_(u, JENIS_KAS.SO);              // v13.6: status bayar per nomor SO (null kalau tidak boleh lihat)
  return baca_(SHEET.SO).filter(function (r) {
    var buka = r.Status === STATUS_SO.TERBUKA || r.Status === STATUS_SO.SEBAGIAN;
    if (status === 'LENGKAP') return buka || new Date(r.Waktu) >= batas;   // v13.6: yang belum selesai (umur berapa pun) + semua dalam rentang hari
    if (status === 'SEMUA') return new Date(r.Waktu) >= batas;
    if (!status) return buka;
    return r.Status === status && new Date(r.Waktu) >= batas;
  }).map(function (r) { var o = ringkasSo_(r, lihatHarga, pj); o.kiriman = pk[o.noSo] || []; if (byr && byr[o.noSo]) o.bayar = byr[o.noSo]; return o; }).reverse();
}

/** Untuk form pengiriman (staf): baris SO yang masih harus dikirim, TANPA harga. */
function soTerbuka(ident) {
  penggunaSaatIni_(ident);
  var pj = petaDijadwalkanSo_();
  return baca_(SHEET.SO).filter(function (r) {
    return r.Status === STATUS_SO.TERBUKA || r.Status === STATUS_SO.SEBAGIAN;
  }).map(function (r) { return ringkasSo_(r, false, pj); })
    .sort(function (a, b) { return String(a.tanggalKirim || '9999').localeCompare(String(b.tanggalKirim || '9999')); });
}

/** Beranda: SO yang jatuh tempo hari ini atau sudah lewat (tanpa harga). v12.2: satu entri per No_SO (baris dikelompokkan). */
function soKirimHariIni_(hariIni) {
  var grup = {}, urut = [], pj = petaDijadwalkanSo_(), pk = kirimanPerSo_();
  baca_(SHEET.SO).filter(function (r) {
    return (r.Status === STATUS_SO.TERBUKA || r.Status === STATUS_SO.SEBAGIAN) && r.Tanggal_Kirim && String(r.Tanggal_Kirim) <= hariIni;
  }).forEach(function (r) {
    var o = ringkasSo_(r, false, pj), g = grup[o.noSo];
    if (!g) { g = grup[o.noSo] = { noSo: o.noSo, customer: o.customer, kirim: o.tanggalKirim, sisa: 0, dijadwalkan: 0, jumlahBaris: 0, baris: [], kiriman: pk[o.noSo] || [] }; urut.push(g); }
    g.sisa = bulat_(g.sisa + o.sisa, 3); g.dijadwalkan = bulat_(g.dijadwalkan + o.dijadwalkan, 3); g.jumlahBaris++;
    if (o.tanggalKirim && o.tanggalKirim < g.kirim) g.kirim = o.tanggalKirim;
    g.baris.push({ id: o.id, item: o.item, kode: o.kode, sisa: o.sisa, sisaRencana: o.sisaRencana, ukuran: o.ukuran });
  });
  return urut.sort(function (a, b) { return String(a.kirim).localeCompare(String(b.kirim)); });
}

/* =================================================================
   v12.2: GABUNG / PISAH SO — nomor SO hanya pengelompokan baris; stok,
   pengiriman, harga, dan ID baris tidak berubah. Akses sama dengan SO.
   ================================================================= */

/** Dokumen (SO / INVOICE) aktif yang merujuk nomor SO lama → DIGANTI (link lama mati; buat ulang dari SO baru). */
function gantiDokumenSo_(daftarNo, alasan, u) {
  var n = 0, peta = {}; daftarNo.forEach(function (x) { peta[x] = 1; });
  baca_(SHEET.DOKUMEN).forEach(function (r) {
    if (r.Status !== 'AKTIF' || (r.Jenis !== 'SO' && r.Jenis !== 'INVOICE') || !peta[String(r.Ref)]) return;
    ubahBaris_(SHEET.DOKUMEN, r._baris, { Status: 'DIGANTI', Log_Edit: [r.Log_Edit, Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': ' + alasan].filter(String).join('\n') });
    n++;
  });
  return n;
}

/** Gabung beberapa SO (customer sama) jadi satu nomor — nomor paling awal dipakai, yang lain hilang. */
function gabungSo(daftarNo, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehSo_(u)) throw new Error('Hanya akun dengan akses Sales order yang bisa menggabung SO.');
  var peta = {}; (daftarNo || []).forEach(function (n) { n = String(n || '').trim(); if (n) peta[n] = 1; });
  var daftar = Object.keys(peta).sort();
  if (daftar.length < 2) throw new Error('Pilih minimal 2 SO untuk digabung.');
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var rows = baca_(SHEET.SO).filter(function (r) { return peta[String(r.No_SO)]; });
    daftar.forEach(function (n) { if (!rows.some(function (r) { return String(r.No_SO) === n; })) throw new Error('SO tidak ditemukan: ' + n); });
    var aktif = rows.filter(function (r) { return r.Status !== STATUS_SO.DIBATALKAN; });
    if (!aktif.length) throw new Error('Semua baris SO yang dipilih sudah dibatalkan.');
    var cust = {}; aktif.forEach(function (r) { cust[String(r.Customer)] = 1; });
    if (Object.keys(cust).length > 1) throw new Error('SO yang digabung harus untuk customer yang sama (' + Object.keys(cust).join(' ≠ ') + ').');
    rows.forEach(function (r) { if (bulanTertutup_(r.Tanggal)) throw new Error('Bulan ' + String(r.Tanggal).slice(0, 7) + ' sudah ditutup — SO ' + r.No_SO + ' tidak bisa diubah.'); });
    var tujuan = daftar[0], hilang = daftar.slice(1);
    var stempel = Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': digabung ke ' + tujuan;
    rows.forEach(function (r) {
      if (String(r.No_SO) === tujuan) return;
      ubahBaris_(SHEET.SO, r._baris, { No_SO: tujuan, Log_Edit: [r.Log_Edit, stempel + ' (dari ' + r.No_SO + ')'].filter(String).join('\n') });
    });
    var dok = gantiDokumenSo_(hilang, 'SO digabung ke ' + tujuan + ' — buat dokumen baru dari SO gabungan', u);
    sinkronJatuhTempoSo_(tujuan);
    catatLog_('SO_GABUNG', tujuan, daftar.join(' + ') + ' • ' + rows.length + ' baris' + (dok ? ' • ' + dok + ' dokumen diganti' : ''));
    return { ok: true, noSo: tujuan, dari: hilang, baris: rows.length, dokumenDiganti: dok };
  } finally { lock.releaseLock(); }
}

/** v12.3: tambah item ke SO yang masih terbuka (customer tiba-tiba menambah SKU). baris: [{kode, qty, harga, ukuran}]. */
function tambahBarisSo(noSo, baris, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehSo_(u)) throw new Error('Hanya akun dengan akses Sales order yang bisa menambah item SO.');
  noSo = String(noSo || '').trim();
  if (!noSo) throw new Error('Nomor SO belum dipilih.');
  if (!baris || !baris.length) throw new Error('Item belum diisi.');
  var peta = petaItem_();
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var ada = baca_(SHEET.SO).filter(function (r) { return String(r.No_SO) === noSo && r.Status !== STATUS_SO.DIBATALKAN; });
    if (!ada.length) throw new Error('SO ' + noSo + ' tidak ditemukan / sudah dibatalkan.');
    var acuan = ada[0];
    if (bulanTertutup_(acuan.Tanggal)) throw new Error('Bulan ' + String(acuan.Tanggal).slice(0, 7) + ' sudah ditutup.');
    var now = new Date(), ids = [], total = 0, nilai = 0;
    var stempel = Utilities.formatDate(now, APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': item ditambahkan ke SO';
    var siap = baris.map(function (b, i) {
      var it = peta[b.kode]; if (!it) throw new Error('Baris #' + (i + 1) + ': item tidak dikenal (' + b.kode + ')');
      var q = angka_(b.qty), h = angka_(b.harga);
      if (q <= 0) throw new Error('Baris #' + (i + 1) + ' (' + it.nama + '): qty harus > 0');
      if (b.harga === undefined || b.harga === null || String(b.harga).trim() === '' || h <= 0) throw new Error('Baris #' + (i + 1) + ' (' + it.nama + '): harga jual belum diisi');
      return { it: it, q: q, h: h, ukuran: b.ukuran };
    });
    siap.forEach(function (b) {
      var it = b.it, q = b.q, h = b.h;
      var id = buatId_('SO'); ids.push(id); total += q; nilai += q * h;
      tambah_(SHEET.SO, {
        ID: id, No_SO: noSo, Waktu: now, Tanggal: acuan.Tanggal, Customer: acuan.Customer,
        Kode_Item: it.kode, Nama_Item: it.nama, Qty_Kg: q, Harga_Per_Kg: h,
        Tanggal_Kirim: acuan.Tanggal_Kirim || '', Qty_Dikirim_Kg: 0, Status: STATUS_SO.TERBUKA,
        Dibuat_Oleh: penandaPencatat_(u), Nama_Pembuat: u.nama, Catatan: '', Log_Edit: stempel,
        TOP_Hari: angka_(acuan.TOP_Hari), Jatuh_Tempo: acuan.Jatuh_Tempo || '',
        Ukuran: ukuranBaris_(b.ukuran, it), TOP_Dari: topDariValid_(acuan.TOP_Dari)
      });
    });
    var dok = gantiDokumenSo_([noSo], 'item SO ditambah — buat dokumen baru', u);
    sinkronJatuhTempoSo_(noSo);
    catatLog_('SO_TAMBAH', noSo, ids.length + ' item • ' + bulat_(total, 2) + ' kg • ' + mataUang_() + ' ' + bulat_(nilai, 0) + (dok ? ' • ' + dok + ' dokumen diganti' : ''));
    return { ok: true, noSo: noSo, ids: ids, totalKg: bulat_(total, 2), nilai: bulat_(nilai, 0), dokumenDiganti: dok };
  } finally { lock.releaseLock(); }
}

/** Pisah baris SO (ID) yang dipilih menjadi nomor SO baru: <No_SO>-P2, -P3, … Minimal 1 baris tetap di SO asal. */
function pisahSo(ids, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehSo_(u)) throw new Error('Hanya akun dengan akses Sales order yang bisa memisah SO.');
  var pilih = {}; (ids || []).forEach(function (x) { x = String(x || '').trim(); if (x) pilih[x] = 1; });
  if (!Object.keys(pilih).length) throw new Error('Pilih baris SO yang mau dipisah.');
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var semua = baca_(SHEET.SO), dipilih = semua.filter(function (r) { return pilih[r.ID]; });
    if (dipilih.length !== Object.keys(pilih).length) throw new Error('Ada baris SO yang tidak ditemukan.');
    var noAsal = String(dipilih[0].No_SO);
    dipilih.forEach(function (r) {
      if (String(r.No_SO) !== noAsal) throw new Error('Baris yang dipisah harus dari SO yang sama.');
      if (r.Status === STATUS_SO.DIBATALKAN) throw new Error('Baris yang sudah dibatalkan tidak bisa dipisah.');
      if (bulanTertutup_(r.Tanggal)) throw new Error('Bulan ' + String(r.Tanggal).slice(0, 7) + ' sudah ditutup.');
    });
    var sisa = semua.filter(function (r) { return String(r.No_SO) === noAsal && !pilih[r.ID] && r.Status !== STATUS_SO.DIBATALKAN; });
    if (!sisa.length) throw new Error('Minimal satu baris harus tetap di ' + noAsal + ' — kalau semua, tidak perlu dipisah.');
    var dasar = noAsal.replace(/-P\d+$/, ''), n = 1;
    semua.forEach(function (r) { var m = String(r.No_SO).match(/^(.+)-P(\d+)$/); if (m && m[1] === dasar) n = Math.max(n, parseInt(m[2], 10)); });
    var noBaru = dasar + '-P' + (n + 1);
    var stempel = Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': dipisah dari ' + noAsal + ' ke ' + noBaru;
    dipilih.forEach(function (r) { ubahBaris_(SHEET.SO, r._baris, { No_SO: noBaru, Log_Edit: [r.Log_Edit, stempel].filter(String).join('\n') }); });
    var dok = gantiDokumenSo_([noAsal], 'SO dipisah (' + noBaru + ') — buat dokumen baru', u);
    sinkronJatuhTempoSo_(noAsal); sinkronJatuhTempoSo_(noBaru);
    catatLog_('SO_PISAH', noBaru, 'dari ' + noAsal + ' • ' + dipilih.length + ' baris' + (dok ? ' • ' + dok + ' dokumen diganti' : ''));
    return { ok: true, noSo: noBaru, dari: noAsal, baris: dipilih.length, dokumenDiganti: dok };
  } finally { lock.releaseLock(); }
}

/** kg per item yang sudah dipesan customer tapi belum dikirim (stok "dicadangkan"). */
function soDipesan_() {
  var m = {};
  baca_(SHEET.SO).forEach(function (r) {
    if (r.Status !== STATUS_SO.TERBUKA && r.Status !== STATUS_SO.SEBAGIAN) return;
    m[r.Kode_Item] = (m[r.Kode_Item] || 0) + Math.max(0, angka_(r.Qty_Kg) - angka_(r.Qty_Dikirim_Kg));
  });
  return m;
}

/* =================================================================
   EKSPOR KEUANGAN BULANAN (CSV) — Manager / Direktur / Admin
   ================================================================= */

function csvBaris_(arr) {
  return arr.map(function (v) {
    if (v === null || v === undefined) return '';
    var s = String(v);
    if (/[";\n\r]/.test(s)) s = '"' + s.replace(/"/g, '""') + '"';
    return s;
  }).join(';');
}
function csv_(header, rows) {
  return '﻿' + [csvBaris_(header)].concat(rows.map(csvBaris_)).join('\r\n');
}
function dalamBulan_(tanggal, bulan) { return String(tanggal || '').slice(0, 7) === bulan; }
function akhirBulan_(bulan) {
  var y = parseInt(bulan.slice(0, 4), 10), m = parseInt(bulan.slice(5, 7), 10);
  var d = new Date(y, m, 0);
  return bulan + '-' + String(d.getDate()).padStart(2, '0');
}

/**
 * bulan = 'YYYY-MM'. Mengembalikan beberapa file CSV (pemisah ; supaya Excel Indonesia langsung membuka):
 * pembelian, penjualan, produksi (laporan shift), rusak, daur_ulang, nilai_stok (posisi akhir bulan, harga rata-rata), ringkasan.
 */
function eksporBulanan(bulan, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehLihatHpp_(u)) throw new Error('Ekspor keuangan hanya untuk Manager / Direktur / Admin.');
  if (!/^\d{4}-\d{2}$/.test(String(bulan || ''))) throw new Error('Format bulan harus YYYY-MM.');
  var peta = petaItem_(), cur = mataUang_();
  var poById = {}; baca_(SHEET.PO).forEach(function (r) { poById[r.ID] = r; });
  var soById = {}; baca_(SHEET.SO).forEach(function (r) { soById[r.ID] = r; });
  var invByPo = {}; baca_(SHEET.INVOICE).forEach(function (r) { if (r.Status === STATUS_INVOICE.VALID) invByPo[r.No_PO] = r.No_Invoice; });
  var tot = { beliKg: 0, beliRp: 0, returKg: 0, returRp: 0, jualKg: 0, jualRp: 0, hppJualRp: 0, hppJualSoRp: 0, jualTanpaSoKg: 0, returCustKg: 0,
              shift: 0, ambilKg: 0, jadiKg: 0, bsKg: 0, rollKg: 0, rollPakaiKg: 0, fgKg: 0, bsBlowingKg: 0, bsCuttingKg: 0,
              hppBahan: 0, hppProses: 0, rusakKg: 0, rusakRp: 0 };

  /* --- pembelian: penerimaan & retur ke supplier --- */
  var beli = [];
  baca_(SHEET.PENERIMAAN).forEach(function (r) {
    if (!dalamBulan_(r.Tanggal, bulan) || !dihitung_(r)) return;
    var retur = r.Jenis === JENIS_PENERIMAAN.RETUR;
    var harga = angka_(r.Harga_Per_Kg) || (peta[r.Kode_Item] ? peta[r.Kode_Item].harga : 0);
    var q = angka_(r.Qty_Kg), nilai = bulat_(q * harga, 0);
    var po = r.ID_PO ? poById[r.ID_PO] : null;
    beli.push([r.Tanggal, r.ID, retur ? 'RETUR' : 'MASUK', r.Supplier, po ? po.No_PO : '', po ? (invByPo[po.No_PO] || '') : '',
               r.No_Surat_Jalan, r.Kode_Item, r.Nama_Item, q, harga, retur ? -nilai : nilai, r.Status, r.Nama_Pencatat, r.Catatan_QC || '']);
    if (retur) { tot.returKg += q; tot.returRp += nilai; } else { tot.beliKg += q; tot.beliRp += nilai; }
  });

  /* --- penjualan: keluar & retur dari customer --- */
  var jual = [];
  baca_(SHEET.PENGIRIMAN).forEach(function (r) {
    if (!dalamBulan_(r.Tanggal, bulan) || !dihitung_(r)) return;
    var retur = r.Jenis === JENIS_PENGIRIMAN.RETUR_MASUK;
    var so = r.ID_SO ? soById[r.ID_SO] : null;
    var hargaJual = so ? angka_(so.Harga_Per_Kg) : '';
    var q = angka_(r.Qty_Kg), hpp = angka_(r.HPP_Per_Kg);
    var nilaiJual = hargaJual === '' ? '' : bulat_(q * hargaJual, 0);
    var nilaiHpp = bulat_(q * hpp, 0);
    jual.push([r.Tanggal, r.ID, retur ? 'RETUR_CUSTOMER' : 'KELUAR', r.Customer, so ? so.No_SO : '', r.No_Surat_Jalan,
               r.Kode_Item, r.Nama_Item, q, hargaJual, nilaiJual, hpp || '', retur ? '' : nilaiHpp,
               (nilaiJual === '' || retur) ? '' : bulat_(nilaiJual - nilaiHpp, 0), r.Status, r.Nama_Pencatat]);
    if (retur) tot.returCustKg += q;
    else {
      tot.jualKg += q; tot.hppJualRp += nilaiHpp;
      if (nilaiJual === '') tot.jualTanpaSoKg += q;
      else { tot.jualRp += nilaiJual; tot.hppJualSoRp += nilaiHpp; }
    }
  });

  /* --- produksi (v10): laporan shift di bulan itu --- */
  var prod = [], detShift = {};
  baca_(SHEET.SHIFT_DETAIL).forEach(function (d) { (detShift[d.ID_Shift] = detShift[d.ID_Shift] || []).push(d); });
  var rataBulan = hitungRata_(akhirBulan_(bulan));
  baca_(SHEET.SHIFT).forEach(function (r) {
    if (r.Status === STATUS_SHIFT.DIBATALKAN || !dalamBulan_(r.Tanggal, bulan)) return;
    var per = {};
    (detShift[r.ID] || []).forEach(function (x) {
      var k = x.Mesin + ':' + x.Jenis + ':' + (x.Kualitas || '');
      if (x.Jenis === JENIS_SHIFT.AMBIL) k = 'AMBIL:' + x.Nama_Item;
      per[k] = (per[k] || 0) + angka_(x.Qty_Kg);
    });
    var ambilTxt = Object.keys(per).filter(function (k) { return k.indexOf('AMBIL:') === 0; }).map(function (k) { return k.slice(6) + ' ' + bulat_(per[k], 2); }).join(', ');
    function q(m, j, kual) { return bulat_(per[m + ':' + j + ':' + kual] || 0, 2); }
    var bahan = angka_(rataBulan.biaya[r.ID]), proses = angka_(rataBulan.proses[r.ID]);
    var bsB = angka_(r.Total_BS_Blowing_Kg), bsC = angka_(r.Total_BS_Cutting_Kg);
    prod.push([r.Tanggal, r.Shift, r.ID, r.Operator_Blowing, ambilTxt, angka_(r.Total_Ambil_Kg),
               q('BLOWING', JENIS_SHIFT.HASIL, KUALITAS.KW), q('BLOWING', JENIS_SHIFT.HASIL, KUALITAS.SUPER), q('BLOWING', JENIS_SHIFT.HASIL, KUALITAS.SUPER_PLUS), angka_(r.Total_Roll_Kg), bsB,
               r.Operator_Cutting, angka_(r.Total_Roll_Pakai_Kg),
               q('CUTTING', JENIS_SHIFT.HASIL, KUALITAS.KW), q('CUTTING', JENIS_SHIFT.HASIL, KUALITAS.SUPER), q('CUTTING', JENIS_SHIFT.HASIL, KUALITAS.SUPER_PLUS), angka_(r.Total_Polybag_Kg), bsC,
               bulat_(bahan, 0), bulat_(proses, 0), r.Nama_Pencatat, r.Catatan || '']);
    tot.shift++; tot.ambilKg += angka_(r.Total_Ambil_Kg); tot.jadiKg += angka_(r.Total_Polybag_Kg); tot.bsKg += bsB + bsC;
    tot.hppBahan += bahan; tot.hppProses += proses;
    tot.rollKg += angka_(r.Total_Roll_Kg); tot.bsBlowingKg += bsB;
    tot.rollPakaiKg += angka_(r.Total_Roll_Pakai_Kg); tot.fgKg += angka_(r.Total_Polybag_Kg); tot.bsCuttingKg += bsC;
  });

  /* --- barang rusak disetujui --- */
  var rusak = [];
  baca_(SHEET.KERUSAKAN).forEach(function (r) {
    if (r.Status !== STATUS_TRANSFER.DISETUJUI || !dalamBulan_(r.Tanggal, bulan)) return;
    rusak.push([r.Tanggal, r.ID, r.Lokasi, r.Kode_Item, r.Nama_Item, angka_(r.Qty_Kg), angka_(r.Nilai_Kerugian), r.Penyebab, r.Nama_Pencatat, r.Ditinjau_Oleh]);
    tot.rusakKg += angka_(r.Qty_Kg); tot.rusakRp += angka_(r.Nilai_Kerugian);
  });

  /* --- daur ulang scrap (v9): batch diterima di bulan itu --- */
  var daur = [], totDaur = { batch: 0, scrap: 0, hasil: 0, susut: 0, jasa: 0, nilaiScrap: 0 };
  baca_(SHEET.DAUR).forEach(function (r) {
    if (r.Status !== STATUS_DAUR.SELESAI || !r.Waktu_Terima) return;
    var tglT = r.Tanggal_Terima || tglStr_(new Date(r.Waktu_Terima));
    if (!dalamBulan_(tglT, bulan)) return;
    daur.push([r.Tanggal, tglT, r.ID, r.Vendor, r.No_Surat_Jalan, angka_(r.Total_Scrap_Kg), angka_(r.Total_Hasil_Kg), angka_(r.Susut_Kg), angka_(r.Susut_Persen), r.Status_Susut,
               angka_(r.Nilai_Scrap), angka_(r.Biaya_Jasa), angka_(r.HPP_Total), angka_(r.HPP_Per_Kg), r.Nama_Pencatat, r.Nama_Penerima]);
    totDaur.batch++; totDaur.scrap += angka_(r.Total_Scrap_Kg); totDaur.hasil += angka_(r.Total_Hasil_Kg); totDaur.susut += angka_(r.Susut_Kg);
    totDaur.jasa += angka_(r.Biaya_Jasa); totDaur.nilaiScrap += angka_(r.Nilai_Scrap);
  });

  /* --- nilai stok posisi akhir bulan (harga rata-rata) --- */
  var P = rataBulan.pos, stokRows = [], nilaiStok = 0;
  Object.keys(P).forEach(function (k) {
    if (Math.abs(P[k].stok) <= 0.0001) return;       // v13.4: stok minus ikut (kg & nilai minus)
    stokRows.push([k, peta[k] ? peta[k].nama : k, peta[k] ? peta[k].kategori : '', bulat_(P[k].stok, 2), bulat_(P[k].rata, 0), bulat_(P[k].nilaiBersih, 0)]);
    nilaiStok += P[k].nilaiBersih;
  });

  /* --- laba kotor bulan (COGS total = stok awal + pembelian − retur + jasa + proses − stok akhir) --- */
  var lb = laporanBulanan_(bulan, rataBulan);

  var ringkasan = [
    ['Periode', bulan], ['Mata uang', cur],
    ['Pembelian (kg)', bulat_(tot.beliKg, 2)], ['Pembelian (nilai)', bulat_(tot.beliRp, 0)],
    ['Retur ke supplier (kg)', bulat_(tot.returKg, 2)], ['Retur ke supplier (nilai)', bulat_(tot.returRp, 0)],
    ['Penjualan (kg)', bulat_(tot.jualKg, 2)], ['Penjualan tanpa SO / tanpa harga (kg)', bulat_(tot.jualTanpaSoKg, 2)],
    ['Penjualan (nilai, dari harga SO)', bulat_(tot.jualRp, 0)],
    ['HPP barang terjual (semua pengiriman)', bulat_(tot.hppJualRp, 0)], ['HPP barang terjual (yang ada harga SO)', bulat_(tot.hppJualSoRp, 0)],
    ['Laba kotor (penjualan − HPP, hanya yang ada harga SO)', bulat_(tot.jualRp - tot.hppJualSoRp, 0)],
    ['Retur dari customer (kg)', bulat_(tot.returCustKg, 2)],
    ['Laporan shift', tot.shift], ['Biji plastik masuk blowing (kg)', bulat_(tot.ambilKg, 2)], ['Roll hasil blowing (kg)', bulat_(tot.rollKg, 2)],
    ['Roll dipakai cutting (kg)', bulat_(tot.rollPakaiKg, 2)], ['Polybag jadi (kg)', bulat_(tot.fgKg, 2)],
    ['BS blowing (kg)', bulat_(tot.bsBlowingKg, 2)], ['BS cutting (kg)', bulat_(tot.bsCuttingKg, 2)], ['BS total (kg)', bulat_(tot.bsKg, 2)],
    ['BS total (% dari bahan masuk)', lb.susut.bsPersen],
    ['Hilang di produksi (kg, bahan masuk − polybag − BS − perubahan roll)', bulat_(lb.susut.produksiKg, 2)],
    ['Susut daur ulang chassen (kg, BS dikirim − biji kembali)', bulat_(lb.susut.daurKg, 2)],
    ['Total susut (kg, tidak bisa dipakai lagi)', bulat_(lb.susutKg, 2)], ['Total susut (% dari bahan masuk)', lb.susutPersen],
    ['Selisih stock opname bulan ini (kg, bukan susut; minus / plus)', bulat_(lb.susut.opnameMinusKg, 2) + ' / ' + bulat_(lb.susut.opnamePlusKg, 2)],
    ['Nilai bahan masuk produksi (rata-rata)', bulat_(tot.hppBahan, 0)], ['Biaya proses blowing', bulat_(tot.hppProses, 0)],
    ['Barang rusak (kg)', bulat_(tot.rusakKg, 2)], ['Barang rusak (nilai)', bulat_(tot.rusakRp, 0)],
    ['Daur ulang scrap: batch selesai', totDaur.batch], ['Daur ulang: scrap dikirim (kg)', bulat_(totDaur.scrap, 2)],
    ['Daur ulang: biji plastik diterima (kg)', bulat_(totDaur.hasil, 2)], ['Daur ulang: susut chassen (kg)', bulat_(totDaur.susut, 2)],
    ['Daur ulang: biaya jasa chassen (nilai)', bulat_(totDaur.jasa, 0)],
    ['Nilai stok awal bulan (rata-rata)', bulat_(lb.nilaiStokAwal, 0)], ['Nilai stok akhir bulan (rata-rata)', bulat_(nilaiStok, 0)],
    ['COGS bulan (stok awal + pembelian − retur + jasa chassen + biaya proses − stok akhir)', bulat_(lb.cogs, 0)],
    ['Laba kotor bulan (penjualan dari harga SO − COGS)', bulat_(lb.labaKotor, 0)],
    ['Catatan', 'Nilai penjualan hanya untuk pengiriman yang merujuk SO (ada harga jual); pengiriman tanpa SO tercantum di kolom kg-nya. COGS belum memuat overhead pabrik selain biaya proses per kg. PPN tidak dihitung.']
  ];

  catatLog_('EKSPOR', bulan, u.nama);
  return {
    bulan: bulan,
    files: [
      { nama: 'ringkasan_' + bulan + '.csv', csv: csv_(['Keterangan', 'Nilai'], ringkasan) },
      { nama: 'pembelian_' + bulan + '.csv', csv: csv_(['Tanggal', 'ID', 'Jenis', 'Supplier', 'No_PO', 'No_Invoice', 'No_Surat_Jalan', 'Kode_Item', 'Nama_Item', 'Qty_Kg', 'Harga_Per_Kg', 'Nilai', 'Status', 'Pencatat', 'Catatan_QC'], beli) },
      { nama: 'penjualan_' + bulan + '.csv', csv: csv_(['Tanggal', 'ID', 'Jenis', 'Customer', 'No_SO', 'No_Surat_Jalan', 'Kode_Item', 'Nama_Item', 'Qty_Kg', 'Harga_Jual_Per_Kg', 'Nilai_Jual', 'HPP_Per_Kg', 'Nilai_HPP', 'Laba_Kotor', 'Status', 'Pencatat'], jual) },
      { nama: 'produksi_' + bulan + '.csv', csv: csv_(['Tanggal', 'Shift', 'ID', 'Operator_Blowing', 'Ambil_Gudang', 'Ambil_Kg', 'Roll_KW_Kg', 'Roll_Super_Kg', 'Roll_Super_Plus_Kg', 'Roll_Kg', 'BS_Blowing_Kg', 'Operator_Cutting', 'Roll_Pakai_Kg', 'Polybag_KW_Kg', 'Polybag_Super_Kg', 'Polybag_Super_Plus_Kg', 'Polybag_Kg', 'BS_Cutting_Kg', 'Nilai_Bahan', 'Biaya_Proses', 'Pencatat', 'Catatan'], prod) },
      { nama: 'rusak_' + bulan + '.csv', csv: csv_(['Tanggal', 'ID', 'Lokasi', 'Kode_Item', 'Nama_Item', 'Qty_Kg', 'Nilai_Kerugian', 'Penyebab', 'Pencatat', 'Disetujui_Oleh'], rusak) },
      { nama: 'daur_ulang_' + bulan + '.csv', csv: csv_(['Tanggal_Kirim', 'Tanggal_Terima', 'ID', 'Vendor_Chassen', 'No_Surat_Jalan', 'Scrap_Kg', 'Hasil_Kg', 'Susut_Kg', 'Susut_Persen', 'Status_Susut', 'Nilai_Scrap', 'Biaya_Jasa', 'HPP_Total', 'HPP_Per_Kg', 'Pengirim', 'Penerima'], daur) },
      { nama: 'nilai_stok_' + bulan + '.csv', csv: csv_(['Kode_Item', 'Nama_Item', 'Kategori', 'Qty_Kg', 'Harga_Rata', 'Nilai'], stokRows) }
    ],
    ringkasan: ringkasan
  };
}

/* =================================================================
   BACKUP OTOMATIS — salinan Sheet tiap hari ke folder Drive "IPC Backup"
   Jalankan pasangBackupHarian() SEKALI dari editor Apps Script (butuh izin pemicu).
   ================================================================= */

var NAMA_FOLDER_BACKUP_ = 'IPC Backup';
var SIMPAN_BACKUP_ = 30;   // salinan terakhir yang disimpan

function folderBackup_() {
  var it = DriveApp.getFoldersByName(NAMA_FOLDER_BACKUP_);
  return it.hasNext() ? it.next() : DriveApp.createFolder(NAMA_FOLDER_BACKUP_);
}

/** Dipanggil pemicu waktu. Salin Sheet database → "IPC Backup yyyy-MM-dd", hapus yang lebih tua dari SIMPAN_BACKUP_ salinan. */
function backupHarian() {
  var ss = ss_(), folder = folderBackup_();
  var nama = 'IPC Backup ' + Utilities.formatDate(new Date(), APP.zona, 'yyyy-MM-dd HH.mm');
  DriveApp.getFileById(ss.getId()).makeCopy(nama, folder);
  var files = [], it = folder.getFiles();
  while (it.hasNext()) { var f = it.next(); if (f.getName().indexOf('IPC Backup ') === 0) files.push(f); }
  files.sort(function (a, b) { return a.getName() < b.getName() ? 1 : -1; });   // terbaru dulu
  for (var i = SIMPAN_BACKUP_; i < files.length; i++) files[i].setTrashed(true);
  try { catatLog_('BACKUP', nama, files.length + ' salinan'); } catch (e) {}
  return nama;
}

/** Pasang pemicu harian jam 02:00 (hapus pemicu lama supaya tidak dobel). Jalankan dari editor. */
function pasangBackupHarian() {
  ScriptApp.getProjectTriggers().forEach(function (t) { if (t.getHandlerFunction() === 'backupHarian') ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger('backupHarian').timeBased().everyDays(1).atHour(2).create();
  var pertama = backupHarian();
  return 'Backup harian terpasang (02:00). Salinan pertama: ' + pertama;
}

/** Info untuk menu Admin: apakah pemicu terpasang, salinan terakhir. */
function statusBackup(ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u) || !bolehModul_(u, MODUL.MANAJEMEN)) throw new Error('Hanya akun dengan akses Manajemen (Manager / Admin).');
  var terpasang = false;
  try { terpasang = ScriptApp.getProjectTriggers().some(function (t) { return t.getHandlerFunction() === 'backupHarian'; }); } catch (e) {}
  var terakhir = '', jumlah = 0;
  try {
    var it = DriveApp.getFoldersByName(NAMA_FOLDER_BACKUP_);
    if (it.hasNext()) {
      var files = it.next().getFiles();
      while (files.hasNext()) { var f = files.next(); if (f.getName().indexOf('IPC Backup ') === 0) { jumlah++; if (f.getName() > terakhir) terakhir = f.getName(); } }
    }
  } catch (e) {}
  return { terpasang: terpasang, terakhir: terakhir, jumlah: jumlah, simpan: SIMPAN_BACKUP_ };
}

/* ==== DaurUlang.gs ==== */
/*************************************************************************
 * IPC — Inventory & Production Control (v9)
 * File 6 : DaurUlang.gs
 *
 * Modul v9: DAUR ULANG SCRAP → BIJI PLASTIK.
 * Pabrik tidak punya mesin chassen sendiri: scrap dikirim ke pabrik lain (vendor),
 * digiling/dichassen, kembali sebagai biji plastik daur ulang (bahan baku) dengan
 * susut + biaya jasa. Dua langkah seperti pekerjaan:
 *   1. mulaiDaurUlang     — scrap keluar gudang (status BERJALAN)
 *   2. selesaikanDaurUlang — biji plastik masuk gudang, susut & HPP dihitung (SELESAI)
 * HPP biji plastik daur ulang = (nilai FIFO scrap + biaya jasa) / kg hasil → masuk mesin FIFO.
 * Biaya jasa / nilai / HPP HANYA untuk Manager / Direktur / Admin (bolehLihatHpp_).
 *************************************************************************/

function standarChassen_() {
  var n = angka_(getSetting_('SUSUT_CHASSEN_PERSEN')), t = angka_(getSetting_('TOLERANSI_CHASSEN_PERSEN'));
  return { normal: getSetting_('SUSUT_CHASSEN_PERSEN') === '' ? DEFAULT_SUSUT_CHASSEN_PERSEN : n,
           toleransi: getSetting_('TOLERANSI_CHASSEN_PERSEN') === '' ? DEFAULT_TOLERANSI_CHASSEN_PERSEN : t };
}

function hitungSusutChassen_(scrapKg, hasilKg) {
  var susut = scrapKg - hasilKg;
  var persen = scrapKg > 0 ? (susut / scrapKg) * 100 : 0;
  var std = standarChassen_(), batas = std.normal + std.toleransi;
  var status = persen < 0 ? 'ANOMALI' : persen > batas ? 'TINGGI' : 'NORMAL';
  return { susut: bulat_(susut, 3), persen: bulat_(persen, 2), status: status, batas: bulat_(batas, 2), standar: bulat_(std.normal, 2) };
}

function cariDaur_(id) {
  var rows = baca_(SHEET.DAUR);
  for (var i = 0; i < rows.length; i++) if (rows[i].ID === id) return rows[i];
  throw new Error('Batch daur ulang tidak ditemukan: ' + id);
}

function detailDaur_(id, jenis, cache) {
  return (cache || baca_(SHEET.DAUR_DETAIL)).filter(function (d) { return d.ID_Daur === id && (!jenis || d.Jenis === jenis); })
    .map(function (d) { return { kode: d.Kode_Item, nama: d.Nama_Item, qty: angka_(d.Qty_Kg) }; });
}

/**
 * p = { vendor, tanggal, noSuratJalan, scrap:[{kode,qty}], catatan, foto, ident }
 * vendor = tempat mesin chassen (dari daftar supplier — bisa ditambah dari form).
 */
function mulaiDaurUlang(p) {
  var u = penggunaSaatIni_(p && p.ident);
  wajibModul_(u, MODUL.GUDANG);
  if (!p || !String(p.vendor || '').trim()) throw new Error('Tempat chassen (vendor) belum dipilih.');
  if (!p.scrap || !p.scrap.length) throw new Error('Scrap yang dikirim belum diisi.');
  /* v13: foto surat jalan tidak lagi wajib saat kirim (surat jalan baru ada SESUDAH disiapkan) — boleh menyusul lewat fotoSj */
  var peta = petaItem_();
  var foto = p.foto ? unggahFoto_(p.foto, 'DAUR-KIRIM') : { url: '', id: '' };
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var now = new Date(), tanggal = tglValid_(p.tanggal);
    var id = buatId_('DUR'), total = 0;
    p.scrap.forEach(function (b) {
      var it = peta[b.kode]; if (!it) throw new Error('Item tidak dikenal: ' + b.kode);
      if (it.kategori !== KATEGORI_ITEM.SCRAP) throw new Error(it.nama + ' bukan scrap — hanya SKU scrap yang bisa dikirim ke chassen.');
      var q = angka_(b.qty); if (q <= 0) throw new Error('Qty harus > 0 (' + it.nama + ')');
      total += q;
      tambah_(SHEET.DAUR_DETAIL, { ID: buatId_('DDT'), ID_Daur: id, Jenis: JENIS_DAUR_DETAIL.SCRAP,
        Kode_Item: it.kode, Nama_Item: it.nama, Qty_Kg: q, Harga_Per_Kg: '', Nilai: '', Waktu: now });
    });
    tambah_(SHEET.DAUR, {
      ID: id, Waktu_Kirim: now, Waktu_Terima: '', Tanggal: tanggal, Tanggal_Terima: '',
      Vendor: String(p.vendor).trim(), No_Surat_Jalan: p.noSuratJalan || '',
      Total_Scrap_Kg: bulat_(total, 3), Total_Hasil_Kg: '', Susut_Kg: '', Susut_Persen: '', Status_Susut: '',
      Nilai_Scrap: '', Biaya_Jasa: '', HPP_Total: '', HPP_Per_Kg: '', Status: STATUS_DAUR.BERJALAN,
      Dicatat_Oleh: penandaPencatat_(u), Nama_Pencatat: u.nama, Diterima_Oleh: '', Nama_Penerima: '',
      Foto_Kirim_URL: foto.url, Foto_Terima_URL: '', Catatan: p.catatan || '', Log_Edit: '', ID_Kiriman: ''
    });
    catatLog_('DAUR_KIRIM', id, p.vendor + ' • ' + bulat_(total, 2) + ' kg scrap');
    return { ok: true, id: id, vendor: p.vendor, totalKg: bulat_(total, 2) };
  } finally { lock.releaseLock(); }
}

/**
 * p = { id, hasil:[{kode,qty}], tanggalTerima, biayaJasa (hanya manager), catatan, foto, ident }
 * hasil = biji plastik daur ulang (SKU bahan baku — bisa ditambah dari form).
 */
function selesaikanDaurUlang(p) {
  var u = penggunaSaatIni_(p && p.ident);
  wajibModul_(u, MODUL.GUDANG);
  if (!p || !p.id) throw new Error('ID batch kosong.');
  if (!p.hasil || !p.hasil.length) throw new Error('Biji plastik yang diterima belum diisi.');
  if (!p.foto) throw new Error('Foto surat jalan dari tempat chassen wajib diunggah.');   // v11.2
  var peta = petaItem_();
  var foto = unggahFoto_(p.foto, 'DAUR-TERIMA');
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var r = cariDaur_(p.id);
    if (r.Status !== STATUS_DAUR.BERJALAN) throw new Error('Batch ini sudah ' + r.Status + '.');
    var now = new Date(), tglTerima = tglValid_(p.tanggalTerima);
    if (tglTerima < String(r.Tanggal)) throw new Error('Tanggal terima tidak boleh sebelum tanggal kirim (' + r.Tanggal + ').');
    var jasa = bolehLihatHpp_(u) ? angka_(p.biayaJasa) : 0;
    if (jasa < 0) throw new Error('Biaya jasa tidak boleh negatif.');
    var hasilKg = 0, baris = [];
    p.hasil.forEach(function (b) {
      var it = peta[b.kode]; if (!it) throw new Error('Item tidak dikenal: ' + b.kode);
      if (it.kategori !== KATEGORI_ITEM.BAHAN_BAKU && it.kategori !== KATEGORI_ITEM.KEDUANYA) throw new Error(it.nama + ' bukan bahan baku — hasil chassen harus dicatat sebagai bahan baku (biji plastik).');
      var q = angka_(b.qty); if (q <= 0) throw new Error('Qty harus > 0 (' + it.nama + ')');
      hasilKg += q; baris.push({ it: it, q: q });
    });
    var scrapKg = angka_(r.Total_Scrap_Kg);
    var h = hitungSusutChassen_(scrapKg, hasilKg);
    /* nilai scrap menurut harga rata-rata (batch ini sudah tercatat sebagai DAUR_KIRIM) */
    var nilaiScrap = 0;
    if (metodeHpp_() !== 'MASTER') { try { nilaiScrap = hitungRata_().nilaiDaur[r.ID] || 0; } catch (e) { nilaiScrap = 0; } }
    var hppTotal = nilaiScrap + jasa, hppPerKg = hasilKg > 0 ? hppTotal / hasilKg : 0;
    baris.forEach(function (b) {
      tambah_(SHEET.DAUR_DETAIL, { ID: buatId_('DDT'), ID_Daur: r.ID, Jenis: JENIS_DAUR_DETAIL.HASIL,
        Kode_Item: b.it.kode, Nama_Item: b.it.nama, Qty_Kg: b.q, Harga_Per_Kg: bulat_(hppPerKg, 2), Nilai: bulat_(hppPerKg * b.q, 0), Waktu: now });
    });
    ubahBaris_(SHEET.DAUR, r._baris, {
      Waktu_Terima: now, Tanggal_Terima: tglTerima, Status: STATUS_DAUR.SELESAI,
      Total_Hasil_Kg: bulat_(hasilKg, 3), Susut_Kg: h.susut, Susut_Persen: h.persen, Status_Susut: h.status,
      Nilai_Scrap: bulat_(nilaiScrap, 0), Biaya_Jasa: bolehLihatHpp_(u) ? bulat_(jasa, 0) : '',
      HPP_Total: bulat_(hppTotal, 0), HPP_Per_Kg: bulat_(hppPerKg, 0),
      Diterima_Oleh: penandaPencatat_(u), Nama_Penerima: u.nama, Foto_Terima_URL: foto.url,
      Catatan: [r.Catatan, p.catatan].filter(String).join(' | ')
    });
    catatLog_('DAUR_TERIMA', r.ID, r.Vendor + ' • ' + bulat_(hasilKg, 2) + ' kg dari ' + bulat_(scrapKg, 2) + ' kg scrap • susut ' + h.persen + '% (' + h.status + ')');
    var out = { ok: true, id: r.ID, vendor: r.Vendor, scrap: bulat_(scrapKg, 2), hasil: bulat_(hasilKg, 2),
                susut: h.susut, persen: h.persen, status: h.status, batas: h.batas, standar: h.standar };
    if (bolehLihatHpp_(u)) out.hpp = { nilaiScrap: bulat_(nilaiScrap, 0), jasa: bulat_(jasa, 0), total: bulat_(hppTotal, 0), perKg: bulat_(hppPerKg, 0) };
    return out;
  } finally { lock.releaseLock(); }
}

function ringkasDaur_(r, lihatHarga, detCache, u) {
  var o = {
    id: r.ID, tanggal: r.Tanggal, tanggalTerima: r.Tanggal_Terima || '', kirim: jam_(r.Waktu_Kirim),
    terima: r.Waktu_Terima ? jam_(r.Waktu_Terima) : '', vendor: r.Vendor, noSuratJalan: r.No_Surat_Jalan || '',
    scrapKg: angka_(r.Total_Scrap_Kg), hasilKg: angka_(r.Total_Hasil_Kg), susut: angka_(r.Susut_Kg), persen: angka_(r.Susut_Persen),
    statusSusut: r.Status_Susut || '', status: r.Status, pencatat: r.Nama_Pencatat, penerima: r.Nama_Penerima || '',
    fotoKirim: r.Foto_Kirim_URL || '', fotoTerima: r.Foto_Terima_URL || '', catatan: r.Catatan || '',
    bolehGantiFoto: !!(u && bolehFoto_(u, SHEET.DAUR, r)),   // v12.7: ganti foto surat jalan chassen
    idKiriman: r.ID_Kiriman || '',                              // v13
    /* log edit: angka jasa disaring untuk staf */
    logEdit: lihatHarga ? (r.Log_Edit || '') : String(r.Log_Edit || '').split('\n').map(function (l) { return l.replace(/;?\s*jasa: [^;\n]*/g, '').replace(/:\s*$/, ': (biaya diubah)'); }).join('\n'),
    scrap: detailDaur_(r.ID, JENIS_DAUR_DETAIL.SCRAP, detCache), hasil: detailDaur_(r.ID, JENIS_DAUR_DETAIL.HASIL, detCache)
  };
  if (r.Status === STATUS_DAUR.BERJALAN) {
    var mulai = new Date(r.Waktu_Kirim);
    o.hariJalan = Math.max(0, Math.round((Date.now() - mulai.getTime()) / 86400000 * 10) / 10);
  }
  if (lihatHarga) o.hpp = { nilaiScrap: angka_(r.Nilai_Scrap), jasa: angka_(r.Biaya_Jasa), total: angka_(r.HPP_Total), perKg: angka_(r.HPP_Per_Kg), jasaKosong: r.Biaya_Jasa === '' };
  return o;
}

/** status: '' = BERJALAN | SELESAI | DIBATALKAN | SEMUA. Harga hanya untuk yang boleh lihat HPP. */
function daftarDaurUlang(ident, status, hari) {
  var u = penggunaSaatIni_(ident), lihat = bolehLihatHpp_(u);
  var batas = new Date(); batas.setDate(batas.getDate() - (hari || 90));
  var det = baca_(SHEET.DAUR_DETAIL);
  return baca_(SHEET.DAUR).filter(function (r) {
    if (!status) return r.Status === STATUS_DAUR.BERJALAN;
    if (status === 'SEMUA') return new Date(r.Waktu_Kirim) >= batas;
    return r.Status === status && new Date(r.Waktu_Kirim) >= batas;
  }).map(function (r) {
    var o = ringkasDaur_(r, lihat, det, u);
    o.bolehUbah = bolehReview_(u) && bolehModul_(u, MODUL.GUDANG);
    o.bolehBatal = bolehModul_(u, MODUL.GUDANG) && (bolehReview_(u) || (r.Status === STATUS_DAUR.BERJALAN && r.Dicatat_Oleh === penandaPencatat_(u))) && r.Status !== STATUS_DAUR.DIBATALKAN;
    o.batas = standarChassen_().normal + standarChassen_().toleransi;
    return o;
  }).reverse().slice(0, 100);
}

function ambilDaurUlang(id, ident) {
  var u = penggunaSaatIni_(ident);
  var r = cariDaur_(id);
  var o = ringkasDaur_(r, bolehLihatHpp_(u), null, u);
  o.bolehUbah = bolehReview_(u) && bolehModul_(u, MODUL.GUDANG);
  o.bolehBatal = bolehModul_(u, MODUL.GUDANG) && (bolehReview_(u) || (r.Status === STATUS_DAUR.BERJALAN && r.Dicatat_Oleh === penandaPencatat_(u))) && r.Status !== STATUS_DAUR.DIBATALKAN;
  o.batas = standarChassen_().normal + standarChassen_().toleransi;
  return o;
}

/** Manager: perubahan = { biayaJasa, vendor, noSuratJalan, catatan }. Biaya jasa diubah → HPP dihitung ulang. */
function ubahDaurUlang(id, perubahan, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u) || !bolehModul_(u, MODUL.GUDANG)) throw new Error('Hanya Manager / Admin dengan akses gudang yang bisa mengubah batch daur ulang.');
  perubahan = perubahan || {};
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var r = cariDaur_(id);
    if (r.Status === STATUS_DAUR.DIBATALKAN) throw new Error('Batch sudah dibatalkan.');
    if (bulanTertutup_(r.Tanggal) || (r.Tanggal_Terima && bulanTertutup_(r.Tanggal_Terima))) throw new Error('Bulan batch ini sudah ditutup — tidak bisa diubah.');
    var ubah = {}, log = [];
    if (perubahan.vendor !== undefined && String(perubahan.vendor).trim() && String(perubahan.vendor).trim() !== String(r.Vendor)) { ubah.Vendor = String(perubahan.vendor).trim(); log.push('vendor: ' + r.Vendor + ' → ' + ubah.Vendor); }
    if (perubahan.noSuratJalan !== undefined && String(perubahan.noSuratJalan) !== String(r.No_Surat_Jalan || '')) { ubah.No_Surat_Jalan = perubahan.noSuratJalan; log.push('surat jalan: ' + (r.No_Surat_Jalan || '—') + ' → ' + (perubahan.noSuratJalan || '—')); }
    if (perubahan.catatan !== undefined && String(perubahan.catatan) !== String(r.Catatan || '')) { ubah.Catatan = perubahan.catatan; log.push('catatan diubah'); }
    if (perubahan.biayaJasa !== undefined && perubahan.biayaJasa !== null && String(perubahan.biayaJasa) !== '') {
      var jasa = angka_(perubahan.biayaJasa); if (jasa < 0) throw new Error('Biaya jasa tidak boleh negatif.');
      if (jasa !== angka_(r.Biaya_Jasa) || r.Biaya_Jasa === '') {
        ubah.Biaya_Jasa = bulat_(jasa, 0); log.push('jasa: ' + (r.Biaya_Jasa === '' ? '—' : angka_(r.Biaya_Jasa)) + ' → ' + bulat_(jasa, 0));
        if (r.Status === STATUS_DAUR.SELESAI) {
          var hasil = angka_(r.Total_Hasil_Kg), hppT = angka_(r.Nilai_Scrap) + jasa, hpk = hasil > 0 ? hppT / hasil : 0;
          ubah.HPP_Total = bulat_(hppT, 0); ubah.HPP_Per_Kg = bulat_(hpk, 0);
          baca_(SHEET.DAUR_DETAIL).forEach(function (d) { if (d.ID_Daur === id && d.Jenis === JENIS_DAUR_DETAIL.HASIL) ubahBaris_(SHEET.DAUR_DETAIL, d._baris, { Harga_Per_Kg: bulat_(hpk, 2), Nilai: bulat_(hpk * angka_(d.Qty_Kg), 0) }); });
        }
      }
    }
    if (!log.length) return { ok: true, berubah: false };
    var stempel = Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': ' + log.join('; ');
    ubah.Log_Edit = [r.Log_Edit, stempel].filter(String).join('\n');
    ubahBaris_(SHEET.DAUR, r._baris, ubah);
    catatLog_('DAUR_UBAH', id, log.join('; '));
    return { ok: true, berubah: true, log: log, hppPerKg: ubah.HPP_Per_Kg };
  } finally { lock.releaseLock(); }
}

/** Batal: manager kapan saja; staf hanya batch sendiri yang masih BERJALAN. Stok scrap kembali (batch tidak dihitung). */
function batalkanDaurUlang(id, alasan, ident) {
  var u = penggunaSaatIni_(ident);
  wajibModul_(u, MODUL.GUDANG);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var r = cariDaur_(id);
    if (r.Status === STATUS_DAUR.DIBATALKAN) throw new Error('Batch sudah dibatalkan.');
    alasan = alasanWajib_(alasan);
    if (bulanTertutup_(r.Tanggal) || (r.Tanggal_Terima && bulanTertutup_(r.Tanggal_Terima))) throw new Error('Bulan batch ini sudah ditutup — tidak bisa dibatalkan.');
    if (!bolehReview_(u)) {
      if (r.Dicatat_Oleh !== penandaPencatat_(u)) throw new Error('Hanya batch yang kamu catat sendiri yang bisa dibatalkan.');
      if (r.Status !== STATUS_DAUR.BERJALAN) throw new Error('Batch sudah selesai — minta manager untuk membatalkan.');
    }
    var stempel = Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': dibatalkan' + (alasan ? ' — ' + alasan : '');
    ubahBaris_(SHEET.DAUR, r._baris, { Status: STATUS_DAUR.DIBATALKAN, Log_Edit: [r.Log_Edit, stempel].filter(String).join('\n') });
    catatLog_('DAUR_BATAL', id, alasan || '');
    return { ok: true, status: STATUS_DAUR.DIBATALKAN };
  } finally { lock.releaseLock(); }
}

/** Laporan daur ulang N hari terakhir (batch SELESAI): total, per vendor, detail. Harga hanya untuk manager. */
function laporanDaurUlang(hari, ident) {
  var u = penggunaSaatIni_(ident), lihat = bolehLihatHpp_(u);
  hari = hari || 90;
  var batas = new Date(); batas.setDate(batas.getDate() - hari);
  var det = baca_(SHEET.DAUR_DETAIL);
  var rows = baca_(SHEET.DAUR).filter(function (r) { return r.Status === STATUS_DAUR.SELESAI && r.Waktu_Terima && new Date(r.Waktu_Terima) >= batas; });
  var berjalan = baca_(SHEET.DAUR).filter(function (r) { return r.Status === STATUS_DAUR.BERJALAN; });
  var tot = { batch: rows.length, scrap: 0, hasil: 0, susut: 0, tinggi: 0, jasa: 0, nilaiScrap: 0, hppTotal: 0, berjalan: berjalan.length,
              scrapBerjalan: berjalan.reduce(function (a, r) { return a + angka_(r.Total_Scrap_Kg); }, 0) };
  var perVendor = {};
  rows.forEach(function (r) {
    tot.scrap += angka_(r.Total_Scrap_Kg); tot.hasil += angka_(r.Total_Hasil_Kg); tot.susut += angka_(r.Susut_Kg);
    if (r.Status_Susut && r.Status_Susut !== 'NORMAL') tot.tinggi++;
    tot.jasa += angka_(r.Biaya_Jasa); tot.nilaiScrap += angka_(r.Nilai_Scrap); tot.hppTotal += angka_(r.HPP_Total);
    var v = r.Vendor || '(tanpa vendor)';
    if (!perVendor[v]) perVendor[v] = { vendor: v, batch: 0, scrap: 0, hasil: 0, susut: 0, jasa: 0, tinggi: 0 };
    var x = perVendor[v]; x.batch++; x.scrap += angka_(r.Total_Scrap_Kg); x.hasil += angka_(r.Total_Hasil_Kg); x.susut += angka_(r.Susut_Kg); x.jasa += angka_(r.Biaya_Jasa);
    if (r.Status_Susut && r.Status_Susut !== 'NORMAL') x.tinggi++;
  });
  var std = standarChassen_();
  var out = {
    hari: hari, standar: std.normal, toleransi: std.toleransi, batas: bulat_(std.normal + std.toleransi, 2),
    total: { batch: tot.batch, berjalan: tot.berjalan, scrapBerjalan: bulat_(tot.scrapBerjalan, 2), scrap: bulat_(tot.scrap, 2), hasil: bulat_(tot.hasil, 2), susut: bulat_(tot.susut, 2),
             persen: tot.scrap > 0 ? bulat_(tot.susut / tot.scrap * 100, 2) : 0, tinggi: tot.tinggi },
    perVendor: Object.keys(perVendor).map(function (k) {
      var x = perVendor[k]; var o = { vendor: x.vendor, batch: x.batch, scrap: bulat_(x.scrap, 2), hasil: bulat_(x.hasil, 2), susut: bulat_(x.susut, 2),
        persen: x.scrap > 0 ? bulat_(x.susut / x.scrap * 100, 2) : 0, tinggi: x.tinggi };
      if (lihat) { o.jasa = bulat_(x.jasa, 0); o.jasaPerKg = x.hasil > 0 ? bulat_(x.jasa / x.hasil, 0) : 0; }
      return o;
    }).sort(function (a, b) { return b.scrap - a.scrap; }),
    detail: rows.map(function (r) { return ringkasDaur_(r, lihat, det); }).reverse().slice(0, 100)
  };
  if (lihat) out.total.jasa = bulat_(tot.jasa, 0), out.total.nilaiScrap = bulat_(tot.nilaiScrap, 0), out.total.hppTotal = bulat_(tot.hppTotal, 0),
             out.total.hppPerKg = tot.hasil > 0 ? bulat_(tot.hppTotal / tot.hasil, 0) : 0;
  return out;
}

/* ==== Produksi.gs ==== */
/**********************************************************************
 * IPC — Inventory & Production Control (v10.1)
 * File 7 : Produksi.gs — laporan shift (blowing + cutting) & opname produksi
 *
 * Alur produksi Mike:
 *   2 shift × 12 jam (08.00–20.00, 20.00–08.00). Satu laporan per shift, dua mesin, operator TERPISAH:
 *   BLOWING : operator blowing mengambil biji plastik dari gudang → roll per kualitas + BS per kualitas
 *   CUTTING : operator cutting mengambil roll (dari tumpukan — boleh dari shift mana pun) → polybag per kualitas + BS
 * Laporan ini HANYA untuk mencatat: siapa mengerjakan apa & berapa, biji plastik yang keluar gudang, BS.
 * Tidak ada hubungan otomatis antar mesin dan tidak ada susut per shift — roll jadi dan roll dipakai
 * masing-masing ditotal; sisanya dihitung di opname produksi akhir bulan (rekonsiliasi).
 **********************************************************************/

/** v13.3 (Max 13 Nov 2026): semua BS dicampur lalu didaur ulang jadi biji KW → boleh SATU SKU BS untuk semua kualitas.
    BS umum = scrap aktif TANPA kualitas; utamakan kode SCR-BS, selain itu hanya kalau cuma ada satu calon. null = tidak ada. */
function bsUmum_() {
  var c = baca_(SHEET.ITEM).filter(function (r) {
    return r.Kode_Item && String(r.Aktif).toUpperCase() !== 'TIDAK' && r.Kategori === KATEGORI_ITEM.SCRAP && !String(r.Kualitas || '').trim();
  });
  var it = c.filter(function (r) { return String(r.Kode_Item).toUpperCase() === 'SCR-BS'; })[0] || (c.length === 1 ? c[0] : null);
  return it ? { kode: it.Kode_Item, nama: it.Nama_Item } : null;
}

/** Peta kualitas → SKU biji plastik / roll / polybag / BS (dari Master_Item.Kualitas + Kategori).
    Kualitas yang tidak punya SKU BS sendiri memakai BS umum (`bsUmum: true`). */
function petaKualitas_() {
  var per = {};
  baca_(SHEET.ITEM).forEach(function (r) {
    if (!r.Kode_Item || String(r.Aktif).toUpperCase() === 'TIDAK') return;
    var q = String(r.Kualitas || '').trim(); if (!q) return;
    if (!per[q]) per[q] = { kualitas: q, nama: NAMA_KUALITAS[q] || q, biji: null, roll: null, jadi: null, bs: null };
    var it = { kode: r.Kode_Item, nama: r.Nama_Item };
    if (r.Kategori === KATEGORI_ITEM.ROLL) per[q].roll = per[q].roll || it;
    else if (r.Kategori === KATEGORI_ITEM.BARANG_JADI || r.Kategori === KATEGORI_ITEM.KEDUANYA) per[q].jadi = per[q].jadi || it;
    else if (r.Kategori === KATEGORI_ITEM.SCRAP) per[q].bs = per[q].bs || it;
    else if (r.Kategori === KATEGORI_ITEM.BAHAN_BAKU) per[q].biji = per[q].biji || it;
  });
  var umum = bsUmum_();
  if (umum) Object.keys(per).forEach(function (k) { if (!per[k].bs) { per[k].bs = umum; per[k].bsUmum = true; } });
  var urut = [KUALITAS.KW, KUALITAS.SUPER, KUALITAS.SUPER_PLUS];
  return Object.keys(per).sort(function (a, b) {
    var ia = urut.indexOf(a), ib = urut.indexOf(b);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || a.localeCompare(b);
  }).map(function (k) { return per[k]; });
}

/** Nama operator yang pernah dipakai (per mesin) + pengguna aktif — untuk search bar operator. */
function daftarOperator_() {
  var ada = { BLOWING: {}, CUTTING: {} }, out = { BLOWING: [], CUTTING: [] };
  function tambah(m, n) { n = String(n || '').trim(); if (!n) return; var k = n.toLowerCase(); if (ada[m][k]) return; ada[m][k] = true; out[m].push(n); }
  baca_(SHEET.SHIFT).forEach(function (r) {
    String(r.Operator_Blowing || '').split(',').forEach(function (n) { tambah('BLOWING', n); });
    String(r.Operator_Cutting || '').split(',').forEach(function (n) { tambah('CUTTING', n); });
  });
  baca_(SHEET.PENGGUNA).forEach(function (r) { if (String(r.Aktif).toUpperCase() !== 'TIDAK') { tambah('BLOWING', r.Nama); tambah('CUTTING', r.Nama); } });
  out.BLOWING.sort(function (a, b) { return a.localeCompare(b); }); out.CUTTING.sort(function (a, b) { return a.localeCompare(b); });
  return out;
}

/** Untuk form laporan shift: kualitas + SKU-nya, bahan baku, operator per mesin, shift + jam. */
function konfigurasiShift(ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehShift_(u)) throw new Error('Laporan shift hanya diisi Manager / Admin.');
  var kualitas = petaKualitas_();
  var kurang = [];
  kualitas.forEach(function (q) {
    if (!q.roll) kurang.push('roll ' + q.nama);
    if (!q.jadi) kurang.push('polybag ' + q.nama);
    if (!q.bs) kurang.push('BS ' + q.nama);
  });
  var bahan = baca_(SHEET.ITEM).filter(function (r) {
    return r.Kode_Item && String(r.Aktif).toUpperCase() !== 'TIDAK' && (r.Kategori === KATEGORI_ITEM.BAHAN_BAKU || r.Kategori === KATEGORI_ITEM.KEDUANYA);
  }).map(function (r) { return { kode: r.Kode_Item, nama: r.Nama_Item, kualitas: r.Kualitas || '' }; });
  var umum = bsUmum_();
  return { kualitas: kualitas, kurang: kurang, bahan: bahan, operator: daftarOperator_(), shift: DAFTAR_SHIFT, jamShift: JAM_SHIFT, hariIni: tglStr_(new Date()), bsUmum: umum ? umum.kode : '' };
}

function bolehShift_(u) { return bolehReview_(u) && bolehModul_(u, MODUL.PRODUKSI); }
function bolehOpnameProd_(u) { return bolehReview_(u) && (bolehModul_(u, MODUL.PRODUKSI) || bolehModul_(u, MODUL.MANAJEMEN)); }

/**
 * p = { tanggal, shift,
 *       blowing: { operator:[…]|'a, b', ambil:[{kode,qty}], hasil:[{kualitas,qty}], bs:[{kualitas,qty}] } | null (mesin tidak jalan),
 *       cutting: { operator:[…], rollPakai:[{kualitas,qty}], hasil:[{kualitas,qty}], bs:[{kualitas,qty}] } | null,
 *       catatan, foto, timpa }
 */
function simpanLaporanShift(p, ident) {
  var u = penggunaSaatIni_(ident || (p && p.ident));
  if (!bolehShift_(u)) throw new Error('Laporan shift hanya diisi Manager / Admin.');
  var d = susunShift_(p);
  var foto = p.foto ? unggahFoto_(p.foto, 'SHIFT') : { url: '', id: '' };
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var now = new Date(), id = buatId_('SHF');
    if (bulanTertutup_(d.tanggal)) throw new Error('Bulan ' + d.tanggal.slice(0, 7) + ' sudah ditutup — tidak bisa tambah laporan.');
    var dobel = baca_(SHEET.SHIFT).filter(function (r) {
      return r.Status !== STATUS_SHIFT.DIBATALKAN && String(r.Tanggal) === d.tanggal && String(r.Shift) === d.shift;
    });
    if (dobel.length && !p.timpa) throw new Error('Laporan shift ' + d.shift + ' tanggal ' + d.tanggal + ' sudah ada (' + dobel[0].ID + '). Buka laporan itu untuk mengubahnya.');
    tulisDetailShift_(id, d, now);
    tambah_(SHEET.SHIFT, kolomShift_(d, {
      ID: id, Waktu: now, Dicatat_Oleh: penandaPencatat_(u), Nama_Pencatat: u.nama, Foto_URL: foto.url,
      Catatan: p.catatan || '', Log_Edit: '', Status: STATUS_SHIFT.AKTIF
    }));
    catatLog_('SHIFT_SIMPAN', id, 'S' + d.shift + ' ' + d.tanggal + ' • blowing: ' + (d.blowing.operator || '—') + ' roll ' + bulat_(d.blowing.totalHasil, 1) + ' kg • cutting: ' + (d.cutting.operator || '—') + ' polybag ' + bulat_(d.cutting.totalHasil, 1) + ' kg • BS ' + bulat_(d.blowing.totalBs + d.cutting.totalBs, 1) + ' kg');
    return ringkasShift_(cariEntri_(SHEET.SHIFT, id), u);
  } finally { lock.releaseLock(); }
}

function kolomShift_(d, ekstra) {
  var o = {
    Tanggal: d.tanggal, Shift: d.shift, Operator_Blowing: d.blowing.operator, Operator_Cutting: d.cutting.operator,
    Total_Ambil_Kg: bulat_(d.blowing.totalAmbil, 3), Total_Roll_Kg: bulat_(d.blowing.totalHasil, 3), Total_BS_Blowing_Kg: bulat_(d.blowing.totalBs, 3),
    Total_Roll_Pakai_Kg: bulat_(d.cutting.totalRoll, 3), Total_Polybag_Kg: bulat_(d.cutting.totalHasil, 3), Total_BS_Cutting_Kg: bulat_(d.cutting.totalBs, 3)
  };
  Object.keys(ekstra || {}).forEach(function (k) { o[k] = ekstra[k]; });
  return o;
}

function operatorStr_(v) {
  var op = Array.isArray(v) ? v : String(v || '').split(',');
  return op.map(function (s) { return String(s || '').replace(/\s+/g, ' ').trim(); }).filter(String).join(', ');
}

/** Validasi + normalisasi isi laporan (dipakai simpan & ubah). Mesin yang tidak jalan = null / kosong. */
function susunShift_(p) {
  p = p || {};
  var tanggal = tglValid_(p.tanggal);
  var shift = String(p.shift || '').trim();
  if (DAFTAR_SHIFT.indexOf(shift) < 0) throw new Error('Shift harus 1 atau 2.');
  var peta = petaItem_(), kual = {}, umum = bsUmum_();
  petaKualitas_().forEach(function (q) { kual[q.kualitas] = q; });
  /* bolehUmum (baris BS): kualitas kosong = BS umum; baris yang memakai BS umum disimpan tanpa kualitas dan digabung jadi satu */
  function perKualitas(list, ambilSku, label, bolehUmum) {
    var out = [], idx = {}, total = 0;
    (list || []).forEach(function (h) {
      var q = angka_(h.qty); if (q <= 0) return;
      var it, kq;
      if (bolehUmum && !String(h.kualitas || '').trim()) {
        if (!umum) throw new Error('SKU BS umum belum ada di Master_Item — isi BS per kualitas.');
        it = umum; kq = '';
      } else {
        var k = kual[h.kualitas]; if (!k) throw new Error('Kualitas tidak dikenal: ' + h.kualitas);
        it = ambilSku(k);
        if (!it) throw new Error('SKU ' + label + ' untuk kualitas ' + k.nama + ' belum ada di Master_Item.');
        kq = (bolehUmum && umum && it.kode === umum.kode) ? '' : k.kualitas;
      }
      var kunci = it.kode + '|' + kq;
      if (idx[kunci] !== undefined) out[idx[kunci]].qty += q;
      else { idx[kunci] = out.length; out.push({ kode: it.kode, nama: it.nama, kualitas: kq, qty: q }); }
      total += q;
    });
    return { list: out, total: total };
  }
  var kosong = { operator: '', ambil: [], hasil: [], bs: [], roll: [], totalAmbil: 0, totalHasil: 0, totalBs: 0, totalRoll: 0, aktif: false };

  /* ---- BLOWING ---- */
  var b = p.blowing, blowing = JSON.parse(JSON.stringify(kosong));
  if (b && (operatorStr_(b.operator) || (b.ambil || []).length || (b.hasil || []).length || (b.bs || []).length)) {
    blowing.aktif = true;
    blowing.operator = operatorStr_(b.operator);
    if (!blowing.operator) throw new Error('Operator blowing belum diisi.');
    (b.ambil || []).forEach(function (x) {
      var q = angka_(x.qty); if (q <= 0) return;
      var it = peta[x.kode]; if (!it) throw new Error('Bahan baku tidak dikenal: ' + x.kode);
      if (it.kategori !== KATEGORI_ITEM.BAHAN_BAKU && it.kategori !== KATEGORI_ITEM.KEDUANYA) throw new Error(it.nama + ' bukan bahan baku.');
      blowing.ambil.push({ kode: it.kode, nama: it.nama, kualitas: it.kualitas || '', qty: q }); blowing.totalAmbil += q;
    });
    var hb = perKualitas(b.hasil, function (k) { return k.roll; }, 'roll'); blowing.hasil = hb.list; blowing.totalHasil = hb.total;
    var bb = perKualitas(b.bs, function (k) { return k.bs; }, 'BS', true); blowing.bs = bb.list; blowing.totalBs = bb.total;
    if (!blowing.ambil.length && !blowing.hasil.length && !blowing.bs.length) throw new Error('Blowing: isi biji plastik yang diambil dan/atau roll jadi.');
  }

  /* ---- CUTTING ---- */
  var c = p.cutting, cutting = JSON.parse(JSON.stringify(kosong));
  if (c && (operatorStr_(c.operator) || (c.rollPakai || []).length || (c.hasil || []).length || (c.bs || []).length)) {
    cutting.aktif = true;
    cutting.operator = operatorStr_(c.operator);
    if (!cutting.operator) throw new Error('Operator cutting belum diisi.');
    var rc = perKualitas(c.rollPakai, function (k) { return k.roll; }, 'roll'); cutting.roll = rc.list; cutting.totalRoll = rc.total;
    var hc = perKualitas(c.hasil, function (k) { return k.jadi; }, 'polybag'); cutting.hasil = hc.list; cutting.totalHasil = hc.total;
    var bc = perKualitas(c.bs, function (k) { return k.bs; }, 'BS', true); cutting.bs = bc.list; cutting.totalBs = bc.total;
    if (!cutting.roll.length && !cutting.hasil.length && !cutting.bs.length) throw new Error('Cutting: isi roll yang diambil dan/atau polybag jadi.');
  }
  if (!blowing.aktif && !cutting.aktif) throw new Error('Isi minimal satu mesin (blowing atau cutting).');
  return { tanggal: tanggal, shift: shift, blowing: blowing, cutting: cutting };
}

function tulisDetailShift_(id, d, now) {
  function tulis(mesin, list, jenis) {
    list.forEach(function (x) {
      tambah_(SHEET.SHIFT_DETAIL, { ID: buatId_('SDT'), ID_Shift: id, Mesin: mesin, Jenis: jenis, Kode_Item: x.kode, Nama_Item: x.nama, Kualitas: x.kualitas, Qty_Kg: bulat_(x.qty, 3), Waktu: now });
    });
  }
  tulis(MESIN.BLOWING, d.blowing.ambil, JENIS_SHIFT.AMBIL); tulis(MESIN.BLOWING, d.blowing.hasil, JENIS_SHIFT.HASIL); tulis(MESIN.BLOWING, d.blowing.bs, JENIS_SHIFT.BS);
  tulis(MESIN.CUTTING, d.cutting.roll, JENIS_SHIFT.PAKAI_ROLL); tulis(MESIN.CUTTING, d.cutting.hasil, JENIS_SHIFT.HASIL); tulis(MESIN.CUTTING, d.cutting.bs, JENIS_SHIFT.BS);
}

function pecahOperator_(s) { return String(s || '').split(',').map(function (x) { return x.trim(); }).filter(String); }

function ringkasShift_(r, u, detCache) {
  var det = (detCache || baca_(SHEET.SHIFT_DETAIL)).filter(function (d) { return d.ID_Shift === r.ID; });
  function ambil(mesin, jenis) {
    return det.filter(function (d) { return d.Mesin === mesin && d.Jenis === jenis; })
      .map(function (d) { return { kode: d.Kode_Item, nama: d.Nama_Item, kualitas: d.Kualitas || '', qty: angka_(d.Qty_Kg) }; });
  }
  var ambilKg = angka_(r.Total_Ambil_Kg), rollKg = angka_(r.Total_Roll_Kg), bsB = angka_(r.Total_BS_Blowing_Kg);
  var rollPakai = angka_(r.Total_Roll_Pakai_Kg), pbKg = angka_(r.Total_Polybag_Kg), bsC = angka_(r.Total_BS_Cutting_Kg);
  return {
    id: r.ID, waktu: jam_(r.Waktu), tanggal: r.Tanggal, shift: String(r.Shift), jam: JAM_SHIFT[String(r.Shift)] || '',
    blowing: { aktif: !!(r.Operator_Blowing || ambilKg || rollKg || bsB), operator: pecahOperator_(r.Operator_Blowing),
               ambil: ambil(MESIN.BLOWING, JENIS_SHIFT.AMBIL), hasil: ambil(MESIN.BLOWING, JENIS_SHIFT.HASIL), bs: ambil(MESIN.BLOWING, JENIS_SHIFT.BS),
               totalAmbil: ambilKg, totalHasil: rollKg, totalBs: bsB, persenBs: ambilKg > 0 ? bulat_(bsB / ambilKg * 100, 2) : 0 },
    cutting: { aktif: !!(r.Operator_Cutting || rollPakai || pbKg || bsC), operator: pecahOperator_(r.Operator_Cutting),
               rollPakai: ambil(MESIN.CUTTING, JENIS_SHIFT.PAKAI_ROLL), hasil: ambil(MESIN.CUTTING, JENIS_SHIFT.HASIL), bs: ambil(MESIN.CUTTING, JENIS_SHIFT.BS),
               totalRoll: rollPakai, totalHasil: pbKg, totalBs: bsC, persenBs: rollPakai > 0 ? bulat_(bsC / rollPakai * 100, 2) : 0 },
    totalBs: bulat_(bsB + bsC, 3),
    pencatat: r.Nama_Pencatat, foto: r.Foto_URL || '', catatan: r.Catatan || '', logEdit: r.Log_Edit || '', status: r.Status,
    bolehEdit: !!u && bolehShift_(u) && r.Status !== STATUS_SHIFT.DIBATALKAN && !bulanTertutup_(r.Tanggal),
    bolehFoto: !r.Foto_URL && bolehFoto_(u, SHEET.SHIFT, r), bolehGanti: !!r.Foto_URL && bolehFoto_(u, SHEET.SHIFT, r)
  };
}

/** Daftar laporan shift N hari terakhir / satu tanggal (semua peran boleh lihat — tidak ada harga di sini). */
function daftarLaporanShift(ident, hari, tanggal) {
  var u = penggunaSaatIni_(ident);
  var batas = new Date(); batas.setDate(batas.getDate() - (hari || 14));
  var batasStr = tglStr_(batas), det = baca_(SHEET.SHIFT_DETAIL);
  return baca_(SHEET.SHIFT).filter(function (r) {
    if (r.Status === STATUS_SHIFT.DIBATALKAN) return false;
    if (tanggal) return String(r.Tanggal) === String(tanggal);
    return String(r.Tanggal) >= batasStr;
  }).map(function (r) { return ringkasShift_(r, u, det); })
    .sort(function (a, b) { return (b.tanggal + b.shift).localeCompare(a.tanggal + a.shift); });
}

function ambilLaporanShift(id, ident) {
  var u = penggunaSaatIni_(ident);
  return ringkasShift_(cariEntri_(SHEET.SHIFT, id), u);
}

/** Ganti isi laporan (detail lama dihapus, ditulis ulang). Manager / Admin. p = payload lengkap seperti simpan (bagian yang tidak dikirim = tidak berubah). */
function ubahLaporanShift(id, p, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehShift_(u)) throw new Error('Hanya Manager / Admin.');
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var r = cariEntri_(SHEET.SHIFT, id);
    if (r.Status === STATUS_SHIFT.DIBATALKAN) throw new Error('Laporan sudah dibatalkan.');
    if (bulanTertutup_(r.Tanggal)) throw new Error('Bulan ' + String(r.Tanggal).slice(0, 7) + ' sudah ditutup — laporan tidak bisa diubah.');
    p = p || {};
    var lama = ringkasShift_(r, u);
    var gab = { tanggal: p.tanggal || r.Tanggal, shift: p.shift || r.Shift,
                blowing: p.blowing !== undefined ? p.blowing : { operator: lama.blowing.operator, ambil: lama.blowing.ambil, hasil: lama.blowing.hasil, bs: lama.blowing.bs },
                cutting: p.cutting !== undefined ? p.cutting : { operator: lama.cutting.operator, rollPakai: lama.cutting.rollPakai, hasil: lama.cutting.hasil, bs: lama.cutting.bs } };
    var d = susunShift_(gab);
    if (bulanTertutup_(d.tanggal)) throw new Error('Bulan ' + d.tanggal.slice(0, 7) + ' sudah ditutup.');
    var dobel = baca_(SHEET.SHIFT).filter(function (x) { return x.ID !== id && x.Status !== STATUS_SHIFT.DIBATALKAN && String(x.Tanggal) === d.tanggal && String(x.Shift) === d.shift; });
    if (dobel.length) throw new Error('Laporan shift ' + d.shift + ' tanggal ' + d.tanggal + ' sudah ada (' + dobel[0].ID + ').');
    var sh = sheet_(SHEET.SHIFT_DETAIL);
    baca_(SHEET.SHIFT_DETAIL).filter(function (x) { return x.ID_Shift === id; }).map(function (x) { return x._baris; })
      .sort(function (a, b) { return b - a; }).forEach(function (baris) { sh.deleteRow(baris); });
    lupakanMemo_(SHEET.SHIFT_DETAIL);
    var now = new Date();
    tulisDetailShift_(id, d, now);
    var log = [];
    if (String(r.Tanggal) !== d.tanggal) log.push('tanggal ' + r.Tanggal + ' → ' + d.tanggal);
    if (String(r.Shift) !== d.shift) log.push('shift ' + r.Shift + ' → ' + d.shift);
    if (r.Operator_Blowing !== d.blowing.operator) log.push('operator blowing: ' + (d.blowing.operator || '—'));
    if (r.Operator_Cutting !== d.cutting.operator) log.push('operator cutting: ' + (d.cutting.operator || '—'));
    [['Total_Ambil_Kg', d.blowing.totalAmbil, 'ambil'], ['Total_Roll_Kg', d.blowing.totalHasil, 'roll jadi'], ['Total_BS_Blowing_Kg', d.blowing.totalBs, 'BS blowing'],
     ['Total_Roll_Pakai_Kg', d.cutting.totalRoll, 'roll dipakai'], ['Total_Polybag_Kg', d.cutting.totalHasil, 'polybag'], ['Total_BS_Cutting_Kg', d.cutting.totalBs, 'BS cutting']].forEach(function (k) {
      if (angka_(r[k[0]]) !== bulat_(k[1], 3)) log.push(k[2] + ' ' + angka_(r[k[0]]) + ' → ' + bulat_(k[1], 2) + ' kg');
    });
    if (!log.length) log.push('rincian diubah');
    var stempel = Utilities.formatDate(now, APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': ' + log.join('; ');
    ubahBaris_(SHEET.SHIFT, r._baris, kolomShift_(d, { Catatan: p.catatan !== undefined ? p.catatan : r.Catatan, Log_Edit: [r.Log_Edit, stempel].filter(String).join('\n') }));
    catatLog_('SHIFT_UBAH', id, log.join('; '));
    return { ok: true, log: log, laporan: ringkasShift_(cariEntri_(SHEET.SHIFT, id), u) };
  } finally { lock.releaseLock(); }
}

function batalkanLaporanShift(id, alasan, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehShift_(u)) throw new Error('Hanya Manager / Admin.');
  alasan = alasanWajib_(alasan);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var r = cariEntri_(SHEET.SHIFT, id);
    if (r.Status === STATUS_SHIFT.DIBATALKAN) throw new Error('Laporan sudah dibatalkan.');
    if (bulanTertutup_(r.Tanggal)) throw new Error('Bulan ' + String(r.Tanggal).slice(0, 7) + ' sudah ditutup.');
    var stempel = Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': dibatalkan' + (alasan ? ' — ' + alasan : '');
    ubahBaris_(SHEET.SHIFT, r._baris, { Status: STATUS_SHIFT.DIBATALKAN, Log_Edit: [r.Log_Edit, stempel].filter(String).join('\n') });
    catatLog_('SHIFT_BATAL', id, alasan || '');
    return { ok: true };
  } finally { lock.releaseLock(); }
}

/** Laporan shift yang dihitung di stok (AKTIF) — peta id → baris. */
function shiftAktif_() {
  var aktif = {};
  baca_(SHEET.SHIFT).forEach(function (r) { if (r.Status !== STATUS_SHIFT.DIBATALKAN) aktif[r.ID] = r; });
  return aktif;
}

/**
 * Laporan produksi bulan 'YYYY-MM' (default bulan ini): total, per mesin, per operator (per mesin), per kualitas, per hari.
 * Tidak ada harga → semua peran boleh.
 */
function laporanProduksi(bulan, ident) {
  penggunaSaatIni_(ident);
  bulan = /^\d{4}-\d{2}$/.test(String(bulan || '')) ? String(bulan) : tglStr_(new Date()).slice(0, 7);
  var aktif = shiftAktif_(), det = baca_(SHEET.SHIFT_DETAIL);
  var perOperator = {}, perKualitas = {}, perHari = {};
  var tot = { shift: 0, ambil: 0, roll: 0, rollPakai: 0, jadi: 0, bsBlowing: 0, bsCutting: 0, bs: 0 };
  var pm = { BLOWING: { mesin: MESIN.BLOWING, shift: 0, masuk: 0, hasil: 0, bs: 0 }, CUTTING: { mesin: MESIN.CUTTING, shift: 0, masuk: 0, hasil: 0, bs: 0 } };
  function sel(m, k, init) { if (!m[k]) m[k] = init(); return m[k]; }
  Object.keys(aktif).forEach(function (id) {
    var r = aktif[id];
    if (!dalamBulan_(r.Tanggal, bulan)) return;
    tot.shift++;
    var ambil = angka_(r.Total_Ambil_Kg), roll = angka_(r.Total_Roll_Kg), bsB = angka_(r.Total_BS_Blowing_Kg);
    var rp = angka_(r.Total_Roll_Pakai_Kg), jadi = angka_(r.Total_Polybag_Kg), bsC = angka_(r.Total_BS_Cutting_Kg);
    tot.ambil += ambil; tot.roll += roll; tot.rollPakai += rp; tot.jadi += jadi; tot.bsBlowing += bsB; tot.bsCutting += bsC; tot.bs += bsB + bsC;
    if (r.Operator_Blowing || ambil || roll) { pm.BLOWING.shift++; pm.BLOWING.masuk += ambil; pm.BLOWING.hasil += roll; pm.BLOWING.bs += bsB; }
    if (r.Operator_Cutting || rp || jadi) { pm.CUTTING.shift++; pm.CUTTING.masuk += rp; pm.CUTTING.hasil += jadi; pm.CUTTING.bs += bsC; }
    var ph = sel(perHari, r.Tanggal, function () { return { tanggal: r.Tanggal, shift: 0, ambil: 0, roll: 0, rollPakai: 0, jadi: 0, bs: 0 }; });
    ph.shift++; ph.ambil += ambil; ph.roll += roll; ph.rollPakai += rp; ph.jadi += jadi; ph.bs += bsB + bsC;
    pecahOperator_(r.Operator_Blowing).forEach(function (op) {
      var po = sel(perOperator, op + '|BLOWING', function () { return { operator: op, mesin: MESIN.BLOWING, shift: 0, masuk: 0, hasil: 0, bs: 0 }; });
      po.shift++; po.masuk += ambil; po.hasil += roll; po.bs += bsB;
    });
    pecahOperator_(r.Operator_Cutting).forEach(function (op) {
      var po = sel(perOperator, op + '|CUTTING', function () { return { operator: op, mesin: MESIN.CUTTING, shift: 0, masuk: 0, hasil: 0, bs: 0 }; });
      po.shift++; po.masuk += rp; po.hasil += jadi; po.bs += bsC;
    });
  });
  det.forEach(function (d) {
    var r = aktif[d.ID_Shift]; if (!r || !dalamBulan_(r.Tanggal, bulan)) return;
    if (d.Jenis === JENIS_SHIFT.BS && !d.Kualitas) return;   // v13.3: BS umum tidak per kualitas (tetap di total & per mesin)
    var q = d.Kualitas || '(tanpa kualitas)';
    var pk = sel(perKualitas, q, function () { return { kualitas: q, nama: NAMA_KUALITAS[q] || q, ambil: 0, roll: 0, rollPakai: 0, jadi: 0, bsBlowing: 0, bsCutting: 0, bs: 0 }; });
    var qty = angka_(d.Qty_Kg);
    if (d.Jenis === JENIS_SHIFT.AMBIL) pk.ambil += qty;
    else if (d.Jenis === JENIS_SHIFT.HASIL) { if (d.Mesin === MESIN.BLOWING) pk.roll += qty; else pk.jadi += qty; }
    else if (d.Jenis === JENIS_SHIFT.BS) { if (d.Mesin === MESIN.BLOWING) pk.bsBlowing += qty; else pk.bsCutting += qty; pk.bs += qty; }
    else if (d.Jenis === JENIS_SHIFT.PAKAI_ROLL) pk.rollPakai += qty;
  });
  function rapikan(o, dasar) { Object.keys(o).forEach(function (k) { if (typeof o[k] === 'number') o[k] = bulat_(o[k], 2); }); o.persenBs = dasar > 0 ? bulat_(o.bs / dasar * 100, 2) : 0; return o; }
  return {
    bulan: bulan,
    total: rapikan(tot, tot.ambil),
    perMesin: [rapikan(pm.BLOWING, pm.BLOWING.masuk), rapikan(pm.CUTTING, pm.CUTTING.masuk)].filter(function (m) { return m.shift > 0; }),
    perOperator: Object.keys(perOperator).map(function (k) { return rapikan(perOperator[k], perOperator[k].masuk); }).sort(function (a, b) { return a.mesin.localeCompare(b.mesin) || b.hasil - a.hasil; }),
    perKualitas: Object.keys(perKualitas).map(function (k) { return rapikan(perKualitas[k], perKualitas[k].ambil + perKualitas[k].rollPakai); }),
    perHari: Object.keys(perHari).sort().map(function (k) { return rapikan(perHari[k], perHari[k].ambil); }),
    rollSisaMenurutLaporan: bulat_(tot.roll - tot.rollPakai, 2)
  };
}

/* =================================================================
   OPNAME PRODUKSI (v10.1) — hitungan fisik bulanan oleh manager, "buta":
   sistem hanya menjumlahkan yang diisi; pembanding (biji plastik yang keluar
   gudang menurut neraca) hanya ditampilkan ke ADMIN lewat rekonsiliasiProduksi.
   ================================================================= */

/**
 * p = { bulan:'YYYY-MM', polybag:[{kualitas,qty}], bs:[{kualitas,qty}], biji:[{kode,qty}] (biji plastik/bahan di area produksi),
 *       roll:[{kualitas,qty}] (roll yang belum dipotong), wipMesin (kg plastik di dalam mesin), catatan }
 * Balasan HANYA berisi total hitungan si pengisi — tidak ada angka pembanding.
 */
function simpanOpnameProduksi(p, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehOpnameProd_(u)) throw new Error('Opname produksi hanya diisi akun dengan akses Produksi / Manajemen.');
  p = p || {};
  var bulan = bulanValid_(p.bulan || tglStr_(new Date()).slice(0, 7));
  if (bulan > tglStr_(new Date()).slice(0, 7)) throw new Error('Bulan belum berjalan.');
  if (bulanTertutup_(bulan + '-01')) throw new Error('Bulan ' + bulan + ' sudah ditutup.');
  var peta = petaItem_(), kual = {}; petaKualitas_().forEach(function (q) { kual[q.kualitas] = q; });
  function perK(list, label) {
    var out = [], tot = 0;
    (list || []).forEach(function (h) { var q = angka_(h.qty); if (q < 0) throw new Error(label + ': angka tidak boleh negatif.'); if (!kual[h.kualitas]) throw new Error('Kualitas tidak dikenal: ' + h.kualitas); if (q > 0) { out.push({ kualitas: h.kualitas, qty: q }); tot += q; } });
    return { list: out, total: tot };
  }
  var pb = perK(p.polybag, 'Polybag'), bs = perK(p.bs, 'BS'), roll = perK(p.roll, 'Roll');
  var biji = [], bijiTot = 0;
  (p.biji || []).forEach(function (b) { var q = angka_(b.qty); if (q < 0) throw new Error('Biji plastik: angka tidak boleh negatif.'); var it = peta[b.kode]; if (!it) throw new Error('Item tidak dikenal: ' + b.kode); if (q > 0) { biji.push({ kode: it.kode, nama: it.nama, qty: q }); bijiTot += q; } });
  var wip = angka_(p.wipMesin); if (wip < 0) throw new Error('Isi mesin tidak boleh negatif.');
  var total = pb.total + bs.total + bijiTot + roll.total + wip;
  if (total <= 0) throw new Error('Belum ada angka yang diisi.');
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var now = new Date(), id = buatId_('OPP');
    /* satu opname aktif per bulan: yang lama dibatalkan otomatis (riwayat tetap ada) */
    baca_(SHEET.OPNAME_PROD).forEach(function (r) {
      if (bulanStr_(r.Bulan) === bulan && r.Status === STATUS_OPNAME_PROD.AKTIF) ubahBaris_(SHEET.OPNAME_PROD, r._baris, { Status: STATUS_OPNAME_PROD.DIBATALKAN, Catatan: [r.Catatan, 'diganti oleh ' + id].filter(String).join(' | ') });
    });
    tambah_(SHEET.OPNAME_PROD, {
      ID: id, Bulan: bulan, Waktu: now, Tanggal: tglStr_(now), Dicatat_Oleh: penandaPencatat_(u), Nama_Pencatat: u.nama,
      Polybag_Kg: bulat_(pb.total, 3), BS_Kg: bulat_(bs.total, 3), Biji_Produksi_Kg: bulat_(bijiTot, 3), Roll_Kg: bulat_(roll.total, 3), WIP_Mesin_Kg: bulat_(wip, 3),
      Total_Hitung_Kg: bulat_(total, 3), Detail_JSON: JSON.stringify({ polybag: pb.list, bs: bs.list, biji: biji, roll: roll.list, wipMesin: wip }),
      Catatan: p.catatan || '', Status: STATUS_OPNAME_PROD.AKTIF
    });
    catatLog_('OPNAME_PRODUKSI', id, bulan + ' • ' + u.nama + ' • total ' + bulat_(total, 1) + ' kg');
    return { ok: true, id: id, bulan: bulan, polybagKg: bulat_(pb.total, 2), bsKg: bulat_(bs.total, 2), bijiProduksiKg: bulat_(bijiTot, 2), rollKg: bulat_(roll.total, 2), wipMesinKg: bulat_(wip, 2), totalKg: bulat_(total, 2) };
  } finally { lock.releaseLock(); }
}

function ringkasOpnameProd_(r) {
  var det = {}; try { det = JSON.parse(r.Detail_JSON || '{}'); } catch (e) {}
  return { id: r.ID, bulan: bulanStr_(r.Bulan), waktu: jam_(r.Waktu), tanggal: r.Tanggal, pencatat: r.Nama_Pencatat, status: r.Status, catatan: r.Catatan || '',
           polybagKg: angka_(r.Polybag_Kg), bsKg: angka_(r.BS_Kg), bijiProduksiKg: angka_(r.Biji_Produksi_Kg), rollKg: angka_(r.Roll_Kg), wipMesinKg: angka_(r.WIP_Mesin_Kg), totalKg: angka_(r.Total_Hitung_Kg), detail: det };
}

/** Riwayat opname produksi (Manager / Admin) — tanpa angka pembanding. */
function daftarOpnameProduksi(ident, bulan) {
  var u = penggunaSaatIni_(ident);
  if (!bolehOpnameProd_(u)) throw new Error('Hanya akun dengan akses Produksi / Manajemen.');
  return baca_(SHEET.OPNAME_PROD).filter(function (r) { return !bulan || bulanStr_(r.Bulan) === bulan; })
    .map(ringkasOpnameProd_).sort(function (a, b) { return (b.bulan + b.tanggal).localeCompare(a.bulan + a.tanggal); });
}

/** Bahan yang keluar gudang ke produksi per item, menurut NERACA (bukan laporan shift): awal + masuk − keluar-bukan-produksi − akhir. */
function keluarGudangKeProduksi_(bulan) {
  var peta = petaItem_(), awal = akhirBulan_(bulanSebelum_(bulan)), akhir = akhirBulan_(bulan);
  var posAwal = posisiStokTanggal_(awal), posAkhir = posisiStokTanggal_(akhir);
  var m = {};
  function sel(k) { if (!m[k]) m[k] = { beli: 0, retur: 0, returCust: 0, jual: 0, rusak: 0, daurKirim: 0, daurHasil: 0, opname: 0, ambil: 0 }; return m[k]; }
  baca_(SHEET.PENERIMAAN).forEach(function (r) { if (!dalamBulan_(r.Tanggal, bulan) || !dihitung_(r)) return; var x = sel(r.Kode_Item); if (r.Jenis === JENIS_PENERIMAAN.RETUR) x.retur += angka_(r.Qty_Kg); else x.beli += angka_(r.Qty_Kg); });
  baca_(SHEET.PENGIRIMAN).forEach(function (r) { if (!dalamBulan_(r.Tanggal, bulan) || !dihitung_(r)) return; var x = sel(r.Kode_Item); if (r.Jenis === JENIS_PENGIRIMAN.RETUR_MASUK) x.returCust += angka_(r.Qty_Kg); else x.jual += angka_(r.Qty_Kg); });
  baca_(SHEET.KERUSAKAN).forEach(function (r) { if (r.Status === STATUS_TRANSFER.DISETUJUI && dalamBulan_(r.Tanggal, bulan)) sel(r.Kode_Item).rusak += angka_(r.Qty_Kg); });
  baca_(SHEET.OPNAME).forEach(function (r) { if (dalamBulan_(r.Tanggal, bulan)) sel(r.Kode_Item).opname += angka_(r.Selisih); });
  var daurAktif = {}; baca_(SHEET.DAUR).forEach(function (r) { if (r.Status !== STATUS_DAUR.DIBATALKAN) daurAktif[r.ID] = r; });
  baca_(SHEET.DAUR_DETAIL).forEach(function (d) {
    var r = daurAktif[d.ID_Daur]; if (!r) return;
    if (d.Jenis === JENIS_DAUR_DETAIL.HASIL && r.Status === STATUS_DAUR.SELESAI && dalamBulan_(r.Tanggal_Terima || r.Tanggal, bulan)) sel(d.Kode_Item).daurHasil += angka_(d.Qty_Kg);
    if (d.Jenis === JENIS_DAUR_DETAIL.SCRAP && dalamBulan_(r.Tanggal, bulan)) sel(d.Kode_Item).daurKirim += angka_(d.Qty_Kg);
  });
  var aktif = shiftAktif_();
  baca_(SHEET.SHIFT_DETAIL).forEach(function (d) { var r = aktif[d.ID_Shift]; if (r && d.Jenis === JENIS_SHIFT.AMBIL && dalamBulan_(r.Tanggal, bulan)) sel(d.Kode_Item).ambil += angka_(d.Qty_Kg); });
  var out = [], total = 0, totalAmbil = 0;
  Object.keys(peta).forEach(function (k) {
    var it = peta[k];
    if (it.kategori !== KATEGORI_ITEM.BAHAN_BAKU && it.kategori !== KATEGORI_ITEM.KEDUANYA) return;
    var x = sel(k), sAwal = posAwal[k] || 0, sAkhir = posAkhir[k] || 0;
    /* rumus Mike: awal + pembelian − akhir, dikoreksi pergerakan yang bukan ke produksi (retur, rusak, jual, daur ulang) */
    var keluar = sAwal + x.beli + x.returCust + x.daurHasil - x.retur - x.jual - x.rusak - x.daurKirim - sAkhir;
    if (!sAwal && !sAkhir && !x.beli && !x.ambil && !keluar) return;
    out.push({ kode: k, nama: it.nama, stokAwal: bulat_(sAwal, 2), pembelian: bulat_(x.beli, 2), lainMasuk: bulat_(x.returCust + x.daurHasil, 2), lainKeluar: bulat_(x.retur + x.jual + x.rusak + x.daurKirim, 2),
               opname: bulat_(x.opname, 2), stokAkhir: bulat_(sAkhir, 2), keluarKeProduksi: bulat_(keluar, 2), menurutShift: bulat_(x.ambil, 2) });
    total += keluar; totalAmbil += x.ambil;
  });
  return { daftar: out, total: bulat_(total, 2), totalMenurutShift: bulat_(totalAmbil, 2) };
}

/** Posisi stok (kg) semua item pada akhir tanggal tertentu — dari mesin rata-rata (sudah termasuk opname & semua pergerakan). */
function posisiStokTanggal_(tanggal) {
  var pos = hitungRata_(tanggal).pos, out = {};
  Object.keys(pos).forEach(function (k) { out[k] = pos[k].stok; });   // v13.4: kg bersih (qty − kurang), bisa minus
  return out;
}

/**
 * ADMIN saja: rekonsiliasi bulanan.
 *   keluar gudang ke produksi (neraca) + bahan yang sudah ada di produksi awal bulan  vs  hitungan fisik manager (polybag + BS + biji di produksi + roll + isi mesin)
 *   selisih = susut (atau angka yang tidak tercatat). Juga dibandingkan dengan laporan shift.
 */
function rekonsiliasiProduksi(bulan, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehAdmin_(u)) throw new Error('Rekonsiliasi hanya untuk Admin — angka pembanding tidak ditampilkan ke pengisi opname.');
  bulan = bulan ? bulanValid_(bulan) : tglStr_(new Date()).slice(0, 7);
  var g = keluarGudangKeProduksi_(bulan);
  var semuaOp = baca_(SHEET.OPNAME_PROD).filter(function (r) { return r.Status === STATUS_OPNAME_PROD.AKTIF; }).map(ringkasOpnameProd_);
  var op = semuaOp.filter(function (o) { return o.bulan === bulan; })[0] || null;
  var opLalu = semuaOp.filter(function (o) { return o.bulan === bulanSebelum_(bulan); })[0] || null;
  /* bahan yang sudah ada di area produksi pada awal bulan (biji + roll + isi mesin menurut opname bulan lalu) */
  var awalProduksi = opLalu ? bulat_(opLalu.bijiProduksiKg + opLalu.rollKg + opLalu.wipMesinKg, 2) : 0;
  var lp = laporanProduksi(bulan, ident);
  var seharusnya = bulat_(g.total + awalProduksi, 2);
  var hasil = { bulan: bulan, keluarGudang: g, awalProduksi: awalProduksi, adaOpnameLalu: !!opLalu, seharusnyaKg: seharusnya, opname: op,
                laporanShift: { ambil: lp.total.ambil, roll: lp.total.roll, rollPakai: lp.total.rollPakai, polybag: lp.total.jadi, bs: lp.total.bs, rollSisa: lp.rollSisaMenurutLaporan } };
  if (op) {
    hasil.selisihKg = bulat_(seharusnya - op.totalKg, 2);
    hasil.selisihPersen = seharusnya > 0 ? bulat_(hasil.selisihKg / seharusnya * 100, 2) : 0;
    hasil.bandingShift = { polybag: bulat_(op.polybagKg - lp.total.jadi, 2), bs: bulat_(op.bsKg - lp.total.bs, 2), roll: bulat_(op.rollKg - lp.rollSisaMenurutLaporan, 2) };
  }
  return hasil;
}

/* ==== TutupBulan.gs ==== */
/*************************************************************************
 * IPC — Inventory & Production Control (v10)
 * File 8 : TutupBulan.gs
 *
 * Tutup buku bulanan. HPP tidak dihitung per pekerjaan lagi; laba kotor
 * dihitung periodik dari nilai stok (harga rata-rata):
 *
 *   COGS = stok awal + pembelian − retur supplier + jasa chassen + biaya proses − stok akhir
 *   Laba kotor = penjualan (harga SO) − COGS
 *
 * Susut (v13.4, Max 26 Nov 2026) = yang TIDAK BISA DIPAKAI LAGI:
 *   hilang di produksi = bahan masuk blowing − polybag jadi − BS (blowing + cutting) − perubahan stok roll
 *   + susut daur ulang  = BS dikirim ke chassen − biji yang kembali (batch selesai bulan itu)
 * BS bukan susut (didaur ulang jadi biji KW) — dilaporkan sendiri, dengan % dari bahan masuk.
 * Selisih stock opname bukan susut (koreksi catatan) — dilaporkan terpisah.
 *
 * Setelah bulan ditutup: transaksi bertanggal di bulan itu tidak bisa ditambah / diubah /
 * dibatalkan (dijaga lewat tglValid_, alasanKunci_, terapkanEdit_, tinjauTransfer, modul
 * shift & daur ulang). Admin bisa membuka lagi (bukaBulan) — tercatat di log.
 *************************************************************************/

/* =================================================================
   STATUS TUTUP — baris terakhir per bulan yang berlaku
   ================================================================= */

/** Kolom Bulan selalu 'YYYY-MM' (Sheets kadang mengubah teks jadi Date). */
function bulanStr_(v) {
  if (Object.prototype.toString.call(v) === '[object Date]') return tglStr_(v).slice(0, 7);
  return String(v || '').slice(0, 7);
}
function petaTutup_() {
  var m = {};
  var rows = [];
  try { rows = baca_(SHEET.TUTUP); } catch (e) { rows = []; }   // sebelum migrasi: belum ada sheet
  rows.forEach(function (r) { m[bulanStr_(r.Bulan)] = r; });     // urutan baris = urutan waktu → terakhir menang
  return m;
}
function bulanTertutup_(tanggal) {
  var b = String(tanggal || '').slice(0, 7);
  if (!/^\d{4}-\d{2}$/.test(b)) return false;
  var r = petaTutup_()[b];
  return !!r && r.Status === STATUS_TUTUP.DITUTUP;
}
function bulanTerakhirTertutup_() {
  var m = petaTutup_(), akhir = '';
  Object.keys(m).forEach(function (b) { if (m[b].Status === STATUS_TUTUP.DITUTUP && b > akhir) akhir = b; });
  return akhir;
}
function bulanSebelum_(bulan) {
  var y = parseInt(bulan.slice(0, 4), 10), m = parseInt(bulan.slice(5, 7), 10) - 1;
  if (m < 1) { m = 12; y--; }
  return y + '-' + String(m).padStart(2, '0');
}
function bulanValid_(bulan) {
  bulan = String(bulan || '').trim();
  if (!/^\d{4}-\d{2}$/.test(bulan)) throw new Error('Format bulan harus YYYY-MM.');
  var m = parseInt(bulan.slice(5, 7), 10); if (m < 1 || m > 12) throw new Error('Bulan tidak valid.');
  return bulan;
}

/* =================================================================
   PERHITUNGAN — dipakai laporanBulanan, tutupBulan, eksporBulanan
   ================================================================= */

/** rataAkhir opsional (hasil hitungRata_(akhirBulan_(bulan))) supaya tidak dihitung dua kali. */
function laporanBulanan_(bulan, rataAkhir) {
  var peta = petaItem_();
  var akhir = akhirBulan_(bulan), awal = akhirBulan_(bulanSebelum_(bulan));
  var rAkhir = rataAkhir || hitungRata_(akhir), rAwal = hitungRata_(awal);
  function nilaiPos(P, kategori) {
    var n = 0, q = 0;
    Object.keys(P).forEach(function (k) {
      if (Math.abs(P[k].stok) <= 0.0001 && Math.abs(P[k].nilaiBersih) < 0.5) return;
      if (kategori && (!peta[k] || peta[k].kategori !== kategori)) return;
      n += P[k].nilaiBersih; q += P[k].stok;        // v13.4: bersih — stok minus mengurangi (tidak lagi diabaikan / di-nol-kan)
    });
    return { nilai: n, qty: q };
  }
  var stokAwal = nilaiPos(rAwal.pos), stokAkhir = nilaiPos(rAkhir.pos);
  var perKategori = {};
  [KATEGORI_ITEM.BAHAN_BAKU, KATEGORI_ITEM.ROLL, KATEGORI_ITEM.BARANG_JADI, KATEGORI_ITEM.SCRAP, KATEGORI_ITEM.KEDUANYA].forEach(function (k) {
    var a = nilaiPos(rAwal.pos, k), z = nilaiPos(rAkhir.pos, k);
    if (Math.abs(a.qty) > 0.0001 || Math.abs(z.qty) > 0.0001) perKategori[k] = { awalKg: bulat_(a.qty, 2), awal: bulat_(a.nilai, 0), akhirKg: bulat_(z.qty, 2), akhir: bulat_(z.nilai, 0) };
  });

  /* pembelian & retur supplier (nilai dari harga penerimaan / PO / master) */
  var poHarga = {}; baca_(SHEET.PO).forEach(function (r) { poHarga[r.ID] = angka_(r.Harga_Per_Kg); });
  var beli = 0, beliKg = 0, retur = 0, returKg = 0;
  baca_(SHEET.PENERIMAAN).forEach(function (r) {
    if (!dalamBulan_(r.Tanggal, bulan) || !dihitung_(r)) return;
    var q = angka_(r.Qty_Kg);
    if (r.Jenis === JENIS_PENERIMAAN.RETUR) { retur += angka_(rAkhir.biaya[r.ID]); returKg += q; return; }
    var harga = angka_(r.Harga_Per_Kg) || (r.ID_PO && poHarga[r.ID_PO]) || (peta[r.Kode_Item] ? peta[r.Kode_Item].harga : 0);
    beli += q * harga; beliKg += q;
  });

  /* penjualan (harga SO) & pengiriman */
  var soById = {}; baca_(SHEET.SO).forEach(function (r) { soById[r.ID] = r; });
  var jual = 0, jualKg = 0, jualTanpaSoKg = 0, returCustKg = 0, hppJual = 0;
  baca_(SHEET.PENGIRIMAN).forEach(function (r) {
    if (!dalamBulan_(r.Tanggal, bulan) || !dihitung_(r)) return;
    var q = angka_(r.Qty_Kg);
    if (r.Jenis === JENIS_PENGIRIMAN.RETUR_MASUK) { returCustKg += q; return; }
    jualKg += q; hppJual += angka_(rAkhir.biaya[r.ID]);
    var so = r.ID_SO ? soById[r.ID_SO] : null;
    if (so) jual += q * angka_(so.Harga_Per_Kg); else jualTanpaSoKg += q;
  });

  /* jasa chassen: batch selesai (diterima) di bulan itu */
  var jasa = 0, daurBatch = 0, daurScrapKg = 0, daurHasilKg = 0;
  baca_(SHEET.DAUR).forEach(function (r) {
    if (r.Status !== STATUS_DAUR.SELESAI || !r.Waktu_Terima) return;
    var tglT = r.Tanggal_Terima || tglStr_(new Date(r.Waktu_Terima));
    if (!dalamBulan_(tglT, bulan)) return;
    jasa += angka_(r.Biaya_Jasa); daurBatch++; daurScrapKg += angka_(r.Total_Scrap_Kg); daurHasilKg += angka_(r.Total_Hasil_Kg);
  });

  /* produksi: laporan shift bulan itu */
  var pr = { shift: 0, blowing: 0, cutting: 0, ambilKg: 0, rollKg: 0, rollPakaiKg: 0, jadiKg: 0, bsBlowingKg: 0, bsCuttingKg: 0, proses: 0, nilaiBahan: 0 };
  var jadiPerKualitas = {}, bsPerKualitas = {}, detShift = {};
  baca_(SHEET.SHIFT_DETAIL).forEach(function (d) { (detShift[d.ID_Shift] = detShift[d.ID_Shift] || []).push(d); });
  baca_(SHEET.SHIFT).forEach(function (r) {
    if (r.Status === STATUS_SHIFT.DIBATALKAN || !dalamBulan_(r.Tanggal, bulan)) return;
    pr.shift++; pr.proses += angka_(rAkhir.proses[r.ID]); pr.nilaiBahan += angka_(rAkhir.biaya[r.ID]);
    if (r.Operator_Blowing || angka_(r.Total_Ambil_Kg) || angka_(r.Total_Roll_Kg)) pr.blowing++;
    if (r.Operator_Cutting || angka_(r.Total_Roll_Pakai_Kg) || angka_(r.Total_Polybag_Kg)) pr.cutting++;
    pr.ambilKg += angka_(r.Total_Ambil_Kg); pr.rollKg += angka_(r.Total_Roll_Kg); pr.bsBlowingKg += angka_(r.Total_BS_Blowing_Kg);
    pr.rollPakaiKg += angka_(r.Total_Roll_Pakai_Kg); pr.jadiKg += angka_(r.Total_Polybag_Kg); pr.bsCuttingKg += angka_(r.Total_BS_Cutting_Kg);
    (detShift[r.ID] || []).forEach(function (x) {
      var k = x.Kualitas || '-', q = angka_(x.Qty_Kg);
      if (x.Jenis === JENIS_SHIFT.HASIL && x.Mesin === MESIN.CUTTING) jadiPerKualitas[k] = (jadiPerKualitas[k] || 0) + q;
      else if (x.Jenis === JENIS_SHIFT.BS) bsPerKualitas[k] = (bsPerKualitas[k] || 0) + q;
    });
  });
  var bsKg = pr.bsBlowingKg + pr.bsCuttingKg;
  var rollPerubahan = pr.rollKg - pr.rollPakaiKg;                       // roll bertambah (+) / berkurang (−)
  var hilangBlowing = pr.ambilKg - pr.rollKg - pr.bsBlowingKg;           // masuk blowing yang tidak keluar sebagai roll / BS
  var hilangCutting = pr.rollPakaiKg - pr.jadiKg - pr.bsCuttingKg;       // roll dipotong yang tidak keluar sebagai polybag / BS
  var susutProduksi = hilangBlowing + hilangCutting;                     // = ambil − polybag − BS − perubahan roll
  var susutDaur = daurScrapKg - daurHasilKg;                             // BS dikirim − biji kembali (batch selesai bulan ini)
  function pct(a, b) { return b > 0 ? bulat_(a / b * 100, 2) : 0; }

  /* selisih opname bulan itu — BUKAN susut (koreksi catatan); dilaporkan terpisah */
  var opnameMinus = 0, opnamePlus = 0, opnameSesi = {};
  baca_(SHEET.OPNAME).forEach(function (r) {
    if (!dalamBulan_(r.Tanggal, bulan)) return;
    opnameSesi[r.ID_Sesi] = 1;
    var d = angka_(r.Selisih); if (d < 0) opnameMinus += -d; else opnamePlus += d;
  });
  var susutKg = susutProduksi + susutDaur;                               // v13.4: yang tidak bisa dipakai lagi
  var susutPersen = pct(susutKg, pr.ambilKg);

  /* barang rusak disetujui */
  var rusak = 0, rusakKg = 0;
  baca_(SHEET.KERUSAKAN).forEach(function (r) {
    if (r.Status !== STATUS_TRANSFER.DISETUJUI || !dalamBulan_(r.Tanggal, bulan)) return;
    rusak += angka_(rAkhir.biaya[r.ID]); rusakKg += angka_(r.Qty_Kg);
  });

  var cogs = stokAwal.nilai + beli - retur + jasa + pr.proses - stokAkhir.nilai;
  var labaKotor = jual - cogs;
  return {
    bulan: bulan, mataUang: mataUang_(),
    nilaiStokAwal: bulat_(stokAwal.nilai, 0), stokAwalKg: bulat_(stokAwal.qty, 2),
    pembelian: bulat_(beli, 0), pembelianKg: bulat_(beliKg, 2),
    returSupplier: bulat_(retur, 0), returSupplierKg: bulat_(returKg, 2),
    jasaChassen: bulat_(jasa, 0), biayaProses: bulat_(pr.proses, 0),
    nilaiStokAkhir: bulat_(stokAkhir.nilai, 0), stokAkhirKg: bulat_(stokAkhir.qty, 2),
    cogs: bulat_(cogs, 0),
    penjualan: bulat_(jual, 0), penjualanKg: bulat_(jualKg, 2), penjualanTanpaSoKg: bulat_(jualTanpaSoKg, 2), returCustomerKg: bulat_(returCustKg, 2),
    hppPengiriman: bulat_(hppJual, 0),                                   // pembanding: nilai rata-rata barang yang dikirim
    labaKotor: bulat_(labaKotor, 0),
    marginPersen: jual > 0 ? bulat_(labaKotor / jual * 100, 2) : 0,
    produksi: {
      shift: pr.shift, blowing: pr.blowing, cutting: pr.cutting,
      masukProduksiKg: bulat_(pr.ambilKg, 2), rollKg: bulat_(pr.rollKg, 2), rollPakaiKg: bulat_(pr.rollPakaiKg, 2),
      hasilJadiKg: bulat_(pr.jadiKg, 2), bsBlowingKg: bulat_(pr.bsBlowingKg, 2), bsCuttingKg: bulat_(pr.bsCuttingKg, 2), bsKg: bulat_(bsKg, 2),
      nilaiBahan: bulat_(pr.nilaiBahan, 0), biayaProses: bulat_(pr.proses, 0),
      jadiPerKualitas: jadiPerKualitas, bsPerKualitas: bsPerKualitas
    },
    susut: {
      /* BS dari laporan shift (didaur ulang, bukan susut) */
      bsKg: bulat_(bsKg, 2), bsPersen: pct(bsKg, pr.ambilKg), bsPerShiftKg: pr.shift > 0 ? bulat_(bsKg / pr.shift, 1) : 0,
      bsBlowingKg: bulat_(pr.bsBlowingKg, 2), bsBlowingPersen: pct(pr.bsBlowingKg, pr.ambilKg),
      bsCuttingKg: bulat_(pr.bsCuttingKg, 2), bsCuttingPersen: pct(pr.bsCuttingKg, pr.rollPakaiKg),
      /* tidak bisa dipakai lagi */
      produksiKg: bulat_(susutProduksi, 2), produksiPersen: pct(susutProduksi, pr.ambilKg),
      blowingKg: bulat_(hilangBlowing, 2), blowingPersen: pct(hilangBlowing, pr.ambilKg),
      cuttingKg: bulat_(hilangCutting, 2), cuttingPersen: pct(hilangCutting, pr.rollPakaiKg),
      daurKg: bulat_(susutDaur, 2), daurPersen: pct(susutDaur, daurScrapKg), daurScrapKg: bulat_(daurScrapKg, 2), daurHasilKg: bulat_(daurHasilKg, 2), daurBatch: daurBatch,
      totalKg: bulat_(susutKg, 2), persen: susutPersen,
      /* selisih stock opname — info terpisah, tidak dihitung susut */
      opnameMinusKg: bulat_(opnameMinus, 2), opnamePlusKg: bulat_(opnamePlus, 2), sesiOpname: Object.keys(opnameSesi).length
    },
    rollPerubahanKg: bulat_(rollPerubahan, 2),
    daurUlang: { batch: daurBatch, scrapKg: bulat_(daurScrapKg, 2), hasilKg: bulat_(daurHasilKg, 2), jasa: bulat_(jasa, 0) },
    rusak: { nilai: bulat_(rusak, 0), kg: bulat_(rusakKg, 2) },
    perKategori: perKategori,
    // ringkas untuk header Tutup_Bulan
    masukProduksiKg: bulat_(pr.ambilKg, 2), hasilJadiKg: bulat_(pr.jadiKg, 2), bsKg: bulat_(bsKg, 2),
    susutKg: bulat_(susutKg, 2), susutPersen: susutPersen
  };
}

function ringkasTutup_(r) {
  var det = {}; try { det = JSON.parse(r.Detail_JSON || '{}'); } catch (e) {}
  return {
    id: r.ID, bulan: r.Bulan, waktu: r.Waktu, oleh: r.Nama_Penutup, status: r.Status, catatan: r.Catatan || '',
    nilaiStokAwal: angka_(r.Nilai_Stok_Awal), pembelian: angka_(r.Pembelian), returSupplier: angka_(r.Retur_Supplier),
    jasaChassen: angka_(r.Biaya_Jasa_Chassen), biayaProses: angka_(r.Biaya_Proses), nilaiStokAkhir: angka_(r.Nilai_Stok_Akhir),
    cogs: angka_(r.COGS), penjualan: angka_(r.Penjualan), labaKotor: angka_(r.Laba_Kotor),
    masukProduksiKg: angka_(r.Masuk_Produksi_Kg), hasilJadiKg: angka_(r.Hasil_Jadi_Kg), bsKg: angka_(r.BS_Kg),
    rollPerubahanKg: angka_(r.Roll_Perubahan_Kg), susutKg: angka_(r.Susut_Kg), susutPersen: angka_(r.Susut_Persen),
    detail: det
  };
}

/* =================================================================
   RPC — Manager / Admin
   ================================================================= */

/** Laporan laba kotor & susut satu bulan (hitung langsung; kalau bulan sudah ditutup, snapshot ikut dikirim). */
function laporanBulanan(bulan, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehLihatHpp_(u)) throw new Error('Laporan bulanan hanya untuk Manager / Admin.');
  bulan = bulan ? bulanValid_(bulan) : bulanSebelum_(tglStr_(new Date()).slice(0, 7));
  var lap = laporanBulanan_(bulan);
  var t = petaTutup_()[bulan];
  lap.tertutup = !!t && t.Status === STATUS_TUTUP.DITUTUP;
  lap.snapshot = t ? ringkasTutup_(t) : null;
  lap.bulanIni = tglStr_(new Date()).slice(0, 7);
  lap.bolehTutup = bolehReview_(u) && bolehModul_(u, MODUL.MANAJEMEN) && !lap.tertutup && bulan < lap.bulanIni;
  lap.bolehBuka = bolehAdmin_(u) && lap.tertutup && bulan === bulanTerakhirTertutup_();
  return lap;
}

/** Tutup bulan: simpan snapshot, kunci transaksi bulan itu. Hanya bulan yang sudah lewat. */
function tutupBulan(bulan, catatan, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u) || !bolehModul_(u, MODUL.MANAJEMEN)) throw new Error('Hanya akun dengan akses Manajemen yang bisa menutup bulan.');
  bulan = bulanValid_(bulan);
  var bulanIni = tglStr_(new Date()).slice(0, 7);
  if (bulan >= bulanIni) throw new Error('Bulan ' + bulan + ' belum selesai — tutup buku hanya untuk bulan yang sudah lewat.');
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var m = petaTutup_();
    if (m[bulan] && m[bulan].Status === STATUS_TUTUP.DITUTUP) throw new Error('Bulan ' + bulan + ' sudah ditutup.');
    var akhir = bulanTerakhirTertutup_();
    if (akhir && bulan < akhir) throw new Error('Bulan ' + akhir + ' sudah ditutup lebih dulu — buka dulu bulan itu kalau mau menutup ' + bulan + '.');
    var lap = laporanBulanan_(bulan), id = buatId_('TTP');
    tambah_(SHEET.TUTUP, {
      ID: id, Bulan: bulan, Waktu: new Date(), Ditutup_Oleh: penandaPencatat_(u), Nama_Penutup: u.nama,
      Nilai_Stok_Awal: lap.nilaiStokAwal, Pembelian: lap.pembelian, Retur_Supplier: lap.returSupplier,
      Biaya_Jasa_Chassen: lap.jasaChassen, Biaya_Proses: lap.biayaProses, Nilai_Stok_Akhir: lap.nilaiStokAkhir, COGS: lap.cogs,
      Penjualan: lap.penjualan, Laba_Kotor: lap.labaKotor,
      Masuk_Produksi_Kg: lap.masukProduksiKg, Hasil_Jadi_Kg: lap.hasilJadiKg, BS_Kg: lap.bsKg, Roll_Perubahan_Kg: lap.rollPerubahanKg,
      Susut_Kg: lap.susutKg, Susut_Persen: lap.susutPersen,
      Detail_JSON: JSON.stringify({ produksi: lap.produksi, susut: lap.susut, daurUlang: lap.daurUlang, rusak: lap.rusak, perKategori: lap.perKategori,
                                    penjualanKg: lap.penjualanKg, penjualanTanpaSoKg: lap.penjualanTanpaSoKg, hppPengiriman: lap.hppPengiriman, marginPersen: lap.marginPersen }),
      Catatan: catatan || '', Status: STATUS_TUTUP.DITUTUP
    });
    catatLog_('TUTUP_BULAN', bulan, u.nama + ' • COGS ' + mataUang_() + ' ' + lap.cogs + ' • laba kotor ' + lap.labaKotor + ' • susut ' + lap.susutKg + ' kg (' + lap.susutPersen + '%)');
    return { ok: true, id: id, bulan: bulan, cogs: lap.cogs, labaKotor: lap.labaKotor, susutKg: lap.susutKg, susutPersen: lap.susutPersen };
  } finally { lock.releaseLock(); }
}

/** Buka lagi bulan yang sudah ditutup (Admin saja, hanya bulan tertutup terakhir). */
function bukaBulan(bulan, alasan, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehAdmin_(u)) throw new Error('Hanya Admin yang bisa membuka bulan yang sudah ditutup.');
  bulan = bulanValid_(bulan);
  if (!String(alasan || '').trim()) throw new Error('Alasan membuka bulan wajib diisi.');
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var m = petaTutup_(), r = m[bulan];
    if (!r || r.Status !== STATUS_TUTUP.DITUTUP) throw new Error('Bulan ' + bulan + ' tidak dalam keadaan tertutup.');
    if (bulan !== bulanTerakhirTertutup_()) throw new Error('Hanya bulan tertutup terakhir (' + bulanTerakhirTertutup_() + ') yang bisa dibuka.');
    ubahBaris_(SHEET.TUTUP, r._baris, { Status: STATUS_TUTUP.DIBUKA, Catatan: [r.Catatan, 'dibuka ' + Utilities.formatDate(new Date(), APP.zona, 'dd/MM/yyyy HH:mm') + ' oleh ' + u.nama + ': ' + alasan].filter(String).join(' | ') });
    catatLog_('BUKA_BULAN', bulan, u.nama + ' — ' + alasan);
    return { ok: true, bulan: bulan };
  } finally { lock.releaseLock(); }
}

/** Daftar bulan yang pernah ditutup (terbaru dulu) + bulan yang belum ditutup sampai bulan lalu. */
function daftarTutupBulan(ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehLihatHpp_(u)) throw new Error('Hanya Manager / Admin.');
  var m = petaTutup_(), out = Object.keys(m).map(function (b) { return ringkasTutup_(m[b]); })
    .sort(function (a, b) { return a.bulan < b.bulan ? 1 : -1; });
  return { daftar: out, terakhirTertutup: bulanTerakhirTertutup_(), bulanIni: tglStr_(new Date()).slice(0, 7), bolehTutup: bolehReview_(u), bolehBuka: bolehAdmin_(u) };
}

/* ==== Dokumen.gs ==== */
/**
 * v12: dokumen (invoice customer dari SO, dokumen PO ke supplier), kontak WA, satuan bal, pengaturan dokumen.
 *
 * Dokumen = snapshot JSON (kop perusahaan, pihak, baris, total) + token rahasia. Worker menyajikannya di
 * GET /dok/<token> sebagai halaman cetak (tombol "Simpan PDF" = print). Link itu yang dikirim ke WA lewat wa.me.
 * Harga invoice = harga SO per kg, TANPA PPN (keputusan Max 16 Okt 2026). Satuan: disimpan kg; bal hanya tampilan
 * (1 bal = KG_PER_BAL kg, bawaan 25, bisa diubah Yansen di Pengaturan dokumen).
 */

function kgPerBal_() { var n = parseFloat(getSetting_('KG_PER_BAL')); return isNaN(n) || n <= 0 ? 25 : n; }

var KUNCI_PERUSAHAAN_ = { nama: 'PERUSAHAAN_NAMA', alamat: 'PERUSAHAAN_ALAMAT', telp: 'PERUSAHAAN_TELP', email: 'PERUSAHAAN_EMAIL',
                          bank: 'PERUSAHAAN_BANK', catatanInvoice: 'DOK_CATATAN_INVOICE', catatanPo: 'DOK_CATATAN_PO' };
function infoPerusahaan_() {
  var o = {};
  Object.keys(KUNCI_PERUSAHAAN_).forEach(function (k) { o[k] = String(getSetting_(KUNCI_PERUSAHAAN_[k]) || ''); });
  return o;
}
/** Boleh mengelola dokumen/kontak: SUPERVISOR dengan modul PO / SO / GUDANG (v12.9: surat jalan), atau ADMIN. */
function bolehDokumen_(u) { return bolehReview_(u) && (bolehModul_(u, MODUL.PO) || bolehModul_(u, MODUL.SO) || bolehModul_(u, MODUL.GUDANG)); }
/** v12.9: surat jalan (delivery order) — SUPERVISOR dengan modul GUDANG atau SO, atau ADMIN. */
function bolehSj_(u) { return bolehReview_(u) && (bolehModul_(u, MODUL.GUDANG) || bolehModul_(u, MODUL.SO)); }

function pengaturanDokumen(ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehDokumen_(u)) throw new Error('Hanya akun dengan akses PO / Sales order.');
  return { kgPerBal: kgPerBal_(), perusahaan: infoPerusahaan_(), bolehUbah: bolehModul_(u, MODUL.PO) || bolehAdmin_(u) };
}
/** p = { kgPerBal, perusahaan:{nama, alamat, telp, email, bank, catatanInvoice, catatanPo} } — Yansen (modul PO) / Admin. */
function simpanPengaturanDokumen(p, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehReview_(u) || !(bolehModul_(u, MODUL.PO) || bolehAdmin_(u))) throw new Error('Hanya akun dengan akses PO (Yansen) / Admin.');
  p = p || {};
  if (p.kgPerBal !== undefined) {
    var n = parseFloat(p.kgPerBal);
    if (isNaN(n) || n <= 0 || n > 1000) throw new Error('Kg per bal harus angka > 0.');
    setSetting_('KG_PER_BAL', String(n));
  }
  var per = p.perusahaan || {};
  Object.keys(KUNCI_PERUSAHAAN_).forEach(function (k) { if (per[k] !== undefined) setSetting_(KUNCI_PERUSAHAAN_[k], String(per[k] || '').slice(0, 400)); });
  lupakanMemo_(SHEET.SETTING);
  catatLog_('PENGATURAN_DOKUMEN', '', 'kg/bal ' + kgPerBal_() + ' · ' + (infoPerusahaan_().nama || '-'));
  return pengaturanDokumen(ident);
}

/* ---------- kontak WA ---------- */
function nomorWa_(s) {
  var d = String(s || '').replace(/[^0-9+]/g, '');
  if (d.indexOf('+') === 0) d = d.slice(1);
  if (d.indexOf('0') === 0) d = '62' + d.slice(1);
  if (!/^[1-9][0-9]{7,15}$/.test(d)) throw new Error('Nomor WA tidak valid: ' + s + ' (contoh 0812xxxx atau 62812xxxx).');
  return d;
}
function daftarKontakWa(ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehDokumen_(u)) throw new Error('Hanya akun dengan akses PO / Sales order.');
  return baca_(SHEET.KONTAK_WA).filter(function (r) { return String(r.Aktif).toUpperCase() !== 'TIDAK'; })
    .map(function (r) { return { id: r.ID, nama: r.Nama, nomor: r.Nomor }; })
    .sort(function (a, b) { return String(a.nama).localeCompare(String(b.nama)); });
}
/** p = { id (kosong = baru), nama, nomor } — nomor dinormalkan ke 62…; nomor yang sudah ada → namanya diperbarui. */
function simpanKontakWa(p, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehDokumen_(u)) throw new Error('Hanya akun dengan akses PO / Sales order.');
  p = p || {};
  var nama = String(p.nama || '').trim(), nomor = nomorWa_(p.nomor);
  if (!nama) throw new Error('Nama pemilik nomor wajib diisi.');
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_(SHEET.KONTAK_WA);
  try {
    var rows = baca_(SHEET.KONTAK_WA), target = null;
    rows.forEach(function (r) { if ((p.id && r.ID === p.id) || (!p.id && String(r.Nomor) === nomor)) target = r; });
    if (target) {
      ubahBaris_(SHEET.KONTAK_WA, target._baris, { Nama: nama, Nomor: nomor, Aktif: 'YA' });
      return { ok: true, id: target.ID, nama: nama, nomor: nomor };
    }
    var id = buatId_('WA');
    tambah_(SHEET.KONTAK_WA, { ID: id, Nama: nama, Nomor: nomor, Aktif: 'YA', Waktu: new Date(), Dibuat_Oleh: u.nama });
    catatLog_('KONTAK_WA', id, nama + ' ' + nomor);
    return { ok: true, id: id, nama: nama, nomor: nomor };
  } finally { lock.releaseLock(); }
}
/** v13.2: alasan wajib (tercatat di Log_Audit). Kontak hanya dinonaktifkan — tidak dihapus dari sheet. */
function hapusKontakWa(id, ident, alasan) {
  var u = penggunaSaatIni_(ident);
  if (!bolehDokumen_(u)) throw new Error('Hanya akun dengan akses PO / Sales order.');
  alasan = alasanWajib_(alasan);
  var r = cariEntri_(SHEET.KONTAK_WA, id);
  ubahBaris_(SHEET.KONTAK_WA, r._baris, { Aktif: 'TIDAK' });
  catatLog_('KONTAK_WA_HAPUS', id, (r.Nama || '') + ' ' + (r.Nomor || '') + ' — ' + alasan);
  return { ok: true };
}

/* ---------- dokumen ---------- */
function tokenDokumen_() {
  var abc = 'abcdefghijkmnpqrstuvwxyz23456789', s = '';
  for (var i = 0; i < 24; i++) s += abc.charAt(Math.floor(Math.random() * abc.length));
  return s;
}
function nomorInvoiceBaru_(tanggal) {
  var ym = String(tanggal).slice(0, 7), n = 0, awalan = 'INV/' + ym.slice(0, 4) + '/' + ym.slice(5, 7) + '/';
  baca_(SHEET.DOKUMEN).forEach(function (r) {
    if (r.Jenis === 'INVOICE' && String(r.Nomor).indexOf(awalan) === 0) { var k = parseInt(String(r.Nomor).slice(awalan.length), 10); if (!isNaN(k) && k > n) n = k; }
  });
  return awalan + ('00' + (n + 1)).slice(-3);
}
function nomorSjBaru_(tanggal) {
  var ym = String(tanggal).slice(0, 7), n = 0, awalan = 'SJ/' + ym.slice(0, 4) + '/' + ym.slice(5, 7) + '/';
  baca_(SHEET.DOKUMEN).forEach(function (r) {
    if (r.Jenis === 'SJ' && String(r.Nomor).indexOf(awalan) === 0) { var k = parseInt(String(r.Nomor).slice(awalan.length), 10); if (!isNaN(k) && k > n) n = k; }
  });
  return awalan + ('00' + (n + 1)).slice(-3);
}
function barisDokumen_(kode, nama, qty, harga, kgPerBal, spesifikasi) {
  var bal = kgPerBal > 0 ? bulat_(qty / kgPerBal, 2) : 0;
  return { kode: kode, nama: nama, qty: bulat_(qty, 3), bal: bal, harga: bulat_(harga, 2), nilai: bulat_(qty * harga, 0), spesifikasi: spesifikasi || '' };
}
/**
 * p = { jenis:'INVOICE'|'PO', ref: No_SO | No_PO, nomor?, tanggal?, catatan?, perusahaan? (override kop sekali ini), jatuhTempo? }
 * INVOICE butuh modul SO; PO butuh modul PO. Mengembalikan { id, nomor, token, jenis } — URL = <asal API>/dok/<token> (disusun di klien).
 */
function buatDokumen(p, ident) {
  var u = penggunaSaatIni_(ident);
  p = p || {};
  var jenis = p.jenis === 'PO' ? 'PO' : p.jenis === 'SO' ? 'SO' : p.jenis === 'SJ' ? 'SJ' : 'INVOICE';   // v12.1: + dokumen SO; v12.9: + surat jalan (SJ)
  if (jenis === 'INVOICE' && !bolehSo_(u)) throw new Error('Hanya akun dengan akses Sales order yang bisa membuat invoice.');
  if (jenis === 'SO' && !bolehSo_(u)) throw new Error('Hanya akun dengan akses Sales order yang bisa membuat dokumen SO.');
  if (jenis === 'PO' && !bolehPo_(u)) throw new Error('Hanya akun dengan akses PO yang bisa membuat dokumen PO.');
  if (jenis === 'SJ' && !bolehSj_(u)) throw new Error('Hanya Manager / Admin dengan akses Gudang atau Sales order yang bisa membuat surat jalan.');
  var ref = String(p.ref || '').trim();
  if (!ref) throw new Error(jenis === 'SJ' ? 'Pengiriman belum dipilih.' : 'Nomor SO / PO belum dipilih.');
  var tanggal = p.tanggal ? tglValid_(p.tanggal) : tglStr_(new Date());
  var kgPerBal = kgPerBal_(), per = infoPerusahaan_();
  if (p.perusahaan) Object.keys(KUNCI_PERUSAHAAN_).forEach(function (k) { if (p.perusahaan[k] !== undefined) per[k] = String(p.perusahaan[k] || ''); });
  var peta = petaItem_(), baris = [], pihak = {}, d = {}, sumberSj = null;
  if (jenis === 'SJ') {
    /* ref = ID kiriman (KRM-…, v13: draft atau sudah dikirim) | ID daur ulang (DUR-…) → surat jalan BS ke jasa daur ulang | ID pengiriman dipisah koma (OUT-…) → ke customer */
    if (/^KRM-/.test(ref)) {
      var kr = cariEntri_(SHEET.KIRIMAN, ref);
      if (kr.Status === STATUS_KIRIMAN.DIBATALKAN) throw new Error('Kiriman ' + ref + ' sudah dibatalkan.');
      var soK = {}, soNoK = {}; baca_(SHEET.SO).forEach(function (r) { soK[r.ID] = r; });
      baca_(SHEET.KIRIMAN_DETAIL).forEach(function (x) {
        if (x.ID_Kiriman !== ref) return;
        var soX = x.ID_SO ? soK[x.ID_SO] : null; if (soX && soX.No_SO) soNoK[soX.No_SO] = 1;
        var b = barisDokumen_(x.Kode_Item, x.Nama_Item, angka_(x.Qty_Kg), 0, kgPerBal, ''); b.ukuranBaris = soX ? String(soX.Ukuran || '') : '';
        if (kr.Jenis === JENIS_KIRIMAN.DAUR) b.bal = 0;   // BS tidak dihitung bal
        baris.push(b);
      });
      if (!baris.length) throw new Error('Kiriman ' + ref + ' tidak punya baris.');
      if (kr.Jenis === JENIS_KIRIMAN.DAUR) { pihak = { label: 'Jasa daur ulang', nama: kr.Tujuan }; d.sumber = 'DAUR'; }
      else { pihak = { label: 'Customer', nama: kr.Tujuan }; d.noSo = Object.keys(soNoK).sort().join(', '); d.sumber = 'KIRIM'; }
      d.tanggalKirim = kr.Tanggal_Kirim || kr.Tanggal_Rencana || ''; d.noSuratJalanAsal = kr.No_Surat_Jalan || ''; d.idKiriman = ref; d.draft = kr.Status === STATUS_KIRIMAN.DISIAPKAN;
      if (!String(p.pengangkut || '').trim()) p.pengangkut = kr.Pengangkut || '';
      sumberSj = null;   // nomor ditulis ke Kiriman oleh siapkanKiriman / kirimKiriman; baris Pengiriman mendapat nomornya saat Kirim
    } else if (/^DUR-/.test(ref)) {
      var du = cariEntri_(SHEET.DAUR, ref);
      if (du.Status === STATUS_DAUR.DIBATALKAN) throw new Error('Daur ulang ' + ref + ' sudah dibatalkan.');
      baca_(SHEET.DAUR_DETAIL).forEach(function (x) {
        if (x.ID_Daur !== ref || x.Jenis !== JENIS_DAUR_DETAIL.SCRAP) return;
        var b = barisDokumen_(x.Kode_Item, x.Nama_Item, angka_(x.Qty_Kg), 0, kgPerBal, ''); b.ukuranBaris = ''; b.bal = 0; baris.push(b);   // BS tidak dihitung bal
      });
      if (!baris.length) throw new Error('Daur ulang ' + ref + ' tidak punya baris BS.');
      pihak = { label: 'Jasa daur ulang', nama: du.Vendor };
      d.tanggalKirim = du.Tanggal || ''; d.noSuratJalanAsal = du.No_Surat_Jalan || ''; d.sumber = 'DAUR';
      sumberSj = { sheet: SHEET.DAUR, rows: [du] };
    } else {
      var ids = ref.split(',').map(function (s) { return s.trim(); }).filter(Boolean), peta2 = {}, soNo = {}, soRows = {};
      baca_(SHEET.PENGIRIMAN).forEach(function (r) { peta2[r.ID] = r; });
      baca_(SHEET.SO).forEach(function (r) { soRows[r.ID] = r; });
      var rows = ids.map(function (id) {
        var r = peta2[id];
        if (!r) throw new Error('Pengiriman tidak ditemukan: ' + id);
        if (r.Jenis !== JENIS_PENGIRIMAN.KELUAR) throw new Error('Bukan barang keluar ke customer: ' + id);
        if (r.Status === STATUS_TRANSFER.DIBATALKAN) throw new Error('Pengiriman ' + id + ' sudah dibatalkan.');
        return r;
      });
      if (!rows.length) throw new Error('Pengiriman belum dipilih.');
      rows.forEach(function (r) {
        if (String(r.Customer) !== String(rows[0].Customer)) throw new Error('Pengiriman yang dipilih bukan untuk customer yang sama.');
        var so = r.ID_SO ? soRows[r.ID_SO] : null;
        if (so && so.No_SO) soNo[so.No_SO] = 1;
        var b = barisDokumen_(r.Kode_Item, r.Nama_Item, angka_(r.Qty_Kg), 0, kgPerBal, ''); b.ukuranBaris = so ? String(so.Ukuran || '') : ''; baris.push(b);
      });
      pihak = { label: 'Customer', nama: rows[0].Customer };
      d.tanggalKirim = rows[0].Tanggal || ''; d.noSo = Object.keys(soNo).sort().join(', '); d.noSuratJalanAsal = rows[0].No_Surat_Jalan || ''; d.sumber = 'KIRIM';
      sumberSj = { sheet: SHEET.PENGIRIMAN, rows: rows };
    }
    d.pengangkut = String(p.pengangkut || '').trim().slice(0, 120);
    d.catatanBawah = '';
  } else if (jenis === 'INVOICE' || jenis === 'SO') {
    var so = baca_(SHEET.SO).filter(function (r) { return String(r.No_SO) === ref && r.Status !== STATUS_SO.DIBATALKAN; });
    if (!so.length) throw new Error('SO ' + ref + ' tidak ditemukan / sudah dibatalkan.');
    so.forEach(function (r) { var b = barisDokumen_(r.Kode_Item, r.Nama_Item, angka_(r.Qty_Kg), angka_(r.Harga_Per_Kg), kgPerBal, ''); b.ukuranBaris = String(r.Ukuran || ''); baris.push(b); });
    pihak = { label: 'Customer', nama: so[0].Customer };
    d.tanggalKirim = so[0].Tanggal_Kirim || ''; d.topHari = angka_(so[0].TOP_Hari); d.jatuhTempo = p.jatuhTempo || so[0].Jatuh_Tempo || '';
    d.topDari = topDariValid_(so[0].TOP_Dari); d.tanggalRef = so[0].Tanggal || '';
    d.catatanBawah = jenis === 'INVOICE' ? per.catatanInvoice : '';
  } else {
    var po = baca_(SHEET.PO).filter(function (r) { return String(r.No_PO) === ref && r.Status !== STATUS_PO.DIBATALKAN; });
    if (!po.length) throw new Error('PO ' + ref + ' tidak ditemukan / sudah dibatalkan.');
    po.forEach(function (r) { var b = barisDokumen_(r.Kode_Item, r.Nama_Item, angka_(r.Qty_Kg), angka_(r.Harga_Per_Kg), kgPerBal, r.Spesifikasi); b.ukuranBaris = String(r.Ukuran || ''); baris.push(b); });
    pihak = { label: 'Supplier', nama: po[0].Supplier };
    d.perkiraanDatang = po[0].Perkiraan_Datang || ''; d.topHari = angka_(po[0].TOP_Hari); d.jatuhTempo = po[0].Jatuh_Tempo || '';
    d.topDari = topDariValid_(po[0].TOP_Dari);
    d.catatanBawah = per.catatanPo;
  }
  /* ukuran: catatan di baris SO/PO (v12.1) diutamakan, kalau kosong pakai ukuran dari master SKU */
  baris.forEach(function (b) { var it = peta[b.kode]; b.ukuran = b.ukuranBaris || (it && it.ukuran) || ''; delete b.ukuranBaris; });
  var total = 0, totalKg = 0; baris.forEach(function (b) { total += b.nilai; totalKg += b.qty; });
  var nomor = String(p.nomor || '').trim() || (jenis === 'INVOICE' ? nomorInvoiceBaru_(tanggal) : jenis === 'SJ' ? (d.noSuratJalanAsal || nomorSjBaru_(tanggal)) : ref);   // SO / PO: nomor = No_SO / No_PO; SJ: nomor SJ yang sudah dicatat di pengiriman, kalau kosong otomatis
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_(SHEET.DOKUMEN);
  try {
    var id = buatId_(jenis === 'INVOICE' ? 'INV' : jenis === 'SO' ? 'DSO' : jenis === 'SJ' ? 'DSJ' : 'DPO'), token = tokenDokumen_();
    var lama = baca_(SHEET.DOKUMEN).filter(function (r) { return r.Jenis === jenis && String(r.Nomor) === nomor && r.Status === 'AKTIF'; });
    if (lama.length && jenis === 'INVOICE') throw new Error('Nomor ' + nomor + ' sudah dipakai invoice lain — batalkan yang lama atau pakai nomor lain.');
    if (lama.length && jenis === 'SJ' && lama.some(function (r) { return String(r.Ref) !== ref; })) throw new Error('Nomor ' + nomor + ' sudah dipakai surat jalan lain — batalkan yang lama atau pakai nomor lain.');
    /* dokumen PO: satu yang berlaku per nomor — versi lama otomatis diganti (link lama mati) */
    lama.forEach(function (r) {
      ubahBaris_(SHEET.DOKUMEN, r._baris, { Status: 'DIGANTI', Log_Edit: [r.Log_Edit, Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': diganti oleh ' + id].filter(String).join('\n') });
    });
    var data = { jenis: jenis, nomor: nomor, ref: ref, tanggal: tanggal, pihak: pihak, perusahaan: per, baris: baris,
                 total: bulat_(total, 0), totalKg: bulat_(totalKg, 3), totalBal: kgPerBal > 0 ? bulat_(totalKg / kgPerBal, 2) : 0, kgPerBal: kgPerBal,
                 catatan: String(p.catatan || ''), dibuatOleh: u.nama, waktu: Utilities.formatDate(new Date(), APP.zona, 'yyyy-MM-dd HH:mm') };
    Object.keys(d).forEach(function (k) { data[k] = d[k]; });
    tambah_(SHEET.DOKUMEN, { ID: id, Jenis: jenis, Nomor: nomor, Ref: ref, Tanggal: tanggal, Waktu: new Date(), Dibuat_Oleh: penandaPencatat_(u), Nama_Pembuat: u.nama,
                             Token: token, Data_JSON: JSON.stringify(data), Status: 'AKTIF', Log_Edit: '' });
    /* v12.9: nomor surat jalan ditulis balik ke pengiriman / daur ulang yang belum punya nomor (bulan tertutup dilewati) */
    var diisi = 0;
    if (sumberSj) sumberSj.rows.forEach(function (r) {
      if (String(r.No_Surat_Jalan || '').trim() || bulanTertutup_(r.Tanggal)) return;
      ubahBaris_(sumberSj.sheet, r._baris, { No_Surat_Jalan: nomor, Log_Edit: [r.Log_Edit, Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': no. surat jalan ' + nomor + ' (dari dokumen ' + id + ')'].filter(String).join('\n') });
      diisi++;
    });
    if (diisi) lupakanMemo_(sumberSj.sheet);
    catatLog_(jenis === 'INVOICE' ? 'INVOICE_BUAT' : jenis === 'SO' ? 'DOK_SO_BUAT' : jenis === 'SJ' ? 'DOK_SJ_BUAT' : 'DOK_PO_BUAT', id, nomor + ' · ' + pihak.nama + ' · ' + (jenis === 'SJ' ? bulat_(totalKg, 2) + ' kg' : bulat_(total, 0)));
    return { ok: true, id: id, nomor: nomor, token: token, jenis: jenis, total: bulat_(total, 0), totalKg: bulat_(totalKg, 3), pihak: pihak.nama, nomorDiisi: diisi };
  } finally { lock.releaseLock(); }
}
/** Daftar dokumen (untuk satu ref, atau 60 terakhir). Token ikut (pengguna ini memang boleh membagikannya). */
function daftarDokumen(ident, jenis, ref) {
  var u = penggunaSaatIni_(ident);
  if (!bolehDokumen_(u)) throw new Error('Hanya akun dengan akses PO / Sales order.');
  return baca_(SHEET.DOKUMEN).filter(function (r) {
    if (jenis && r.Jenis !== jenis) return false;
    if (ref && String(r.Ref) !== String(ref)) return false;
    return true;
  }).map(function (r) {
    var d = {}; try { d = JSON.parse(r.Data_JSON || '{}'); } catch (e) {}
    return { id: r.ID, jenis: r.Jenis, nomor: r.Nomor, ref: r.Ref, tanggal: r.Tanggal, waktu: jam_(r.Waktu), pembuat: r.Nama_Pembuat,
             token: r.Status === 'AKTIF' ? r.Token : '', status: r.Status, pihak: d.pihak ? d.pihak.nama : '', total: d.total || 0, totalKg: d.totalKg || 0, logEdit: r.Log_Edit || '' };
  }).reverse().slice(0, 60);
}
function batalkanDokumen(id, alasan, ident) {
  var u = penggunaSaatIni_(ident);
  if (!bolehDokumen_(u)) throw new Error('Hanya akun dengan akses PO / Sales order.');
  alasan = alasanWajib_(alasan);
  var r = cariEntri_(SHEET.DOKUMEN, id);
  if (r.Status === 'DIBATALKAN') throw new Error('Dokumen sudah dibatalkan.');
  ubahBaris_(SHEET.DOKUMEN, r._baris, { Status: 'DIBATALKAN', Log_Edit: [r.Log_Edit, Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': dibatalkan — ' + alasan].filter(String).join('\n') });
  catatLog_('DOKUMEN_BATAL', id, r.Nomor + ' | ' + alasan);
  return { ok: true };
}
/** Dipanggil Worker untuk GET /dok/<token> (tanpa login — token adalah rahasianya). null kalau tidak ada / dibatalkan. */
function ambilDokumenPublik_(token) {
  token = String(token || '').replace(/[^a-z0-9]/g, '');
  if (token.length < 16) return null;
  var rows = baca_(SHEET.DOKUMEN);
  for (var i = 0; i < rows.length; i++) {
    if (String(rows[i].Token) === token) {
      if (rows[i].Status !== 'AKTIF') return { dibatalkan: true, diganti: rows[i].Status === 'DIGANTI', nomor: rows[i].Nomor };
      try { return JSON.parse(rows[i].Data_JSON || '{}'); } catch (e) { return null; }
    }
  }
  return null;
}

/* ==== Kiriman.gs ==== */
/*************************************************************************
 * IPC — Inventory & Production Control (v13)
 * File 10 : Kiriman.gs
 *
 * v13 "ALUR KIRIM": urutan kerja di lapangan = siapkan → cetak surat jalan → tanda tangan → muat → berangkat → foto SJ.
 *   1. siapkanKiriman   — DRAFT: customer (atau tempat chassen) + item + kg + tanggal rencana. TANPA foto, TANPA pergerakan
 *                         stok. Nomor surat jalan (SJ/YYYY/MM/NNN) langsung diberikan dan dokumen SJ dibuat → bisa dicetak.
 *   2. kirimKiriman     — KIRIM: qty sebenarnya (boleh beda → SJ dibuat ulang dengan nomor yang SAMA), tanggal, foto SJ yang
 *                         sudah ditandatangani (boleh "menyusul"). BARU SEKARANG stok bergerak: CUSTOMER → simpanPengiriman
 *                         (baris Pengiriman, sinkron SO, HPP) · DAUR → mulaiDaurUlang (status BERJALAN).
 *   3. fotoSj           — tambah / ganti foto SJ sesudah kirim (Manager/Admin gudang, tanpa batas 24 jam, selama bulan terbuka).
 * Draft hidup di sheet Kiriman + Kiriman_Detail dan TIDAK PERNAH dibaca oleh hitungStokSemua_, hitungRata_, sinkronSo_,
 * laporan, maupun tutup bulan. Baris Pengiriman / Daur_Ulang yang lahir dari kiriman membawa ID_Kiriman.
 * Kiriman lama (sebelum v13, tanpa ID_Kiriman) tetap tampil sebagai "sudah dikirim" — dikelompokkan per customer + waktu simpan,
 * tanpa migrasi data. Tidak ada rupiah di modul ini.
 *************************************************************************/

var JENIS_KIRIMAN  = { CUSTOMER: 'CUSTOMER', DAUR: 'DAUR' };
var STATUS_KIRIMAN = { DISIAPKAN: 'DISIAPKAN', DIKIRIM: 'DIKIRIM', DIBATALKAN: 'DIBATALKAN' };
var MAKS_RENCANA_HARI = 90;
/* daftar / penghitung "Belum foto DO": kiriman v13 ditunggu fotonya 90 hari; kiriman lama (sebelum v13, foto opsional) hanya 14 hari supaya tidak menumpuk */
var HARI_BELUM_FOTO = 90, HARI_BELUM_FOTO_LAMA = 14;
function batasHari_(n) { var d = new Date(); d.setDate(d.getDate() - n); return d; }   // tanggal rencana kirim paling jauh ke depan

/* Akses (keputusan c + masukan Max 3 Nov: DO dibuat DARI SO):
   - membuat / mengubah / membatalkan DO (draft, tanpa efek stok) = siapa pun yang boleh membuat surat jalan (Manager/Admin dengan GUDANG atau SO);
   - MENGIRIM (stok bergerak) dan foto DO sesudah kirim = Manager/Admin dengan GUDANG;
   - melihat daftar = modul GUDANG atau SO. */
function bolehKirim_(u) { return !!u && bolehReview_(u) && bolehModul_(u, MODUL.GUDANG); }
function bolehSiapkan_(u) { return !!u && bolehSj_(u); }
function bolehLihatKiriman_(u) { return !!u && (bolehModul_(u, MODUL.GUDANG) || bolehModul_(u, MODUL.SO)); }
function wajibKirim_(u) { if (!bolehKirim_(u)) throw new Error('Hanya Manager / Admin dengan akses Gudang yang bisa mengirim kiriman.'); }
function wajibSiapkan_(u) { if (!bolehSiapkan_(u)) throw new Error('Hanya Manager / Admin dengan akses Gudang atau Sales order yang bisa membuat DO (surat jalan).'); }
function wajibLihatKiriman_(u) { if (!bolehLihatKiriman_(u)) throw new Error('Akun ' + u.nama + ' tidak punya akses Gudang / Sales order.'); }
function stempelKiriman_(u, teks) { return Utilities.formatDate(new Date(), APP.zona, 'dd/MM HH:mm') + ' ' + u.nama + ': ' + teks; }

/** Tanggal rencana kirim: kosong = hari ini; boleh ke depan (maks MAKS_RENCANA_HARI), mundur sesuai MAKS_MUNDUR_HARI, bulan belum ditutup. */
function tglRencana_(s) {
  var hariIni = tglStr_(new Date());
  s = String(s || '').trim();
  if (!s) return hariIni;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) throw new Error('Format tanggal harus YYYY-MM-DD.');
  var maju = new Date(); maju.setDate(maju.getDate() + MAKS_RENCANA_HARI);
  if (s > tglStr_(maju)) throw new Error('Tanggal rencana terlalu jauh (maks ' + MAKS_RENCANA_HARI + ' hari ke depan).');
  var mundur = new Date(); mundur.setDate(mundur.getDate() - MAKS_MUNDUR_HARI);
  if (s < tglStr_(mundur)) throw new Error('Tanggal terlalu lama (maks ' + MAKS_MUNDUR_HARI + ' hari ke belakang).');
  if (bulanTertutup_(s)) throw new Error('Bulan ' + s.slice(0, 7) + ' sudah ditutup.');
  return s;
}

function cariKiriman_(id) { return cariEntri_(SHEET.KIRIMAN, id); }
function detailKiriman_(id, cache) {
  return (cache || baca_(SHEET.KIRIMAN_DETAIL)).filter(function (d) { return d.ID_Kiriman === id; })
    .map(function (d) { return { kode: d.Kode_Item, nama: d.Nama_Item, qty: angka_(d.Qty_Kg), idSo: d.ID_SO || '' }; });
}
function hapusDetailKiriman_(id) {
  var sh = sheet_(SHEET.KIRIMAN_DETAIL);
  var rows = baca_(SHEET.KIRIMAN_DETAIL).filter(function (d) { return d.ID_Kiriman === id; }).sort(function (a, b) { return b._baris - a._baris; });
  rows.forEach(function (d) { sh.deleteRow(d._baris); });
  if (rows.length) lupakanMemo_(SHEET.KIRIMAN_DETAIL);
}
function tulisDetailKiriman_(id, baris, now) {
  baris.forEach(function (b) {
    tambah_(SHEET.KIRIMAN_DETAIL, { ID: buatId_('KDT'), ID_Kiriman: id, Kode_Item: b.kode, Nama_Item: b.nama, Qty_Kg: b.qty, ID_SO: b.idSo || '', Waktu: now });
  });
}

/* v13.5: sesudah pengiriman dibatalkan karena SO dihapus — DO tanpa baris aktif → DIBATALKAN + surat jalan mati;
   DO yang masih punya baris lain → tetap DIKIRIM, total & rinciannya mengikuti pengiriman yang masih aktif. */
function rapikanKirimanSesudahBatal_(idKir, u, ket) {
  var k; try { k = cariKiriman_(idKir); } catch (e) { return; }
  if (k.Status === STATUS_KIRIMAN.DIBATALKAN) return;
  var aktif = baca_(SHEET.PENGIRIMAN).filter(function (x) { return x.ID_Kiriman === idKir && dihitung_(x); });
  var stempel = stempelKiriman_(u, ket);
  if (!aktif.length) {
    ubahBaris_(SHEET.KIRIMAN, k._baris, { Status: STATUS_KIRIMAN.DIBATALKAN, Log_Edit: [k.Log_Edit, stempel].filter(String).join('\n') });
    baca_(SHEET.DOKUMEN).forEach(function (d) {
      if (d.Jenis !== 'SJ' || String(d.Ref) !== idKir || d.Status !== 'AKTIF') return;
      ubahBaris_(SHEET.DOKUMEN, d._baris, { Status: 'DIBATALKAN', Log_Edit: [d.Log_Edit, stempel].filter(String).join('\n') });
    });
    catatLog_('KIRIMAN_BATAL', idKir, (k.No_Surat_Jalan || '') + ' | ' + ket);
    return;
  }
  var total = 0, baris = aktif.map(function (x) { total += angka_(x.Qty_Kg); return { kode: x.Kode_Item, nama: x.Nama_Item, qty: angka_(x.Qty_Kg), idSo: x.ID_SO || '' }; });
  hapusDetailKiriman_(idKir); tulisDetailKiriman_(idKir, baris, new Date());
  ubahBaris_(SHEET.KIRIMAN, cariKiriman_(idKir)._baris, { Total_Kg: bulat_(total, 3), Log_Edit: [k.Log_Edit, stempel].filter(String).join('\n') });
}

/** kg yang sudah dijadwalkan (draft DISIAPKAN) per baris SO — dipakai kartu SO ("dijadwalkan X kg") dan batas rencana. */
function petaDijadwalkanSo_(kecuali) {
  var aktif = {}, ada = false, out = {};
  baca_(SHEET.KIRIMAN).forEach(function (k) { if (k.Status === STATUS_KIRIMAN.DISIAPKAN && k.Jenis === JENIS_KIRIMAN.CUSTOMER && k.ID !== kecuali) { aktif[k.ID] = 1; ada = true; } });
  if (!ada) return out;
  baca_(SHEET.KIRIMAN_DETAIL).forEach(function (d) { if (aktif[d.ID_Kiriman] && d.ID_SO) out[d.ID_SO] = (out[d.ID_SO] || 0) + angka_(d.Qty_Kg); });
  return out;
}

/** DO per nomor SO (kartu SO & beranda): [{id, nomor, status, tanggalRencana, tanggalKirim, foto, totalKg}] — yang dibatalkan tidak ikut. */
function kirimanPerSo_() {
  var perId = {}, out = {};
  var rows = baca_(SHEET.KIRIMAN).filter(function (k) { return k.Jenis === JENIS_KIRIMAN.CUSTOMER && k.Status !== STATUS_KIRIMAN.DIBATALKAN; });
  if (!rows.length) return out;
  rows.forEach(function (k) { perId[k.ID] = k; });
  var soNo = {}; baca_(SHEET.SO).forEach(function (r) { soNo[r.ID] = r.No_SO; });
  var sudah = {};
  baca_(SHEET.KIRIMAN_DETAIL).forEach(function (d) {
    var k = perId[d.ID_Kiriman], no = d.ID_SO ? soNo[d.ID_SO] : '';
    if (!k || !no || sudah[no + '|' + k.ID]) return;
    sudah[no + '|' + k.ID] = 1;
    (out[no] = out[no] || []).push({ id: k.ID, nomor: k.No_Surat_Jalan || '', status: k.Status, tanggalRencana: k.Tanggal_Rencana || '',
                                     tanggalKirim: k.Tanggal_Kirim || '', foto: !!k.Foto_SJ_URL, totalKg: angka_(k.Total_Kg) });
  });
  return out;
}

/**
 * Periksa & rapikan baris — SEMUA baris diperiksa dulu, gagal satu = gagal semua (pesan menyebut nomor baris).
 * CUSTOMER: baris ber-idSo mengambil item dari SO (customer harus sama; rencana lain + terkirim + baris ini ≤ qty SO).
 * DAUR: hanya SKU scrap. opsi.kecuali = draft yang sedang diubah (jadwalnya sendiri tidak dihitung dua kali);
 * opsi.cekStok = stok kurang hanya menjadi PERINGATAN (produksi mungkin selesai sebelum muat), bukan penolakan.
 */
function periksaBarisKiriman_(jenis, tujuan, baris, opsi) {
  opsi = opsi || {};
  if (!baris || !baris.length) throw new Error('Item belum diisi.');
  var peta = petaItem_(), out = [], total = 0, peringatan = [];
  var soRows = {}, dijadwalkan = {}, disentuh = {};
  if (jenis === JENIS_KIRIMAN.CUSTOMER && baris.some(function (b) { return b && b.idSo; })) {
    baca_(SHEET.SO).forEach(function (r) { soRows[r.ID] = r; });
    dijadwalkan = petaDijadwalkanSo_(opsi.kecuali);
  }
  var butuh = {};
  baris.forEach(function (b, i) {
    var no = 'Baris #' + (i + 1), it = b && b.kode ? peta[b.kode] : null, idSo = '';
    var q = angka_(b && b.qty);
    if (jenis === JENIS_KIRIMAN.CUSTOMER && b && b.idSo) {
      var so = soRows[b.idSo];
      if (!so) throw new Error(no + ': sales order tidak ditemukan (' + b.idSo + ').');
      if (so.Status === STATUS_SO.DIBATALKAN || so.Status === STATUS_SO.SELESAI) throw new Error(no + ' (' + so.Nama_Item + '): SO ' + so.No_SO + ' sudah ' + so.Status + '.');
      if (String(so.Customer) !== String(tujuan)) throw new Error(no + ': customer tidak sama dengan SO ' + so.No_SO + ' (' + so.Customer + ').');
      it = peta[so.Kode_Item]; idSo = so.ID;
      var sisa = angka_(so.Qty_Kg) - angka_(so.Qty_Dikirim_Kg) - (dijadwalkan[so.ID] || 0) - (disentuh[so.ID] || 0);
      if (q > sisa + 0.0001) throw new Error(no + ' (' + so.Nama_Item + '): ' + bulat_(q, 2) + ' kg melebihi sisa SO ' + so.No_SO + ' yang belum dijadwalkan (' + bulat_(Math.max(0, sisa), 2) + ' kg).');
      disentuh[so.ID] = (disentuh[so.ID] || 0) + q;
    }
    if (!it) throw new Error(no + ': item tidak dikenal' + (b && b.kode ? ' (' + b.kode + ')' : '') + '.');
    if (jenis === JENIS_KIRIMAN.DAUR && it.kategori !== KATEGORI_ITEM.SCRAP) throw new Error(no + ' (' + it.nama + '): bukan scrap — hanya SKU scrap yang bisa dikirim ke chassen.');
    if (!(q > 0)) throw new Error(no + ' (' + it.nama + '): qty harus > 0.');
    out.push({ kode: it.kode, nama: it.nama, qty: bulat_(q, 3), idSo: idSo });
    total += q;
    butuh[it.kode] = (butuh[it.kode] || 0) + q;
  });
  if (opsi.cekStok) {
    var stok = hitungStokSemua_();
    Object.keys(butuh).forEach(function (k) {
      var ada = stok[k] ? stok[k].gbj : 0;
      if (butuh[k] > ada + 0.0001) peringatan.push({ kode: k, nama: peta[k].nama, butuh: bulat_(butuh[k], 2), stok: bulat_(ada, 2) });
    });
  }
  return { baris: out, total: bulat_(total, 3), peringatan: peringatan };
}
function samaBaris_(a, b) {
  var k = function (x) { return [x.kode, bulat_(angka_(x.qty), 3), x.idSo || ''].join('|'); };
  return a.length === b.length && a.map(k).sort().join(';') === b.map(k).sort().join(';');
}

/**
 * p = { jenis:'CUSTOMER'|'DAUR', tujuan (nama customer / tempat chassen), tanggalRencana, baris:[{kode,qty,idSo}], pengangkut, catatan, nomor? }
 * Mengembalikan { ok, id, nomor, token, idDokumen, totalKg, peringatan:[{kode,nama,butuh,stok}] }.
 */
function siapkanKiriman(p, ident) {
  var u = penggunaSaatIni_(ident);
  wajibSiapkan_(u);
  p = p || {};
  var jenis = p.jenis === JENIS_KIRIMAN.DAUR ? JENIS_KIRIMAN.DAUR : JENIS_KIRIMAN.CUSTOMER;
  var tujuan = String(p.tujuan || '').trim();
  if (!tujuan) throw new Error(jenis === JENIS_KIRIMAN.DAUR ? 'Tempat chassen (vendor) belum dipilih.' : 'Customer belum dipilih.');
  var tanggal = tglRencana_(p.tanggalRencana);
  var cek = periksaBarisKiriman_(jenis, tujuan, p.baris, { cekStok: true });
  var pengangkut = String(p.pengangkut || '').trim().slice(0, 120);
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  var id, now = new Date();
  try {
    id = buatId_('KRM');
    tulisDetailKiriman_(id, cek.baris, now);
    tambah_(SHEET.KIRIMAN, {
      ID: id, Jenis: jenis, Tujuan: tujuan, No_Surat_Jalan: '', Status: STATUS_KIRIMAN.DISIAPKAN,
      Tanggal_Rencana: tanggal, Tanggal_Kirim: '', Pengangkut: pengangkut, Total_Kg: cek.total,
      Foto_SJ_URL: '', Foto_SJ_ID: '', ID_Dokumen: '', Ref_Kirim: '',
      Dibuat_Oleh: penandaPencatat_(u), Nama_Pembuat: u.nama, Waktu_Dibuat: now,
      Dikirim_Oleh: '', Nama_Pengirim: '', Waktu_Kirim: '', Catatan: String(p.catatan || ''), Log_Edit: ''
    });
  } finally { lock.releaseLock(); }
  /* surat jalan dibuat sekarang juga (nomor SJ/YYYY/MM/NNN, bisa langsung dicetak); kalau gagal, seluruh permintaan batal (rollback mesin) */
  var dok = buatDokumen({ jenis: 'SJ', ref: id, nomor: String(p.nomor || ''), pengangkut: pengangkut, tanggal: tglStr_(new Date()) }, ident);
  ubahBaris_(SHEET.KIRIMAN, cariKiriman_(id)._baris, { No_Surat_Jalan: dok.nomor, ID_Dokumen: dok.id });
  catatLog_('KIRIMAN_SIAP', id, (jenis === JENIS_KIRIMAN.DAUR ? 'chassen ' : '') + tujuan + ' • ' + bulat_(cek.total, 2) + ' kg • ' + dok.nomor +
            (cek.peringatan.length ? ' • stok kurang: ' + cek.peringatan.map(function (x) { return x.nama; }).join(', ') : ''));
  return { ok: true, id: id, nomor: dok.nomor, token: dok.token, idDokumen: dok.id, totalKg: bulat_(cek.total, 2), peringatan: cek.peringatan };
}

/** Ubah draft (hanya DISIAPKAN): baris / tanggal rencana / kendaraan / catatan. Tujuan tetap. Surat jalan dibuat ulang dengan nomor yang sama. */
function ubahKiriman(id, p, ident) {
  var u = penggunaSaatIni_(ident);
  wajibSiapkan_(u);
  p = p || {};
  var k = cariKiriman_(id);
  if (k.Status !== STATUS_KIRIMAN.DISIAPKAN) throw new Error('Kiriman sudah ' + k.Status + ' — tidak bisa diubah.');
  var tanggal = p.tanggalRencana !== undefined ? tglRencana_(p.tanggalRencana) : String(k.Tanggal_Rencana || '');
  var cek = p.baris ? periksaBarisKiriman_(k.Jenis, k.Tujuan, p.baris, { kecuali: id, cekStok: true }) : null;
  var log = [], ubah = {};
  if (cek && !samaBaris_(cek.baris, detailKiriman_(id))) { ubah.Total_Kg = cek.total; log.push('item: ' + cek.baris.map(function (b) { return b.nama + ' ' + bulat_(b.qty, 2) + ' kg'; }).join(', ')); } else cek = null;
  if (tanggal !== String(k.Tanggal_Rencana || '')) { ubah.Tanggal_Rencana = tanggal; log.push('rencana: ' + k.Tanggal_Rencana + ' → ' + tanggal); }
  if (p.pengangkut !== undefined && String(p.pengangkut).trim().slice(0, 120) !== String(k.Pengangkut || '')) { ubah.Pengangkut = String(p.pengangkut).trim().slice(0, 120); log.push('kendaraan: ' + (k.Pengangkut || '—') + ' → ' + (ubah.Pengangkut || '—')); }
  if (p.catatan !== undefined && String(p.catatan) !== String(k.Catatan || '')) { ubah.Catatan = String(p.catatan); log.push('catatan diubah'); }
  if (!log.length) return { ok: true, berubah: false, nomor: k.No_Surat_Jalan };
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    if (cek) { hapusDetailKiriman_(id); tulisDetailKiriman_(id, cek.baris, new Date()); }
    ubah.Log_Edit = [k.Log_Edit, stempelKiriman_(u, log.join('; '))].filter(String).join('\n');
    ubahBaris_(SHEET.KIRIMAN, cariKiriman_(id)._baris, ubah);
  } finally { lock.releaseLock(); }
  var dok = buatDokumen({ jenis: 'SJ', ref: id, nomor: k.No_Surat_Jalan, pengangkut: ubah.Pengangkut !== undefined ? ubah.Pengangkut : k.Pengangkut, tanggal: tglStr_(new Date()) }, ident);
  ubahBaris_(SHEET.KIRIMAN, cariKiriman_(id)._baris, { ID_Dokumen: dok.id });
  catatLog_('KIRIMAN_UBAH', id, log.join('; '));
  return { ok: true, berubah: true, nomor: dok.nomor, token: dok.token, log: log, peringatan: cek ? cek.peringatan : [] };
}

/** Batal draft (hanya DISIAPKAN — tidak ada efek stok). Surat jalannya dibatalkan (link mati). Kiriman yang sudah dikirim dibatalkan lewat riwayat transaksinya. */
function batalkanKiriman(id, alasan, ident) {
  var u = penggunaSaatIni_(ident);
  wajibSiapkan_(u);
  alasan = alasanWajib_(alasan);
  var k = cariKiriman_(id);
  if (k.Status === STATUS_KIRIMAN.DIBATALKAN) throw new Error('Kiriman sudah dibatalkan.');
  if (k.Status === STATUS_KIRIMAN.DIKIRIM) throw new Error('Kiriman sudah dikirim — batalkan lewat riwayat barang keluar / daur ulang (stok ikut kembali).');
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var stempel = stempelKiriman_(u, 'dibatalkan — ' + alasan);
    ubahBaris_(SHEET.KIRIMAN, k._baris, { Status: STATUS_KIRIMAN.DIBATALKAN, Log_Edit: [k.Log_Edit, stempel].filter(String).join('\n') });
    baca_(SHEET.DOKUMEN).forEach(function (r) {
      if (r.Jenis !== 'SJ' || String(r.Ref) !== id || r.Status !== 'AKTIF') return;
      ubahBaris_(SHEET.DOKUMEN, r._baris, { Status: 'DIBATALKAN', Log_Edit: [r.Log_Edit, stempel].filter(String).join('\n') });
    });
    catatLog_('KIRIMAN_BATAL', id, (k.No_Surat_Jalan || '') + ' | ' + alasan);
    return { ok: true, status: STATUS_KIRIMAN.DIBATALKAN };
  } finally { lock.releaseLock(); }
}

/**
 * KIRIM. p = { tanggalKirim (aturan tanggal transaksi: ≤ hari ini, bulan terbuka), baris:[{kode,qty,idSo}] (qty sebenarnya; kosong = sesuai draft),
 *              foto (opsional — "foto menyusul" → masuk daftar Belum foto SJ), pengangkut, catatan }
 * Baru sekarang stok bergerak. Qty berbeda dari draft → surat jalan dibuat ulang dengan nomor yang SAMA (versi lama DIGANTI) → cetakUlang: true.
 */
function kirimKiriman(id, p, ident) {
  var u = penggunaSaatIni_(ident);
  wajibKirim_(u);
  p = p || {};
  var k = cariKiriman_(id);
  if (k.Status !== STATUS_KIRIMAN.DISIAPKAN) throw new Error('Kiriman sudah ' + k.Status + '.');
  var tanggal = tglValid_(p.tanggalKirim);
  var draft = detailKiriman_(id);
  var masuk = p.baris && p.baris.length ? p.baris : draft.map(function (d) { return { kode: d.kode, qty: d.qty, idSo: d.idSo }; });
  var cek = periksaBarisKiriman_(k.Jenis, k.Tujuan, masuk, { kecuali: id });
  var berubah = !samaBaris_(cek.baris, draft);
  var pengangkut = p.pengangkut !== undefined ? String(p.pengangkut).trim().slice(0, 120) : String(k.Pengangkut || '');
  var catatan = [k.Catatan, p.catatan].filter(String).join(' | ');
  var foto = p.foto && String(p.foto).indexOf('data:image') === 0 ? p.foto : '';
  var hasil, ref;
  if (k.Jenis === JENIS_KIRIMAN.DAUR) {
    hasil = mulaiDaurUlang({ vendor: k.Tujuan, tanggal: tanggal, noSuratJalan: k.No_Surat_Jalan,
      scrap: cek.baris.map(function (b) { return { kode: b.kode, qty: b.qty }; }), catatan: catatan, foto: foto, ident: ident });
    ref = hasil.id;
  } else {
    hasil = simpanPengiriman({ jenis: JENIS_PENGIRIMAN.KELUAR, customer: k.Tujuan, tanggal: tanggal, noSuratJalan: k.No_Surat_Jalan,
      baris: cek.baris, catatan: catatan, foto: foto, ident: ident });
    ref = hasil.ids.join(',');
  }
  /* tautkan baris transaksi ke kiriman ini; foto SJ (kalau ada) sudah tersimpan di baris itu — Kiriman menyimpan salinannya */
  var fotoUrl = '', fotoId = '';
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    if (k.Jenis === JENIS_KIRIMAN.DAUR) {
      var d = cariEntri_(SHEET.DAUR, ref);
      ubahBaris_(SHEET.DAUR, d._baris, { ID_Kiriman: id });
      fotoUrl = d.Foto_Kirim_URL || '';
    } else {
      var ids = {}; hasil.ids.forEach(function (x) { ids[x] = 1; });
      baca_(SHEET.PENGIRIMAN).forEach(function (r) {
        if (!ids[r.ID]) return;
        ubahBaris_(SHEET.PENGIRIMAN, r._baris, { ID_Kiriman: id });
        if (r.Foto_URL) { fotoUrl = r.Foto_URL; fotoId = r.Foto_ID || ''; }
      });
    }
    if (berubah) { hapusDetailKiriman_(id); tulisDetailKiriman_(id, cek.baris, new Date()); }
    var stempel = stempelKiriman_(u, 'dikirim' + (berubah ? ' — qty diubah dari draft' : '') + (foto ? '' : ' — foto SJ menyusul'));
    ubahBaris_(SHEET.KIRIMAN, cariKiriman_(id)._baris, {
      Status: STATUS_KIRIMAN.DIKIRIM, Tanggal_Kirim: tanggal, Pengangkut: pengangkut, Ref_Kirim: ref, Total_Kg: cek.total,
      Foto_SJ_URL: fotoUrl, Foto_SJ_ID: fotoId, Dikirim_Oleh: penandaPencatat_(u), Nama_Pengirim: u.nama, Waktu_Kirim: new Date(),
      Log_Edit: [k.Log_Edit, stempel].filter(String).join('\n')
    });
  } finally { lock.releaseLock(); }
  var dok = null;
  if (berubah || pengangkut !== String(k.Pengangkut || '')) {   // surat jalan dibuat ulang — nomor sama, versi lama DIGANTI
    dok = buatDokumen({ jenis: 'SJ', ref: id, nomor: k.No_Surat_Jalan, pengangkut: pengangkut, tanggal: tglStr_(new Date()) }, ident);
    ubahBaris_(SHEET.KIRIMAN, cariKiriman_(id)._baris, { ID_Dokumen: dok.id });
  }
  catatLog_('KIRIMAN_KIRIM', id, k.Tujuan + ' • ' + bulat_(cek.total, 2) + ' kg • ' + k.No_Surat_Jalan + (foto ? '' : ' • foto menyusul'));
  return { ok: true, id: id, jenis: k.Jenis, nomor: k.No_Surat_Jalan, ref: ref, totalKg: bulat_(cek.total, 2),
           cetakUlang: !!dok, token: dok ? dok.token : '', fotoMenyusul: !foto };
}

/**
 * v13.1 — KIRIM LANGSUNG (masukan Max 4 Nov 2026: langkah "Buat DO" opsional, staff boleh langsung Kirim dari SO).
 * Satu panggilan = DO dibuat + langsung dikirim: surat jalannya TETAP terbentuk (nomor SJ/…, bisa dicetak kapan saja dari riwayat /
 * tab Sudah dikirim), stok bergerak sekarang. p = { jenis:'CUSTOMER'|'DAUR', tujuan, tanggalKirim, baris:[{kode,qty,idSo}], pengangkut,
 * foto (opsional → "foto menyusul"), catatan }. Butuh akses Kirim (Manager / Admin + Gudang).
 * Kalau tahap kirim gagal, draft yang baru dibuat dibatalkan lagi — tidak ada DO tertinggal di "Siap kirim" (di mesin Cloudflare seluruh
 * permintaan memang di-rollback; pembatalan eksplisit ini untuk simulasi sheet / Apps Script).
 */
function kirimLangsung(p, ident) {
  var u = penggunaSaatIni_(ident);
  wajibKirim_(u);
  p = p || {};
  var tanggal = tglValid_(p.tanggalKirim);   // aturan tanggal transaksi dicek dulu, sebelum ada yang ditulis
  var s = siapkanKiriman({ jenis: p.jenis, tujuan: p.tujuan, tanggalRencana: tanggal, baris: p.baris, pengangkut: p.pengangkut, catatan: p.catatan }, ident);
  var r;
  try {
    r = kirimKiriman(s.id, { tanggalKirim: tanggal, baris: p.baris, pengangkut: p.pengangkut, foto: p.foto }, ident);
  } catch (e) {
    try { batalkanKiriman(s.id, 'kirim langsung gagal: ' + ((e && e.message) || e), ident); } catch (e2) {}
    throw e;
  }
  r.langsung = true; r.token = r.token || s.token; r.peringatan = s.peringatan;
  return r;
}

/**
 * Tambah / ganti foto surat jalan yang sudah ditandatangani. ref = ID kiriman (KRM-…) | 'OUT-…,OUT-…' (kiriman lama, satu grup) | 'DUR-…' (daur lama).
 * Manager / Admin dengan akses Gudang, tanpa batas 24 jam / MAKS_EDIT_HARI, selama bulan kirimnya belum ditutup. Foto lama dihapus dari penyimpanan.
 */
function fotoSj(ref, foto, ident) {
  var u = penggunaSaatIni_(ident);
  wajibKirim_(u);
  if (!foto || String(foto).indexOf('data:image') !== 0) throw new Error('Foto belum dipilih.');
  ref = String(ref || '').trim();
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  lupakanMemo_();
  try {
    var k = null;
    if (/^KRM-/.test(ref)) {
      k = cariKiriman_(ref);
      if (k.Status !== STATUS_KIRIMAN.DIKIRIM) throw new Error(k.Status === STATUS_KIRIMAN.DISIAPKAN ? 'Kiriman belum dikirim — foto SJ diunggah saat Kirim.' : 'Kiriman sudah dibatalkan.');
      if (bulanTertutup_(k.Tanggal_Kirim)) throw new Error('Bulan kiriman ini sudah ditutup — foto tidak bisa diubah.');
    }
    var ids = (k ? String(k.Ref_Kirim || '') : ref).split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (!ids.length) throw new Error('Kiriman tidak punya baris transaksi.');
    var target = [];   // { sheet, row, kolUrl, kolId }
    if (/^DUR-/.test(ids[0])) {
      var d = cariEntri_(SHEET.DAUR, ids[0]);
      if (d.Status === STATUS_DAUR.DIBATALKAN) throw new Error('Daur ulang ' + ids[0] + ' sudah dibatalkan.');
      if (bulanTertutup_(d.Tanggal)) throw new Error('Bulan kiriman ini sudah ditutup — foto tidak bisa diubah.');
      target.push({ sheet: SHEET.DAUR, row: d, kolUrl: 'Foto_Kirim_URL', kolId: '' });
    } else {
      var peta = {}; baca_(SHEET.PENGIRIMAN).forEach(function (r) { peta[r.ID] = r; });
      ids.forEach(function (id) {
        var r = peta[id];
        if (!r) throw new Error('Pengiriman tidak ditemukan: ' + id);
        if (r.Jenis !== JENIS_PENGIRIMAN.KELUAR) throw new Error('Bukan barang keluar ke customer: ' + id);
        if (r.Status === STATUS_TRANSFER.DIBATALKAN) throw new Error('Pengiriman ' + id + ' sudah dibatalkan.');
        if (bulanTertutup_(r.Tanggal)) throw new Error('Bulan kiriman ini sudah ditutup — foto tidak bisa diubah.');
        target.push({ sheet: SHEET.PENGIRIMAN, row: r, kolUrl: 'Foto_URL', kolId: 'Foto_ID' });
      });
    }
    var ganti = !!((k && k.Foto_SJ_URL) || target.some(function (t) { return !!t.row[t.kolUrl]; }));
    var f = unggahFoto_(foto, 'SJ');
    if (!f.url) throw new Error('Foto gagal disimpan' + (f.error ? ': ' + f.error : '.'));
    var dihapus = {};
    if (k && k.Foto_SJ_URL) { dihapus[k.Foto_SJ_URL] = 1; hapusFotoFile_(k.Foto_SJ_ID || '', k.Foto_SJ_URL); }
    target.forEach(function (t) { var url = t.row[t.kolUrl]; if (url && !dihapus[url]) { dihapus[url] = 1; hapusFotoFile_(t.kolId ? (t.row[t.kolId] || '') : '', url); } });
    var stempel = stempelKiriman_(u, ganti ? 'foto SJ diganti' : 'foto SJ ditambahkan');
    target.forEach(function (t) {
      var ubah = {}; ubah[t.kolUrl] = f.url; if (t.kolId) ubah[t.kolId] = f.id;
      if (HEADER[t.sheet].indexOf('Log_Edit') >= 0) ubah.Log_Edit = [t.row.Log_Edit, stempel].filter(String).join('\n');
      ubahBaris_(t.sheet, t.row._baris, ubah);
    });
    if (k) ubahBaris_(SHEET.KIRIMAN, k._baris, { Foto_SJ_URL: f.url, Foto_SJ_ID: f.id, Log_Edit: [k.Log_Edit, stempel].filter(String).join('\n') });
    catatLog_(ganti ? 'FOTO_GANTI' : 'FOTO_TAMBAH', ref, 'surat jalan' + (k ? ' ' + k.No_Surat_Jalan : ''));
    return { ok: true, foto: f.url, ganti: ganti };
  } finally { lock.releaseLock(); }
}

/* ---------- daftar ---------- */
function dokSjAktif_() {
  var perRef = {}, perIds = {};
  baca_(SHEET.DOKUMEN).forEach(function (r) {
    if (r.Jenis !== 'SJ' || r.Status !== 'AKTIF') return;
    var ref = String(r.Ref || '');
    perRef[ref] = r.Token;
    if (/^OUT-/.test(ref)) perIds[ref.split(',').map(function (s) { return s.trim(); }).sort().join(',')] = r.Token;
  });
  return { perRef: perRef, perIds: perIds };
}
function bolehFotoSj_(u, tanggal) { return bolehKirim_(u) && !bulanTertutup_(tanggal); }
function ringkasKiriman_(k, det, dok, peta, soRows, u, lihatDok) {
  var noSo = {};
  var baris = detailKiriman_(k.ID, det).map(function (b) {
    var so = b.idSo ? soRows[b.idSo] : null, it = peta[b.kode];
    if (so && so.No_SO) noSo[so.No_SO] = 1;
    return { kode: b.kode, nama: b.nama, qty: b.qty, idSo: b.idSo, noSo: so ? so.No_SO : '', ukuran: so ? String(so.Ukuran || '') : (it ? it.ukuran : '') };
  });
  var siap = k.Status === STATUS_KIRIMAN.DISIAPKAN, dikirim = k.Status === STATUS_KIRIMAN.DIKIRIM;
  return {
    id: k.ID, lama: false, jenis: k.Jenis, tujuan: k.Tujuan, status: k.Status, noSuratJalan: k.No_Surat_Jalan || '',
    tanggalRencana: k.Tanggal_Rencana || '', tanggalKirim: k.Tanggal_Kirim || '', pengangkut: k.Pengangkut || '', totalKg: angka_(k.Total_Kg),
    baris: baris, noSo: Object.keys(noSo).sort().join(', '), foto: k.Foto_SJ_URL || '', ref: k.Ref_Kirim || '',
    pembuat: k.Nama_Pembuat || '', pengirim: k.Nama_Pengirim || '', waktuDibuat: jam_(k.Waktu_Dibuat), waktuKirim: k.Waktu_Kirim ? jam_(k.Waktu_Kirim) : '',
    catatan: k.Catatan || '', logEdit: k.Log_Edit || '', token: lihatDok ? (dok.perRef[k.ID] || '') : '',
    bolehKirim: siap && bolehKirim_(u), bolehUbah: siap && bolehSiapkan_(u), bolehBatal: siap && bolehSiapkan_(u),
    bolehFoto: dikirim && bolehFotoSj_(u, k.Tanggal_Kirim)
  };
}
/** Kiriman lama (sebelum v13): baris Pengiriman KELUAR / Daur_Ulang tanpa ID_Kiriman — dikelompokkan, tampil sebagai sudah dikirim. */
function kirimanLama_(jenis, batas, dok, soRows, peta, u, lihatDok) {
  var out = [];
  if (!jenis || jenis === JENIS_KIRIMAN.CUSTOMER) {
    var grup = {}, urut = [];
    baca_(SHEET.PENGIRIMAN).forEach(function (r) {
      if (r.Jenis !== JENIS_PENGIRIMAN.KELUAR || r.ID_Kiriman || !dihitung_(r) || new Date(r.Waktu) < batas) return;
      var key = r.Customer + '|' + kelompokWaktu_(r.Waktu);
      if (!grup[key]) { grup[key] = []; urut.push(key); }
      grup[key].push(r);
    });
    urut.forEach(function (key) {
      var rows = grup[key], ids = rows.map(function (r) { return r.ID; }), noSo = {}, total = 0, foto = '', r0 = rows[0];
      var baris = rows.map(function (r) {
        var so = r.ID_SO ? soRows[r.ID_SO] : null, it = peta[r.Kode_Item]; if (so && so.No_SO) noSo[so.No_SO] = 1;
        total += angka_(r.Qty_Kg); if (r.Foto_URL && !foto) foto = r.Foto_URL;
        return { id: r.ID, kode: r.Kode_Item, nama: r.Nama_Item, qty: angka_(r.Qty_Kg), idSo: r.ID_SO || '', noSo: so ? so.No_SO : '', ukuran: so ? String(so.Ukuran || '') : (it ? it.ukuran : '') };
      });
      out.push({ id: ids.join(','), lama: true, jenis: JENIS_KIRIMAN.CUSTOMER, tujuan: r0.Customer, status: STATUS_KIRIMAN.DIKIRIM, noSuratJalan: r0.No_Surat_Jalan || '',
        tanggalRencana: '', tanggalKirim: r0.Tanggal || '', pengangkut: '', totalKg: bulat_(total, 3), baris: baris, noSo: Object.keys(noSo).sort().join(', '),
        foto: foto, ref: ids.join(','), pembuat: '', pengirim: r0.Nama_Pencatat || '', waktuDibuat: '', waktuKirim: jam_(r0.Waktu), catatan: r0.Catatan || '', logEdit: '',
        token: lihatDok ? (dok.perIds[ids.slice().sort().join(',')] || '') : '', bolehKirim: false, bolehUbah: false, bolehBatal: false,
        bolehFoto: bolehFotoSj_(u, r0.Tanggal), waktuRaw: new Date(r0.Waktu).getTime() });
    });
  }
  if (!jenis || jenis === JENIS_KIRIMAN.DAUR) {
    var det = baca_(SHEET.DAUR_DETAIL);
    baca_(SHEET.DAUR).forEach(function (r) {
      if (r.ID_Kiriman || r.Status === STATUS_DAUR.DIBATALKAN || new Date(r.Waktu_Kirim) < batas) return;
      var baris = detailDaur_(r.ID, JENIS_DAUR_DETAIL.SCRAP, det).map(function (x) { return { kode: x.kode, nama: x.nama, qty: x.qty, idSo: '', noSo: '', ukuran: '' }; });
      out.push({ id: r.ID, lama: true, jenis: JENIS_KIRIMAN.DAUR, tujuan: r.Vendor, status: STATUS_KIRIMAN.DIKIRIM, noSuratJalan: r.No_Surat_Jalan || '',
        tanggalRencana: '', tanggalKirim: r.Tanggal || '', pengangkut: '', totalKg: angka_(r.Total_Scrap_Kg), baris: baris, noSo: '',
        foto: r.Foto_Kirim_URL || '', ref: r.ID, pembuat: '', pengirim: r.Nama_Pencatat || '', waktuDibuat: '', waktuKirim: jam_(r.Waktu_Kirim), catatan: r.Catatan || '', logEdit: '',
        token: lihatDok ? (dok.perRef[r.ID] || '') : '', bolehKirim: false, bolehUbah: false, bolehBatal: false,
        bolehFoto: bolehFotoSj_(u, r.Tanggal), daurStatus: r.Status, waktuRaw: new Date(r.Waktu_Kirim).getTime() });
    });
  }
  return out;
}
/**
 * tab: 'siap' (DISIAPKAN) | 'belumFoto' (sudah dikirim, tanpa foto SJ) | 'dikirim' (sudah dikirim, N hari terakhir) | 'semua'.
 * jenis: CUSTOMER | DAUR | '' (keduanya). Akses: modul GUDANG (token link hanya untuk yang boleh membuat surat jalan).
 */
function daftarKiriman(ident, tab, jenis, hari) {
  var u = penggunaSaatIni_(ident);
  wajibLihatKiriman_(u);
  tab = tab || 'siap'; jenis = jenis || '';
  hari = hari || (tab === 'belumFoto' ? HARI_BELUM_FOTO : 30);
  var batas = batasHari_(hari), batasLama = tab === 'belumFoto' ? batasHari_(Math.min(hari, HARI_BELUM_FOTO_LAMA)) : batas;
  var det = baca_(SHEET.KIRIMAN_DETAIL), dok = dokSjAktif_(), peta = petaItem_(), soRows = {}, lihatDok = bolehSj_(u);
  baca_(SHEET.SO).forEach(function (r) { soRows[r.ID] = r; });
  var out = [];
  baca_(SHEET.KIRIMAN).forEach(function (k) {
    if (jenis && k.Jenis !== jenis) return;
    if (tab === 'siap' && k.Status !== STATUS_KIRIMAN.DISIAPKAN) return;
    if ((tab === 'dikirim' || tab === 'belumFoto') && k.Status !== STATUS_KIRIMAN.DIKIRIM) return;
    if (tab === 'belumFoto' && k.Foto_SJ_URL) return;
    if (tab !== 'siap' && k.Waktu_Kirim && new Date(k.Waktu_Kirim) < batas) return;
    if (tab === 'semua' && k.Status === STATUS_KIRIMAN.DIBATALKAN && new Date(k.Waktu_Dibuat) < batas) return;
    var o = ringkasKiriman_(k, det, dok, peta, soRows, u, lihatDok);
    o.waktuRaw = new Date(k.Status === STATUS_KIRIMAN.DISIAPKAN ? k.Waktu_Dibuat : (k.Waktu_Kirim || k.Waktu_Dibuat)).getTime();
    out.push(o);
  });
  if (tab !== 'siap') kirimanLama_(jenis, batasLama, dok, soRows, peta, u, lihatDok).forEach(function (o) { if (tab !== 'belumFoto' || !o.foto) out.push(o); });
  if (tab === 'siap') out.sort(function (a, b) { return String(a.tanggalRencana).localeCompare(String(b.tanggalRencana)) || a.waktuRaw - b.waktuRaw; });
  else out.sort(function (a, b) { return b.waktuRaw - a.waktuRaw; });
  out.forEach(function (o) { delete o.waktuRaw; });
  return out.slice(0, 150);
}
/** Satu kiriman (untuk layar Kirim / detail). */
function ambilKiriman(id, ident) {
  var u = penggunaSaatIni_(ident);
  wajibLihatKiriman_(u);
  var k = cariKiriman_(id), soRows = {};
  baca_(SHEET.SO).forEach(function (r) { soRows[r.ID] = r; });
  var o = ringkasKiriman_(k, null, dokSjAktif_(), petaItem_(), soRows, u, bolehSj_(u));
  if (k.Status === STATUS_KIRIMAN.DISIAPKAN) {
    /* stok sekarang per item — petunjuk di layar Kirim (kg, tanpa harga) */
    var stok = hitungStokSemua_();
    o.baris.forEach(function (b) { b.stok = bulat_(stok[b.kode] ? stok[b.kode].gbj : 0, 2); });
  }
  return o;
}

/* ==== Keuangan.gs ==== */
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

/* ==== Laporan.gs ==== */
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

  return {
    fns: globalThis,
    atur: function (o) { if ('APP' in o) APP = o.APP; if ('SHEET' in o) SHEET = o.SHEET; if ('HEADER' in o) HEADER = o.HEADER; if ('JENIS_PENERIMAAN' in o) JENIS_PENERIMAAN = o.JENIS_PENERIMAAN; if ('JENIS_PENGIRIMAN' in o) JENIS_PENGIRIMAN = o.JENIS_PENGIRIMAN; if ('STATUS_TRANSFER' in o) STATUS_TRANSFER = o.STATUS_TRANSFER; if ('MESIN' in o) MESIN = o.MESIN; if ('JENIS_SHIFT' in o) JENIS_SHIFT = o.JENIS_SHIFT; if ('STATUS_SHIFT' in o) STATUS_SHIFT = o.STATUS_SHIFT; if ('STATUS_TUTUP' in o) STATUS_TUTUP = o.STATUS_TUTUP; if ('DAFTAR_SHIFT' in o) DAFTAR_SHIFT = o.DAFTAR_SHIFT; if ('JAM_SHIFT' in o) JAM_SHIFT = o.JAM_SHIFT; if ('STATUS_OPNAME_PROD' in o) STATUS_OPNAME_PROD = o.STATUS_OPNAME_PROD; if ('STATUS_DAUR' in o) STATUS_DAUR = o.STATUS_DAUR; if ('JENIS_DAUR_DETAIL' in o) JENIS_DAUR_DETAIL = o.JENIS_DAUR_DETAIL; if ('JENIS_PERMINTAAN' in o) JENIS_PERMINTAAN = o.JENIS_PERMINTAAN; if ('STATUS_PERMINTAAN' in o) STATUS_PERMINTAAN = o.STATUS_PERMINTAAN; if ('MAKS_MUNDUR_HARI' in o) MAKS_MUNDUR_HARI = o.MAKS_MUNDUR_HARI; if ('STATUS_PO' in o) STATUS_PO = o.STATUS_PO; if ('STATUS_INVOICE' in o) STATUS_INVOICE = o.STATUS_INVOICE; if ('STATUS_SO' in o) STATUS_SO = o.STATUS_SO; if ('KATEGORI_ITEM' in o) KATEGORI_ITEM = o.KATEGORI_ITEM; if ('KUALITAS' in o) KUALITAS = o.KUALITAS; if ('NAMA_KUALITAS' in o) NAMA_KUALITAS = o.NAMA_KUALITAS; if ('PERAN' in o) PERAN = o.PERAN; if ('MODUL' in o) MODUL = o.MODUL; if ('DAFTAR_MODUL' in o) DAFTAR_MODUL = o.DAFTAR_MODUL; if ('NAMA_MODUL' in o) NAMA_MODUL = o.NAMA_MODUL; if ('LOKASI' in o) LOKASI = o.LOKASI; if ('DEFAULT_SUSUT_CHASSEN_PERSEN' in o) DEFAULT_SUSUT_CHASSEN_PERSEN = o.DEFAULT_SUSUT_CHASSEN_PERSEN; if ('DEFAULT_TOLERANSI_CHASSEN_PERSEN' in o) DEFAULT_TOLERANSI_CHASSEN_PERSEN = o.DEFAULT_TOLERANSI_CHASSEN_PERSEN; if ('DUMMY_ITEM' in o) DUMMY_ITEM = o.DUMMY_ITEM; if ('DUMMY_SUPPLIER' in o) DUMMY_SUPPLIER = o.DUMMY_SUPPLIER; if ('DUMMY_CUSTOMER' in o) DUMMY_CUSTOMER = o.DUMMY_CUSTOMER; if ('DUMMY_PENGGUNA' in o) DUMMY_PENGGUNA = o.DUMMY_PENGGUNA; if ('DEFAULT_SETTING' in o) DEFAULT_SETTING = o.DEFAULT_SETTING; if ('RPC_WL' in o) RPC_WL = o.RPC_WL; if ('KOLOM_TANGGAL_' in o) KOLOM_TANGGAL_ = o.KOLOM_TANGGAL_; if ('MEMO_BACA_' in o) MEMO_BACA_ = o.MEMO_BACA_; if ('BATCH_DICOBA_' in o) BATCH_DICOBA_ = o.BATCH_DICOBA_; if ('KOLOM_WAKTU_' in o) KOLOM_WAKTU_ = o.KOLOM_WAKTU_; if ('SERIAL_EPOCH_' in o) SERIAL_EPOCH_ = o.SERIAL_EPOCH_; if ('ID_URUT_' in o) ID_URUT_ = o.ID_URUT_; if ('JENIS_RIWAYAT' in o) JENIS_RIWAYAT = o.JENIS_RIWAYAT; if ('BATAS_EDIT_STAF_JAM_' in o) BATAS_EDIT_STAF_JAM_ = o.BATAS_EDIT_STAF_JAM_; if ('PRIORITAS_EV_' in o) PRIORITAS_EV_ = o.PRIORITAS_EV_; if ('NAMA_FOLDER_BACKUP_' in o) NAMA_FOLDER_BACKUP_ = o.NAMA_FOLDER_BACKUP_; if ('SIMPAN_BACKUP_' in o) SIMPAN_BACKUP_ = o.SIMPAN_BACKUP_; if ('KUNCI_PERUSAHAAN_' in o) KUNCI_PERUSAHAAN_ = o.KUNCI_PERUSAHAAN_; if ('JENIS_KIRIMAN' in o) JENIS_KIRIMAN = o.JENIS_KIRIMAN; if ('STATUS_KIRIMAN' in o) STATUS_KIRIMAN = o.STATUS_KIRIMAN; if ('MAKS_RENCANA_HARI' in o) MAKS_RENCANA_HARI = o.MAKS_RENCANA_HARI; if ('HARI_BELUM_FOTO' in o) HARI_BELUM_FOTO = o.HARI_BELUM_FOTO; if ('ARAH_KAS' in o) ARAH_KAS = o.ARAH_KAS; if ('JENIS_KAS' in o) JENIS_KAS = o.JENIS_KAS; if ('STATUS_KAS' in o) STATUS_KAS = o.STATUS_KAS; if ('METODE_KAS' in o) METODE_KAS = o.METODE_KAS; if ('METODE_SALDO_AWAL' in o) METODE_SALDO_AWAL = o.METODE_SALDO_AWAL; if ('KAS_MUNDUR_HARI' in o) KAS_MUNDUR_HARI = o.KAS_MUNDUR_HARI; if ('STATUS_SARING' in o) STATUS_SARING = o.STATUS_SARING; if ('KATALOG_LAP' in o) KATALOG_LAP = o.KATALOG_LAP; if ('JUDUL_LAP' in o) JUDUL_LAP = o.JUDUL_LAP; if ('NAMA_BULAN_LAP' in o) NAMA_BULAN_LAP = o.NAMA_BULAN_LAP; if ('GRUP_STOK_LAP' in o) GRUP_STOK_LAP = o.GRUP_STOK_LAP; if ('NAMA_STATUS_DOK' in o) NAMA_STATUS_DOK = o.NAMA_STATUS_DOK; if ('BANGUN_LAP_' in o) BANGUN_LAP_ = o.BANGUN_LAP_; },
    vars: function () { return { APP: APP, SHEET: SHEET, HEADER: HEADER, JENIS_PENERIMAAN: JENIS_PENERIMAAN, JENIS_PENGIRIMAN: JENIS_PENGIRIMAN, STATUS_TRANSFER: STATUS_TRANSFER, MESIN: MESIN, JENIS_SHIFT: JENIS_SHIFT, STATUS_SHIFT: STATUS_SHIFT, STATUS_TUTUP: STATUS_TUTUP, DAFTAR_SHIFT: DAFTAR_SHIFT, JAM_SHIFT: JAM_SHIFT, STATUS_OPNAME_PROD: STATUS_OPNAME_PROD, STATUS_DAUR: STATUS_DAUR, JENIS_DAUR_DETAIL: JENIS_DAUR_DETAIL, JENIS_PERMINTAAN: JENIS_PERMINTAAN, STATUS_PERMINTAAN: STATUS_PERMINTAAN, MAKS_MUNDUR_HARI: MAKS_MUNDUR_HARI, STATUS_PO: STATUS_PO, STATUS_INVOICE: STATUS_INVOICE, STATUS_SO: STATUS_SO, KATEGORI_ITEM: KATEGORI_ITEM, KUALITAS: KUALITAS, NAMA_KUALITAS: NAMA_KUALITAS, PERAN: PERAN, MODUL: MODUL, DAFTAR_MODUL: DAFTAR_MODUL, NAMA_MODUL: NAMA_MODUL, LOKASI: LOKASI, DEFAULT_SUSUT_CHASSEN_PERSEN: DEFAULT_SUSUT_CHASSEN_PERSEN, DEFAULT_TOLERANSI_CHASSEN_PERSEN: DEFAULT_TOLERANSI_CHASSEN_PERSEN, DUMMY_ITEM: DUMMY_ITEM, DUMMY_SUPPLIER: DUMMY_SUPPLIER, DUMMY_CUSTOMER: DUMMY_CUSTOMER, DUMMY_PENGGUNA: DUMMY_PENGGUNA, DEFAULT_SETTING: DEFAULT_SETTING, RPC_WL: RPC_WL, KOLOM_TANGGAL_: KOLOM_TANGGAL_, MEMO_BACA_: MEMO_BACA_, BATCH_DICOBA_: BATCH_DICOBA_, KOLOM_WAKTU_: KOLOM_WAKTU_, SERIAL_EPOCH_: SERIAL_EPOCH_, ID_URUT_: ID_URUT_, JENIS_RIWAYAT: JENIS_RIWAYAT, BATAS_EDIT_STAF_JAM_: BATAS_EDIT_STAF_JAM_, PRIORITAS_EV_: PRIORITAS_EV_, NAMA_FOLDER_BACKUP_: NAMA_FOLDER_BACKUP_, SIMPAN_BACKUP_: SIMPAN_BACKUP_, KUNCI_PERUSAHAAN_: KUNCI_PERUSAHAAN_, JENIS_KIRIMAN: JENIS_KIRIMAN, STATUS_KIRIMAN: STATUS_KIRIMAN, MAKS_RENCANA_HARI: MAKS_RENCANA_HARI, HARI_BELUM_FOTO: HARI_BELUM_FOTO, ARAH_KAS: ARAH_KAS, JENIS_KAS: JENIS_KAS, STATUS_KAS: STATUS_KAS, METODE_KAS: METODE_KAS, METODE_SALDO_AWAL: METODE_SALDO_AWAL, KAS_MUNDUR_HARI: KAS_MUNDUR_HARI, STATUS_SARING: STATUS_SARING, KATALOG_LAP: KATALOG_LAP, JUDUL_LAP: JUDUL_LAP, NAMA_BULAN_LAP: NAMA_BULAN_LAP, GRUP_STOK_LAP: GRUP_STOK_LAP, NAMA_STATUS_DOK: NAMA_STATUS_DOK, BANGUN_LAP_: BANGUN_LAP_ }; }
  };
}
