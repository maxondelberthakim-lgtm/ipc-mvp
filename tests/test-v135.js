/* v13.5 (Max 8 Des 2026): PO dan SO yang sudah selesai bisa diubah dan dihapus.
   - Ubah: baris SELESAI boleh diubah. Harga PO ikut ke penerimaannya; harga SO ikut ke penjualan. Bulan tertutup → harga ditolak.
     Barang boleh diganti selama belum ada penerimaan / pengiriman (SO: juga belum dijadwalkan di DO).
   - Hapus: baris / seluruh PO-SO. Penerimaan / pengiriman ikut dibatalkan hanya dengan persetujuan (opsi) dan akses Gudang.
     DO tanpa baris → dibatalkan + surat jalan mati; DO campuran → total & rincian menyesuaikan. Semua baris dibatalkan →
     dokumen PO / SO / invoice ikut dibatalkan. Semua dicek dulu: tidak ada yang setengah jalan. */
const fs=require('fs');
let src=fs.readFileSync(__dirname+'/harness.js','utf8').replace("return 'pemilik@contoh.co.id';","return '';");
fs.writeFileSync(__dirname + '/.h135.js', src);
const {ctx}=require(__dirname + '/.h135.js');
let pass=0,fail=0;
const ok=(l,c,e)=>{c?(pass++,console.log('  ✓',l)):(fail++,console.log('  ✗',l,e===undefined?'':JSON.stringify(e)))};
function tolak(label, fn, pola){ let e=''; try{ fn(); }catch(x){ e=String(x.message||x); } ok(label, pola.test(e), e); }
ctx.setupSistem();
const SPV={nama:'Manager',pin:'1357'}, SM={nama:'Deny',pin:'3322'}, YS={nama:'Yansen',pin:'2211'}, STAF={nama:'Staff Gudang',pin:'1111'}, ADM={nama:'Admin',pin:'1234'};
const SUP='PT Sumber Biji Plastik', CUS='PT Nursery Hijau Lestari';
const KW='RM-BP-KW', SUPB='RM-BP-SUP', SPLB='RM-BP-SPL', FG='FG-PB-KW', FGS='FG-PB-SUP', FGP='FG-PB-SPL';
const SH=ctx.SHEET, baca=(n)=>ctx.baca_(n);
const hari=ctx.tglStr_(new Date()), N=hari.slice(0,7), B=ctx.bulanSebelum_(N), tB=(d)=>B+'-'+String(d).padStart(2,'0');
const stok=(k)=>{ const s=ctx.hitungStokSemua_()[k]; return s ? s.gbj : 0; };
const po_=(id)=>baca(SH.PO).find(r=>r.ID===id), so_=(id)=>baca(SH.SO).find(r=>r.ID===id), rcv_=(id)=>baca(SH.PENERIMAAN).find(r=>r.ID===id);
const out_=(idSo)=>baca(SH.PENGIRIMAN).filter(r=>r.ID_SO===idSo), kir_=(id)=>baca(SH.KIRIMAN).find(r=>r.ID===id);
const dok_=(id)=>baca(SH.DOKUMEN).find(r=>r.ID===id), log_=(a)=>baca(SH.LOG).filter(l=>l.Aksi===a);
ok('RPC hapusPo & hapusSo terdaftar', ctx.RPC_WL.hapusPo===1 && ctx.RPC_WL.hapusSo===1);
ctx.simpanPengguna({nama:'Pembeli', peran:'SUPERVISOR', pin:'5566', akses:'PO'}, ADM);
const PB={nama:'Pembeli', pin:'5566'};

console.log('— PO selesai: ubah —');
const po=ctx.simpanPo({supplier:SUP, tanggal:hari, topHari:0, baris:[{kode:KW, qty:1000, harga:12000}, {kode:SUPB, qty:500, harga:15000}]}, YS);
const [poKW, poSUP]=po.ids;
const rc=ctx.simpanPenerimaan({jenis:'MASUK', supplier:SUP, tanggal:hari, noSuratJalan:'SJ/135/1', baris:[{kode:KW, qty:1000, idPo:poKW}], ident:YS});
const dpo=ctx.buatDokumen({jenis:'PO', ref:po.noPo}, YS);
ok('baris KW diterima penuh → SELESAI; dokumen PO aktif', po_(poKW).Status==='SELESAI' && dok_(dpo.id).Status==='AKTIF');
{ const r=ctx.ubahPo(poKW, {harga:12500}, YS), t=rcv_(rc.ids[0]);
  ok('ubah harga baris SELESAI 12.000 → 12.500: penerimaannya ikut (harga + catatan)', r.ok && r.penerimaanIkut===1 && t.Harga_Per_Kg===12500 && /harga ikut PO/.test(t.Log_Edit), [r, t.Harga_Per_Kg, t.Log_Edit]);
  ok('… nilai stok & pembelian bulan ini memakai harga baru', Math.abs(ctx.hitungRata_().pos[KW].rata-12500)<0.01 && ctx.laporanBulanan_(N).pembelian===12500000, [ctx.hitungRata_().pos[KW].rata, ctx.laporanBulanan_(N).pembelian]); }
