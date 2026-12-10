/* v13.7 (James, 9 Des 2026): laporan keuangan satu per satu seperti buatan akuntansi, dengan saringan, PDF per laporan.
   - Rekap penjualan / pembelian per surat jalan (satu SJ dengan dua SO = satu baris), nilai = kg × harga SO / harga penerimaan.
   - Saringan: customer / supplier, status bayar, hanya lewat jatuh tempo, jenis uang (SO-PO / lain-lain), tahun.
   - Uang masuk / pengeluaran ikut lain-lain; saldo awal tidak dihitung.
   - Akses tetap modul KEUANGAN. */
const fs=require('fs');
let src=fs.readFileSync(__dirname+'/harness.js','utf8').replace("return 'pemilik@contoh.co.id';","return '';");
fs.writeFileSync(__dirname + '/.h137.js', src);
const {ctx}=require(__dirname + '/.h137.js');
let pass=0,fail=0;
const ok=(l,c,e)=>{c?(pass++,console.log('  ✓',l)):(fail++,console.log('  ✗',l,e===undefined?'':JSON.stringify(e)))};
function tolak(label, fn, pola){ let e=''; try{ fn(); }catch(x){ e=String(x.message||x); } ok(label, pola.test(e), e); }
ctx.setupSistem();
const SM={nama:'Deny',pin:'3322'}, YS={nama:'Yansen',pin:'2211'}, STAF={nama:'Staff Gudang',pin:'1111'};
const SUP='PT Sumber Biji Plastik', SUP2='CV Pigmen Jaya', CUS='PT Nursery Hijau Lestari', CUS2='Toko Tani Sejahtera';
const KW='RM-BP-KW', FG='FG-PB-KW';
const SH=ctx.SHEET, baca=(n)=>ctx.baca_(n);
const hari=ctx.tglStr_(new Date()), bulan=hari.slice(0,7), awal=bulan+'-01', tahun=hari.slice(0,4);
const lap=(p)=>ctx.laporanKeuangan(YS,p);

console.log('— Data: PO, penerimaan, SO, pengiriman, pembayaran —');
const po=ctx.simpanPo({supplier:SUP, tanggal:hari, perkiraanDatang:hari, topHari:30, baris:[{kode:KW, qty:1000, harga:13000}]}, YS);
const po2=ctx.simpanPo({supplier:SUP2, tanggal:hari, perkiraanDatang:hari, topHari:0, baris:[{kode:KW, qty:100, harga:12000}]}, YS);
ctx.simpanPenerimaan({jenis:'MASUK', supplier:SUP, tanggal:hari, noSuratJalan:'SJB/1', baris:[{kode:KW, qty:600, idPo:po.ids[0]}], ident:YS});
ctx.simpanPenerimaan({jenis:'MASUK', supplier:SUP2, tanggal:hari, noSuratJalan:'SJB/2', baris:[{kode:KW, qty:100, idPo:po2.ids[0]}], ident:YS});
ctx.simpanPenerimaan({jenis:'MASUK', supplier:SUP, tanggal:hari, noSuratJalan:'SJB/3', baris:[{kode:FG, qty:5000}], ident:YS});   // tanpa PO (stok barang jadi untuk dikirim)
const s1=ctx.simpanSo({customer:CUS, tanggal:hari, tanggalKirim:hari, topHari:0, baris:[{kode:FG, qty:500, harga:20000}]}, SM);
const s2=ctx.simpanSo({customer:CUS, tanggal:hari, tanggalKirim:hari, topHari:0, baris:[{kode:FG, qty:25, harga:19300}]}, SM);
const s3=ctx.simpanSo({customer:CUS2, tanggal:hari, tanggalKirim:hari, topHari:30, baris:[{kode:FG, qty:700, harga:20678.57}]}, SM);
/* satu surat jalan untuk dua SO customer yang sama */
ctx.kirimLangsung({jenis:'CUSTOMER', tujuan:CUS, tanggalKirim:hari, baris:[{kode:FG, qty:500, idSo:s1.ids[0]}, {kode:FG, qty:25, idSo:s2.ids[0]}]}, YS);
ctx.kirimLangsung({jenis:'CUSTOMER', tujuan:CUS2, tanggalKirim:hari, baris:[{kode:FG, qty:700, idSo:s3.ids[0]}]}, YS);
const nilai1=500*20000, nilai2=25*19300, nilai3=Math.round(700*20678.57);
ctx.simpanKas({jenis:'SO', ref:s1.noSo, jumlah:nilai1}, YS);
ctx.simpanKas({jenis:'SO', ref:s2.noSo, jumlah:nilai2}, YS);
ctx.simpanKas({jenis:'SO', ref:s3.noSo, jumlah:4000000, metode:'TUNAI'}, YS);          // DP
ctx.simpanKas({jenis:'PO', ref:po2.noPo, jumlah:1200000}, YS);
ctx.simpanKas({jenis:'LAIN', arah:'KELUAR', kategori:'Listrik & air', pihak:'PLN', jumlah:800000}, YS);
ctx.simpanKas({jenis:'LAIN', arah:'MASUK', kategori:'Penjualan BS', pihak:'Pengepul', jumlah:300000}, YS);
const batal=ctx.simpanKas({jenis:'LAIN', arah:'KELUAR', kategori:'Listrik & air', pihak:'PLN', jumlah:999999}, YS);
ctx.batalkanKas(batal.id, 'salah ketik', YS);
ok('data siap', !!s3.noSo && !!po.noPo);

