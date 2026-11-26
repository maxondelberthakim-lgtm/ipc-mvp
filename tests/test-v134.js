/* v13.4 (Max 26–27 Nov 2026):
   1. Nilai stok: stok minus TIDAK lagi di-nol-kan. Kekurangan dicatat per item dan dilunasi dulu oleh barang masuk
      berikutnya, jadi kg di mesin rata-rata selalu = stok fisik sistem dan tidak ada "nilai stok hantu".
   2. Susut = yang tidak bisa dipakai lagi (hilang di produksi + susut daur ulang chassen). BS dilaporkan sendiri.
      Selisih stock opname bukan susut. Susut daur ulang dihitung di bulan batch DITERIMA. */
const fs=require('fs');
let src=fs.readFileSync(__dirname+'/harness.js','utf8').replace("return 'pemilik@contoh.co.id';","return '';");
fs.writeFileSync(__dirname + '/.h134.js', src);
const FOTO = 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AKp//2Q==';
const {ctx}=require(__dirname + '/.h134.js');
let pass=0,fail=0;
const ok=(l,c,e)=>{c?(pass++,console.log('  ✓',l)):(fail++,console.log('  ✗',l,e===undefined?'':JSON.stringify(e)))};
function tolak(label, fn, pola){ let e=''; try{ fn(); }catch(x){ e=String(x.message||x); } ok(label, pola.test(e), e); }
ctx.setupSistem();
const SPV={nama:'Manager',pin:'1357'}, MP={nama:'Bastari',pin:'4433'}, SM={nama:'Deny',pin:'3322'}, YS={nama:'Yansen',pin:'2211'}, STAF={nama:'Staff Gudang',pin:'1111'}, ADM={nama:'Admin',pin:'1234'};
const SUP='PT Sumber Biji Plastik', CUS='PT Nursery Hijau Lestari', VENDOR='UD Daur Ulang Makmur';
const KW='RM-BP-KW', ROLL='WIP-ROLL-KW', FG='FG-PB-KW', BS='SCR-BS-KW', DU='RM-BP-DU';
const hariIni = ctx.tglStr_(new Date()), N = hariIni.slice(0,7);
const B = ctx.bulanSebelum_(N);
const tB = (d)=>B+'-'+String(d).padStart(2,'0');
const dekat = (a, b, tol) => Math.abs(a - b) <= (tol === undefined ? 1 : tol);
const pos = (tgl) => ctx.hitungRata_(tgl).pos;
const fisik = (tgl, k) => { const s = ctx.hitungStokSemua_(tgl)[k]; return s ? s.gbj : 0; };
const PROSES = 2500;

console.log('— Bahan baku dipakai melebihi stok, lalu barang masuk —');
const po1 = ctx.simpanPo({supplier:SUP, tanggal:tB(9), topHari:0, baris:[{kode:KW, qty:100, harga:10000}]}, YS);
ctx.simpanPenerimaan({jenis:'MASUK', supplier:SUP, tanggal:tB(10), noSuratJalan:'SJ/134/1', baris:[{kode:KW, qty:100, idPo:po1.ids[0]}], ident:STAF});
ctx.simpanLaporanShift({tanggal:tB(11), shift:'1', blowing:{operator:['Sri'], ambil:[{kode:KW, qty:150}], hasil:[{kualitas:'KW', qty:140}], bs:[{kualitas:'KW', qty:5}]}}, MP);
{ const p = pos(tB(11))[KW];
  ok('biji 100 kg masuk, 150 kg dipakai → stok −50 kg (tidak di-nol-kan), nilai −500.000 @ rata-rata terakhir 10.000', dekat(p.stok, -50, 1e-6) && dekat(p.nilaiBersih, -500000) && dekat(p.rata, 10000) && p.qty === 0 && dekat(p.kurang, 50, 1e-6), p);
  ok('… sama dengan stok fisik sistem dan posisiStokTanggal_', fisik(tB(11), KW) === -50 && ctx.posisiStokTanggal_(tB(11))[KW] === -50, [fisik(tB(11), KW), ctx.posisiStokTanggal_(tB(11))[KW]]);
  const r = pos(tB(11))[ROLL];
  ok('roll 140 kg dinilai (150 × 10.000 + 150 × 2.500) = 1.875.000', dekat(r.stok, 140, 1e-6) && dekat(r.nilaiBersih, 1875000), r); }