ok('ubah qty baris SELESAI 1000 → 1200 → SEBAGIAN, kembali 1000 → SELESAI', ctx.ubahPo(poKW,{qty:1200},YS).ok && po_(poKW).Status==='SEBAGIAN' && ctx.ubahPo(poKW,{qty:1000},YS).ok && po_(poKW).Status==='SELESAI');
tolak('ganti barang di baris yang sudah diterima ditolak', ()=>ctx.ubahPo(poKW,{kode:SPLB},YS), /sudah ada penerimaan/);
{ const r=ctx.ubahPo(poSUP,{kode:SPLB},YS), x=po_(poSUP);
  ok('ganti barang di baris yang belum diterima: Super A1 → Super Plus', r.ok && x.Kode_Item===SPLB && /Super Plus/.test(x.Nama_Item) && r.log.some(l=>/^barang:/.test(l)), [r, x.Kode_Item, x.Nama_Item]); }
tolak('ganti ke barang yang tidak ada ditolak', ()=>ctx.ubahPo(poSUP,{kode:'TIDAK-ADA'},YS), /tidak dikenal/);

console.log('\n— PO selesai: hapus —');
tolak('batalkan baris yang sudah diterima tanpa persetujuan → ditolak, pesan menyebut penerimaan ikut batal', ()=>ctx.batalkanPo(poKW,'salah',YS), /sudah ada penerimaan.*ikut dibatalkan/);
tolak('akun PO tanpa akses Gudang tidak boleh ikut membatalkan penerimaan', ()=>ctx.batalkanPo(poKW,'salah',PB,{ikutPenerimaan:true}), /akses Gudang/);
const rt=ctx.simpanPenerimaan({jenis:'RETUR', supplier:SUP, tanggal:hari, noSuratJalan:'RTR/135', baris:[{kode:KW, qty:50, idAsal:rc.ids[0]}], ident:YS});
tolak('penerimaan yang sudah ada retur ke supplier → ditolak', ()=>ctx.batalkanPo(poKW,'salah',YS,{ikutPenerimaan:true}), /retur/);
ctx.tinjauTransfer(rt.ids[0],'batal','uji v13.5',YS);
const inv=ctx.simpanInvoice({noPo:po.noPo, noInvoice:'INV-135', totalInvoice:12500000}, YS);
tolak('PO yang sudah ada invoice supplier (menunggu) → ditolak', ()=>ctx.batalkanPo(poKW,'salah',YS,{ikutPenerimaan:true}), /invoice supplier/);
ctx.validasiInvoice(inv.id,'tolak',null,'uji v13.5',YS);
{ const s0=stok(KW), r=ctx.batalkanPo(poKW,'PO dobel',YS,{ikutPenerimaan:true}), t=rcv_(rc.ids[0]);
  ok('dengan persetujuan + akses Gudang: penerimaan 1000 kg ikut dibatalkan, stok KW turun 1000', r.ok && r.penerimaanDibatalkan===1 && r.kg===1000 && t.Status==='DIBATALKAN' && /PO .* dihapus: PO dobel/.test(t.Catatan_Tinjau) && Math.abs(stok(KW)-(s0-1000))<1e-6, [r, t.Status, s0, stok(KW)]);
  ok('… baris PO DIBATALKAN, diterima 0, log PO_BATAL + REVIEW', po_(poKW).Status==='DIBATALKAN' && Number(po_(poKW).Qty_Diterima_Kg)===0 && log_('PO_BATAL').some(l=>l.Referensi===poKW) && log_('REVIEW').some(l=>l.Referensi===rc.ids[0]));
  ok('… dokumen PO tetap aktif karena masih ada baris aktif', dok_(dpo.id).Status==='AKTIF' && r.dokumenDibatalkan===0); }
{ const r=ctx.hapusPo(po.noPo,'tidak jadi beli',YS);
  ok('hapus PO (baris sisa belum diterima): semua baris batal, dokumen PO ikut dibatalkan', r.ok && r.baris===1 && po_(poSUP).Status==='DIBATALKAN' && r.dokumenDibatalkan===1 && dok_(dpo.id).Status==='DIBATALKAN' && log_('PO_HAPUS').some(l=>l.Referensi===po.noPo), [r, dok_(dpo.id).Status]); }