console.log('— Rekap penjualan —');
{ const r=lap({jenis:'REKAP_JUAL', dari:awal, sampai:hari});
  ok('satu baris per surat jalan: 2 baris (SJ dengan dua SO digabung)', r.baris.length===2, r.baris.map(b=>b.no));
  const g=r.baris.find(b=>b.pihak===CUS);
  ok('baris gabungan: kedua nomor SO, 525 kg, nilai = jumlah keduanya, satu barang', g && g.no.indexOf(s1.noSo)>=0 && g.no.indexOf(s2.noSo)>=0 && g.kg===525 && g.jumlah===nilai1+nilai2 && g.barang.length===1 && g.barang[0].kg===525, g);
  ok('total kg & nilai; sama dengan penjualan laporan bulanan', r.totalKg===1225 && r.total===nilai1+nilai2+nilai3 && r.total===ctx.laporanBulanan_(bulan).penjualan, [r.total, ctx.laporanBulanan_(bulan).penjualan]);
  ok('status bayar per baris: lunas vs dibayar sebagian; tempo ikut', g.statusBayar==='LUNAS' && r.baris.find(b=>b.pihak===CUS2).statusBayar==='SEBAGIAN' && r.baris.find(b=>b.pihak===CUS2).topHari===30);
  ok('saring belum lunas → hanya customer 2', (b=>b.length===1 && b[0].pihak===CUS2)(lap({jenis:'REKAP_JUAL', dari:awal, sampai:hari, status:'BELUM'}).baris));
  ok('saring sudah lunas → hanya customer 1', (b=>b.length===1 && b[0].pihak===CUS)(lap({jenis:'REKAP_JUAL', dari:awal, sampai:hari, status:'LUNAS'}).baris));
  const c=lap({jenis:'REKAP_JUAL', dari:awal, sampai:hari, pihak:CUS2});
  ok('saring customer: hanya dia, total ikut, daftar nama tetap lengkap untuk pilihan', c.baris.length===1 && c.total===nilai3 && c.pihakList.length===2 && c.saring.pihak===CUS2, c.pihakList);
  ok('rincian per barang', r.perBarang.length===1 && r.perBarang[0].kg===1225);
  ok('rentang lain (tahun lalu) kosong', lap({jenis:'REKAP_JUAL', dari:(Number(tahun)-1)+'-01-01', sampai:(Number(tahun)-1)+'-12-31'}).baris.length===0); }

console.log('— Rekap pembelian —');
{ const r=lap({jenis:'REKAP_BELI', dari:awal, sampai:hari});
  ok('2 penerimaan dari PO; nilai = kg × harga', r.baris.length===2 && r.total===600*13000+100*12000 && r.totalKg===700, [r.total, r.baris.length]);
  ok('barang masuk tanpa PO dicatat terpisah (5.000 kg, tidak ada harga)', r.tanpaDokKg===5000);
  ok('status bayar PO: belum (TOP 30) vs lunas (cash)', r.baris.find(b=>b.pihak===SUP).statusBayar==='BELUM' && r.baris.find(b=>b.pihak===SUP2).statusBayar==='LUNAS');
  ok('saring supplier', lap({jenis:'REKAP_BELI', dari:awal, sampai:hari, pihak:SUP2}).total===1200000); }