const po2 = ctx.simpanPo({supplier:SUP, tanggal:tB(12), topHari:0, baris:[{kode:KW, qty:80, harga:12000}]}, YS);
ctx.simpanPenerimaan({jenis:'MASUK', supplier:SUP, tanggal:tB(12), noSuratJalan:'SJ/134/2', baris:[{kode:KW, qty:80, idPo:po2.ids[0]}], ident:STAF});
{ const p = pos(tB(12))[KW];
  ok('80 kg masuk @ 12.000: 50 kg melunasi kekurangan, sisa 30 kg × 12.000 = 360.000 (mesin lama: 80 kg = 960.000)', dekat(p.stok, 30, 1e-6) && dekat(p.qty, 30, 1e-6) && p.kurang === 0 && p.nilaiKurang === 0 && dekat(p.nilaiBersih, 360000) && dekat(p.rata, 12000), p);
  ok('… stok fisik 30 kg', fisik(tB(12), KW) === 30); }

console.log('\n— Barang jadi dikirim melebihi stok, lalu produksi masuk —');
const hRoll = 1875000 / 140;
ctx.simpanLaporanShift({tanggal:tB(13), shift:'1', cutting:{operator:['Rina'], rollPakai:[{kualitas:'KW', qty:100}], hasil:[{kualitas:'KW', qty:95}], bs:[{kualitas:'KW', qty:3}]}}, MP);
const hPb1 = 100 * hRoll / 95;
const so = ctx.simpanSo({customer:CUS, tanggal:tB(13), tanggalKirim:tB(14), topHari:0, baris:[{kode:FG, qty:150, harga:20000}]}, SM);
const kirim = ctx.simpanPengiriman({jenis:'KELUAR', customer:CUS, tanggal:tB(14), noSuratJalan:'DO/134/1', baris:[{kode:FG, qty:150, idSo:so.ids[0]}], ident:STAF});
{ const f = ctx.hitungRata_(tB(14)), p = f.pos[FG], idK = ctx.baca_(ctx.SHEET.PENGIRIMAN)[0].ID;
  ok('polybag 95 kg, dikirim 150 kg → stok −55 kg, nilai −55 × rata-rata', dekat(p.stok, -55, 1e-6) && dekat(p.nilaiBersih, -55 * hPb1) && fisik(tB(14), FG) === -55, p);
  ok('HPP pengiriman tetap 150 × rata-rata (tidak berubah dari mesin lama)', dekat(f.biaya[idK], 150 * hPb1), [f.biaya[idK], 150 * hPb1]);
  ok('harga rata-rata item yang stoknya minus = rata-rata terakhir, bukan harga master', dekat(ctx.hargaRataItem_(f, FG, ctx.petaItem_()), hPb1), ctx.hargaRataItem_(f, FG, ctx.petaItem_())); }
ctx.simpanLaporanShift({tanggal:tB(15), shift:'1', cutting:{operator:['Rina'], rollPakai:[{kualitas:'KW', qty:40}], hasil:[{kualitas:'KW', qty:36}], bs:[{kualitas:'KW', qty:2}]}}, MP);
const hPb2 = 40 * hRoll / 36;
{ const p = pos(tB(15))[FG];
  ok('produksi 36 kg melunasi kekurangan: stok −19 kg, nilai −19 × rata-rata lama (mesin lama: +36 kg = 535.714)', dekat(p.stok, -19, 1e-6) && p.qty === 0 && dekat(p.nilaiBersih, -19 * hPb1) && fisik(tB(15), FG) === -19, p); }

console.log('\n— Tidak ada nilai stok hantu: kg mesin rata-rata = stok fisik untuk SEMUA item —');
{ const P = pos(), S = ctx.hitungStokSemua_();
  const beda = Object.keys(Object.assign({}, P, S)).filter(k => Math.abs((P[k] ? P[k].stok : 0) - (S[k] ? S[k].gbj : 0)) > 1e-6);
  ok('kg per item sama persis', beda.length === 0, beda.map(k => [k, P[k] && P[k].stok, S[k] && S[k].gbj])); }