tolak('hapus PO yang sudah dibatalkan semua → ditolak', ()=>ctx.hapusPo(po.noPo,'lagi',YS), /tidak ditemukan|sudah dibatalkan/);
const po2=ctx.simpanPo({supplier:SUP, tanggal:hari, topHari:0, baris:[{kode:KW, qty:300, harga:12000}, {kode:SUPB, qty:200, harga:15000}]}, YS);
const rc2=ctx.simpanPenerimaan({jenis:'MASUK', supplier:SUP, tanggal:hari, noSuratJalan:'SJ/135/2', baris:[{kode:KW, qty:300, idPo:po2.ids[0]}, {kode:SUPB, qty:200, idPo:po2.ids[1]}], ident:YS});
tolak('hapus PO selesai tanpa persetujuan → ditolak', ()=>ctx.hapusPo(po2.noPo,'dobel',YS), /konfirmasi/);
ok('… tidak ada yang berubah (semua baris tetap SELESAI, penerimaan aktif)', po2.ids.every(id=>po_(id).Status==='SELESAI') && rc2.ids.every(id=>rcv_(id).Status!=='DIBATALKAN'));
tolak('STAF tidak boleh menghapus PO', ()=>ctx.hapusPo(po2.noPo,'dobel',STAF,{ikutPenerimaan:true}), /Manager|Admin/);
{ const k0=stok(KW), s0=stok(SUPB), r=ctx.hapusPo(po2.noPo,'PO dobel',YS,{ikutPenerimaan:true});
  ok('hapus PO selesai dengan persetujuan: 2 baris + 2 penerimaan batal, stok KW −300, A1 −200', r.ok && r.baris===2 && r.penerimaanDibatalkan===2 && r.kg===500 && po2.ids.every(id=>po_(id).Status==='DIBATALKAN') && rc2.ids.every(id=>rcv_(id).Status==='DIBATALKAN') && Math.abs(stok(KW)-(k0-300))<1e-6 && Math.abs(stok(SUPB)-(s0-200))<1e-6, r); }

console.log('\n— SO selesai: ubah —');
ctx.simpanOpname({baris:[{kode:FG, fisik:5000}, {kode:FGP, fisik:1000}], catatan:'uji v13.5'}, ADM);
const so=ctx.simpanSo({customer:CUS, tanggal:hari, tanggalKirim:hari, topHari:0, baris:[{kode:FG, qty:300, harga:20000}, {kode:FGS, qty:200, harga:22000}, {kode:FG, qty:100, harga:20000}]}, SM);
const [s1, s2, s3]=so.ids;
const so2=ctx.simpanSo({customer:CUS, tanggal:hari, tanggalKirim:hari, topHari:0, baris:[{kode:FG, qty:50, harga:20000}]}, SM);
const k1=ctx.kirimLangsung({jenis:'CUSTOMER', tujuan:CUS, tanggalKirim:hari, baris:[{kode:FG, qty:300, idSo:s1}]}, YS);
const k2=ctx.kirimLangsung({jenis:'CUSTOMER', tujuan:CUS, tanggalKirim:hari, baris:[{kode:FG, qty:100, idSo:s3}, {kode:FG, qty:50, idSo:so2.ids[0]}]}, YS);
const sjDok=(kid)=>baca(SH.DOKUMEN).find(d=>d.Jenis==='SJ' && String(d.Ref)===kid && d.Status!=='DIGANTI');
const dso=ctx.buatDokumen({jenis:'SO', ref:so.noSo}, SM), dinv=ctx.buatDokumen({jenis:'INVOICE', ref:so.noSo}, SM);
ok('SO: baris 1 & 3 SELESAI; DO1 (1 baris) dan DO2 (campur 2 SO) DIKIRIM; SJ, dokumen SO & invoice aktif', so_(s1).Status==='SELESAI' && so_(s3).Status==='SELESAI' && kir_(k1.id).Status==='DIKIRIM' && kir_(k2.id).Status==='DIKIRIM' && sjDok(k1.id).Status==='AKTIF' && dok_(dso.id).Status==='AKTIF' && dok_(dinv.id).Status==='AKTIF');
{ const r=ctx.ubahSo(s1,{harga:21000},SM);
  ok('ubah harga baris SELESAI (Deny, modul SO): penjualan bulan ini ikut', r.ok && ctx.laporanBulanan_(N).penjualan===300*21000+100*20000+50*20000, ctx.laporanBulanan_(N).penjualan); }