console.log('— Uang masuk / pengeluaran —');
{ const k=lap({jenis:'BAYAR_KELUAR', dari:awal, sampai:hari});
  ok('pengeluaran: PO + lain-lain, yang batal tidak ikut', k.baris.length===2 && k.total===1200000+800000, k.baris);
  const bp=k.baris.find(b=>b.jenis==='PO');
  ok('pembayaran PO membawa isi barangnya (untuk keterangan seperti "pembayaran biji 100 kg")', bp && /100 kg/.test(bp.isi) && bp.ref===po2.noPo, bp);
  ok('saring jenis: PO saja / lain-lain saja', lap({jenis:'BAYAR_KELUAR', dari:awal, sampai:hari, sumber:'DOK'}).total===1200000 && lap({jenis:'BAYAR_KELUAR', dari:awal, sampai:hari, sumber:'LAIN'}).total===800000);
  ok('saring nama penerima', lap({jenis:'BAYAR_KELUAR', dari:awal, sampai:hari, pihak:'PLN'}).baris.length===1);
  const m=lap({jenis:'BAYAR_MASUK', dari:awal, sampai:hari});
  ok('uang masuk: SO + lain-lain', m.total===nilai1+nilai2+4000000+300000 && m.baris.length===4, [m.total]);
  ctx.saldoAwalKas({sampai:hari, kecuali:[s1.noSo, s2.noSo], jenis:'PO'});
  ok('saldo awal tidak ikut uang keluar', lap({jenis:'BAYAR_KELUAR', dari:awal, sampai:hari}).total===2000000); }

console.log('— Piutang / hutang dengan saringan, arus kas per nama —');
{ const p=lap({jenis:'PIUTANG'});
  ok('piutang: customer 2 sisa nilai − DP', p.total===nilai3-4000000 && p.grup.length===1, p.total);
  ok('piutang saring customer lain → kosong', lap({jenis:'PIUTANG', pihak:CUS}).total===0);
  ok('piutang hanya lewat tempo → kosong (tempo 30 hari belum lewat)', lap({jenis:'PIUTANG', lewat:true}).total===0 && lap({jenis:'PIUTANG', lewat:true}).uangMuka.length===0);
  const k=lap({jenis:'KAS', dari:awal, sampai:hari, pihak:'PLN'});
  ok('arus kas per nama: hanya PLN', k.keluar===800000 && k.masuk===0 && k.baris.length===1 && k.rincian.length===1); }

console.log('— Per bulan dalam setahun —');
{ const t=lap({jenis:'TAHUNAN', tahun:tahun}), b=t.bulan[Number(bulan.slice(5))-1];
  ok('12 bulan; bulan ini = rekap penjualan & pembelian', t.bulan.length===12 && b.jual===nilai1+nilai2+nilai3 && b.jualKg===1225 && b.beli===600*13000+100*12000, b);
  ok('uang masuk / keluar bulan ini tanpa saldo awal', b.masuk===nilai1+nilai2+4000000+300000 && b.keluar===2000000, b);
  ok('total setahun = jumlah bulan', t.total.jual===t.bulan.reduce((s,x)=>s+x.jual,0));
  ok('tahun lain kosong', lap({jenis:'TAHUNAN', tahun:String(Number(tahun)-1)}).total.jual===0); }

console.log('— PDF & akses —');
{ const d=ctx.buatLaporanKeuangan({jenis:'REKAP_JUAL', dari:awal, sampai:hari, pihak:CUS2, status:'BELUM'}, YS), pub=ctx.ambilDokumenPublik_(d.token);
  ok('rekap jadi dokumen ber-token dengan saringan tersimpan', /^LAP\/REKAP_JUAL\//.test(d.nomor) && pub.judul==='REKAP PENJUALAN' && pub.data.saring.pihak===CUS2 && pub.data.saring.status==='BELUM' && pub.data.baris.length===1, pub && pub.data.saring);
  const d2=ctx.buatLaporanKeuangan({jenis:'TAHUNAN', tahun:tahun}, YS);
  ok('laporan tahunan: judul membawa tahun', d2.judul==='TOTAL PENJUALAN & PEMBELIAN '+tahun);
  tolak('STAF: rekap ditolak', ()=>ctx.laporanKeuangan(STAF,{jenis:'REKAP_JUAL'}), /akses Keuangan/);
  tolak('Deny (tanpa Keuangan): rekap ditolak', ()=>ctx.laporanKeuangan(SM,{jenis:'TAHUNAN'}), /akses Keuangan/);
  tolak('jenis tidak dikenal ditolak', ()=>lap({jenis:'NGAWUR'}), /tidak dikenal/); }

fs.unlinkSync(__dirname+'/.h137.js');
console.log('\n================ '+pass+' lulus, '+fail+' gagal ================');
process.exit(fail?1:0);