const akhir = 30 * 12000 - 19 * hPb1;
{ const nv = ctx.laporanNilaiStok(SPV), b = k => nv.daftar.find(x => x.kode === k);
  ok('laporan nilai stok: polybag tampil −19 kg dengan nilai minus; biji 30 kg = 360.000', b(FG) && b(FG).qty === -19 && b(FG).nilai === Math.round(-19 * hPb1) && b(KW).qty === 30 && b(KW).nilai === 360000, [b(FG), b(KW)]);
  ok('… total = biji 360.000 − polybag minus (BS dinilai 0), 21 kg', nv.total.nilai === Math.round(akhir) && nv.total.qty === 21, nv.total); }
tolak('STAF tidak boleh melihat nilai stok', () => ctx.laporanNilaiStok(STAF), /Manager/);
ok('laporan stok untuk STAF tetap tanpa rupiah (tidak ada nilai / rata / harga / hpp)', !/nilai|rata|harga|hpp/i.test(JSON.stringify(ctx.laporanStok(STAF))), Object.keys(ctx.laporanStok(STAF).daftar[0]));

console.log('\n— Laporan bulanan memakai nilai bersih —');
const lb = ctx.laporanBulanan(B, SPV);
const cogs = 1960000 + 150 * PROSES - akhir;
ok('pembelian 1,96 jt, biaya proses 375.000, nilai stok akhir = nilai bersih, stok akhir 21 kg', lb.pembelian === 1960000 && lb.biayaProses === 375000 && lb.nilaiStokAkhir === Math.round(akhir) && lb.stokAkhirKg === 21, [lb.pembelian, lb.biayaProses, lb.nilaiStokAkhir, Math.round(akhir), lb.stokAkhirKg]);
ok('COGS = pembelian + proses − stok akhir; laba kotor = 3 jt − COGS', lb.cogs === Math.round(cogs) && lb.penjualan === 3000000 && lb.labaKotor === Math.round(3000000 - cogs), [lb.cogs, Math.round(cogs), lb.labaKotor]);
ok('COGS = HPP pengiriman + selisih harga pelunasan (biji 50 × 2.000 + polybag 36 × selisih rata-rata)', dekat(lb.cogs, lb.hppPengiriman + 50 * 2000 + 36 * (hPb2 - hPb1), 2), [lb.cogs, lb.hppPengiriman, 50 * 2000 + 36 * (hPb2 - hPb1)]);
ok('perKategori: BARANG_JADI akhir −19 kg dengan nilai minus (tidak lagi diabaikan)', lb.perKategori.BARANG_JADI && lb.perKategori.BARANG_JADI.akhirKg === -19 && lb.perKategori.BARANG_JADI.akhir === Math.round(-19 * hPb1), lb.perKategori);
{ const ex = ctx.eksporBulanan(B, SPV), csv = ex.files.find(f => f.nama.indexOf('nilai_stok') === 0).csv.split('\r\n');
  const baris = csv.find(l => l.indexOf(FG + ';') === 0 || l.indexOf('﻿' + FG + ';') === 0);
  ok('ekspor nilai stok: baris polybag −19 kg dengan nilai minus', !!baris && baris.split(';')[3] === '-19' && Number(baris.split(';')[5]) === Math.round(-19 * hPb1), baris); }

console.log('\n— Susut = yang tidak bisa dipakai lagi; BS sendiri —');
ok('BS 10 kg = 6,67% bahan masuk (blowing 5 = 3,33%; cutting 5 = 3,57% roll dipakai), rata-rata 3,3 kg per shift', lb.susut.bsKg === 10 && lb.susut.bsPersen === 6.67 && lb.susut.bsBlowingKg === 5 && lb.susut.bsBlowingPersen === 3.33 && lb.susut.bsCuttingKg === 5 && lb.susut.bsCuttingPersen === 3.57 && lb.susut.bsPerShiftKg === 3.3, lb.susut);
ok('hilang di produksi 150 − 131 − 10 − 0 = 9 kg = 6% (blowing 5 kg = 3,33%; cutting 4 kg = 2,86%)', lb.susut.produksiKg === 9 && lb.susut.produksiPersen === 6 && lb.susut.blowingKg === 5 && lb.susut.blowingPersen === 3.33 && lb.susut.cuttingKg === 4 && lb.susut.cuttingPersen === 2.86 && lb.rollPerubahanKg === 0, lb.susut);
ok('belum ada daur ulang → total susut 9 kg = 6%; selisih opname 0', lb.susut.daurKg === 0 && lb.susut.daurBatch === 0 && lb.susut.totalKg === 9 && lb.susut.persen === 6 && lb.susutKg === 9 && lb.susutPersen === 6 && lb.susut.sesiOpname === 0, lb.susut);