tolak('ganti barang di baris yang sudah dikirim ditolak', ()=>ctx.ubahSo(s1,{kode:FGP},SM), /sudah ada pengiriman/);
{ const r=ctx.ubahSo(s2,{kode:FGP},SM);
  ok('ganti barang baris belum dikirim: Polybag Super → Super Plus', r.ok && so_(s2).Kode_Item===FGP && /Super Plus/.test(so_(s2).Nama_Item), [r, so_(s2).Kode_Item]); }
{ const d=ctx.siapkanKiriman({jenis:'CUSTOMER', tujuan:CUS, baris:[{idSo:s2, qty:50}]}, YS);
  tolak('baris yang sudah dijadwalkan di DO draft: barang tidak bisa diganti', ()=>ctx.ubahSo(s2,{kode:FGS},SM), /dijadwalkan di DO/);
  ctx.batalkanKiriman(d.id,'uji v13.5',YS); }

console.log('\n— SO selesai: hapus —');
tolak('batalkan baris yang sudah dikirim tanpa persetujuan → ditolak', ()=>ctx.batalkanSo(s1,'salah',SM), /Sudah ada pengiriman.*ikut dibatalkan/);
tolak('Deny (SO saja, tanpa Gudang) tidak boleh ikut membatalkan pengiriman', ()=>ctx.batalkanSo(s1,'salah',SM,{ikutPengiriman:true}), /akses Gudang/);
{ const f0=stok(FG), r=ctx.batalkanSo(s1,'SO dobel',YS,{ikutPengiriman:true});
  ok('dengan persetujuan + Gudang: pengiriman 300 kg batal, stok polybag KW kembali 300', r.ok && r.pengirimanDibatalkan===1 && r.kg===300 && out_(s1).every(x=>x.Status==='DIBATALKAN') && Math.abs(stok(FG)-(f0+300))<1e-6, [r, f0, stok(FG)]);
  ok('… baris SO DIBATALKAN, dikirim 0; DO1 tanpa baris lagi → DIBATALKAN + surat jalannya mati', so_(s1).Status==='DIBATALKAN' && Number(so_(s1).Qty_Dikirim_Kg)===0 && kir_(k1.id).Status==='DIBATALKAN' && sjDok(k1.id).Status==='DIBATALKAN', [kir_(k1.id).Status, sjDok(k1.id).Status]);
  ok('… laporan: penjualan bulan ini turun 300 kg', ctx.laporanBulanan_(N).penjualanKg===150, ctx.laporanBulanan_(N).penjualanKg); }
{ const r=ctx.batalkanSo(s3,'salah baris',YS,{ikutPengiriman:true}), k=kir_(k2.id), det=baca(SH.KIRIMAN_DETAIL).filter(d=>d.ID_Kiriman===k2.id);
  ok('DO campuran: satu baris batal → DO tetap DIKIRIM, total 50 kg, rincian tinggal baris SO lain', r.ok && k.Status==='DIKIRIM' && Number(k.Total_Kg)===50 && det.length===1 && det[0].ID_SO===so2.ids[0] && sjDok(k2.id).Status==='AKTIF' && /dibatalkan karena SO dihapus/.test(k.Log_Edit), [k.Status, k.Total_Kg, det.map(d=>d.ID_SO)]); }
{ const r=ctx.hapusSo(so.noSo,'batal semua',SM);
  ok('hapus SO (baris sisa belum dikirim) oleh Deny: dokumen SO + invoice ikut dibatalkan', r.ok && r.baris===1 && so_(s2).Status==='DIBATALKAN' && r.dokumenDibatalkan===2 && dok_(dso.id).Status==='DIBATALKAN' && dok_(dinv.id).Status==='DIBATALKAN', [r, dok_(dso.id).Status, dok_(dinv.id).Status]); }