console.log('\n— Susut daur ulang dihitung di bulan batch diterima —');
const du = ctx.mulaiDaurUlang({vendor:VENDOR, tanggal:tB(16), scrap:[{kode:BS, qty:10}], foto:FOTO, ident:STAF});
ok('BS 10 kg dikirim ke chassen bulan lalu; belum diterima → susut daur ulang bulan lalu tetap 0', ctx.laporanBulanan(B, SPV).susut.daurKg === 0 && ctx.laporanBulanan(B, SPV).susut.totalKg === 9 && fisik(tB(16), BS) === 0);
const sel = ctx.selesaikanDaurUlang({id:du.id, tanggalTerima:hariIni, hasil:[{kode:DU, qty:9}], biayaJasa:9 * 3500, foto:FOTO, ident:SPV});
ok('diterima 9 kg; biaya jasa total = 9 kg × Rp 3.500 = 31.500 → HPP biji 3.500/kg (BS dinilai 0)', sel.hpp && sel.hpp.jasa === 31500 && sel.hpp.perKg === 3500, sel.hpp);
{ const ln = ctx.laporanBulanan(N, SPV);
  ok('bulan ini: susut daur ulang 10 − 9 = 1 kg = 10% dari BS dikirim, 1 batch, jasa 31.500', ln.susut.daurKg === 1 && ln.susut.daurPersen === 10 && ln.susut.daurScrapKg === 10 && ln.susut.daurHasilKg === 9 && ln.susut.daurBatch === 1 && ln.jasaChassen === 31500, ln.susut);
  ok('… total susut bulan ini = 1 kg (tidak ada produksi); persen 0 karena bahan masuk 0', ln.susut.totalKg === 1 && ln.susut.persen === 0 && ln.susut.produksiKg === 0, ln.susut);
  ok('bulan lalu tidak berubah: susut daur ulang 0, total 9 kg', ctx.laporanBulanan(B, SPV).susut.daurKg === 0 && ctx.laporanBulanan(B, SPV).susut.totalKg === 9); }

console.log('\n— Stock opname menutup stok minus (yang akan terjadi di opname akhir bulan) —');
const op = ctx.simpanOpname({baris:[{kode:FG, fisik:0}], catatan:'opname uji v13.4'}, SPV);
{ const p = pos()[FG], nv = ctx.laporanNilaiStok(SPV), ln = ctx.laporanBulanan(N, SPV);
  ok('opname fisik 0 (sistem −19) → selisih +19 melunasi kekurangan: stok 0, nilai 0', op.ok && dekat(p.stok, 0, 1e-6) && p.kurang === 0 && dekat(p.nilaiBersih, 0), p);
  ok('polybag tidak lagi tampil di nilai stok; total = biji 360.000 + biji daur ulang 31.500', !nv.daftar.some(x => x.kode === FG) && nv.total.nilai === 391500, nv.total);
  ok('selisih opname +19 kg dilaporkan terpisah, TIDAK masuk susut', ln.susut.opnamePlusKg === 19 && ln.susut.opnameMinusKg === 0 && ln.susut.sesiOpname === 1 && ln.susut.totalKg === 1, ln.susut);
  const P = pos(), S = ctx.hitungStokSemua_();
  ok('sesudah opname: kg mesin rata-rata tetap = stok fisik semua item', Object.keys(Object.assign({}, P, S)).every(k => Math.abs((P[k] ? P[k].stok : 0) - (S[k] ? S[k].gbj : 0)) < 1e-6)); }
{ const tb = ctx.tutupBulan(B, 'tutup v13.4', SPV), row = ctx.baca_(ctx.SHEET.TUTUP).find(r => r.ID === tb.id);
  ok('tutup bulan menyimpan susut definisi baru (9 kg, 6%)', tb.ok && tb.susutKg === 9 && row.Susut_Kg === 9 && row.Susut_Persen === 6, [tb.susutKg, row.Susut_Kg, row.Susut_Persen]); }

fs.unlinkSync(__dirname+'/.h134.js');
console.log('\n================ '+pass+' lulus, '+fail+' gagal ================');
process.exit(fail?1:0);