tolak('hapus SO yang sudah dikirim oleh Deny → ditolak (perlu Gudang)', ()=>ctx.hapusSo(so2.noSo,'dobel',SM,{ikutPengiriman:true}), /akses Gudang/);
ok('… tidak ada yang berubah', so_(so2.ids[0]).Status==='SELESAI' && out_(so2.ids[0]).every(x=>x.Status!=='DIBATALKAN'));
{ const r=ctx.hapusSo(so2.noSo,'dobel',YS,{ikutPengiriman:true});
  ok('hapus SO oleh Yansen: DO2 kehilangan baris terakhir → DIBATALKAN + surat jalannya mati', r.ok && r.pengirimanDibatalkan===1 && kir_(k2.id).Status==='DIBATALKAN' && sjDok(k2.id).Status==='DIBATALKAN', [r, kir_(k2.id).Status]); }
tolak('STAF tidak boleh menghapus SO', ()=>ctx.hapusSo(so.noSo,'dobel',STAF), /Sales order/);

console.log('\n— Bulan yang sudah ditutup —');
const po3=ctx.simpanPo({supplier:SUP, tanggal:tB(5), topHari:0, baris:[{kode:KW, qty:100, harga:12000}, {kode:SUPB, qty:100, harga:15000}]}, YS);
ctx.simpanPenerimaan({jenis:'MASUK', supplier:SUP, tanggal:tB(6), noSuratJalan:'SJ/135/B', baris:[{kode:KW, qty:100, idPo:po3.ids[0]}], ident:YS});
const rc3=ctx.simpanPenerimaan({jenis:'MASUK', supplier:SUP, tanggal:hari, noSuratJalan:'SJ/135/N', baris:[{kode:SUPB, qty:100, idPo:po3.ids[1]}], ident:YS});
const so3=ctx.simpanSo({customer:CUS, tanggal:tB(5), tanggalKirim:tB(6), topHari:0, baris:[{kode:FG, qty:100, harga:20000}]}, SM);
ctx.kirimLangsung({jenis:'CUSTOMER', tujuan:CUS, tanggalKirim:tB(6), baris:[{kode:FG, qty:100, idSo:so3.ids[0]}]}, YS);
const tb=ctx.tutupBulan(B,'uji v13.5',SPV);
ok('bulan lalu ditutup', tb.ok);
tolak('harga PO dengan penerimaan di bulan tertutup ditolak', ()=>ctx.ubahPo(po3.ids[0],{harga:13000},YS), /bulan yang sudah ditutup/);
ok('… ubah catatan tetap boleh', ctx.ubahPo(po3.ids[0],{catatan:'catatan baru'},YS).berubah===true);
tolak('hapus PO dengan penerimaan di bulan tertutup ditolak', ()=>ctx.hapusPo(po3.noPo,'dobel',YS,{ikutPenerimaan:true}), /bulan yang sudah ditutup/);
ok('… baris lain (bulan ini) tidak ikut berubah — semua dicek dulu', po_(po3.ids[1]).Status==='SELESAI' && rcv_(rc3.ids[0]).Status!=='DIBATALKAN');
tolak('harga SO dengan pengiriman di bulan tertutup ditolak', ()=>ctx.ubahSo(so3.ids[0],{harga:25000},SM), /bulan yang sudah ditutup/);
ok('… ubah catatan SO tetap boleh', ctx.ubahSo(so3.ids[0],{catatan:'catatan baru'},SM).berubah===true);
tolak('hapus SO dengan pengiriman di bulan tertutup ditolak', ()=>ctx.hapusSo(so3.noSo,'dobel',YS,{ikutPengiriman:true}), /bulan yang sudah ditutup/);

console.log('\n— Stok tetap konsisten —');
{ const P=ctx.hitungRata_().pos, S=ctx.hitungStokSemua_();
  const beda=Object.keys(Object.assign({},P,S)).filter(k=>Math.abs((P[k]?P[k].stok:0)-(S[k]?S[k].gbj:0))>1e-6);
  ok('kg di mesin rata-rata = stok fisik untuk semua item sesudah semua pembatalan', beda.length===0, beda); }
ok('daftar SO / PO untuk STAF tetap tanpa harga', !/harga|nilai/i.test(JSON.stringify(ctx.soTerbuka(STAF))) && !/harga|nilai/i.test(JSON.stringify(ctx.poTerbuka(STAF))));

fs.unlinkSync(__dirname+'/.h135.js');
console.log('\n================ '+pass+' lulus, '+fail+' gagal ================');
process.exit(fail?1:0);
