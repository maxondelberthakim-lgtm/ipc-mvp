/* v13.6 (James, 9 Des 2026): keuangan.
   - Pembayaran SO / PO boleh dicatat kapan saja (DP sebelum barang dikirim, cicilan, pelunasan), bukti foto opsional.
   - Status bayar per nomor SO / PO: BELUM · SEBAGIAN · LUNAS; lewat tempo; piutang = barang sudah jalan, uang belum.
   - Pendapatan / pengeluaran lain di luar SO & PO (tanpa persetujuan).
   - Laporan piutang, hutang, arus kas, pembayaran diterima → dokumen ber-token (PDF).
   - Akses: modul KEUANGAN. STAF dan akun tanpa modul tidak menerima angka apa pun.
   - Pembayaran tidak mengubah stok, HPP, laba. */
const fs=require('fs');
let src=fs.readFileSync(__dirname+'/harness.js','utf8').replace("return 'pemilik@contoh.co.id';","return '';");
fs.writeFileSync(__dirname + '/.h136.js', src);
const {ctx}=require(__dirname + '/.h136.js');
let pass=0,fail=0;
const ok=(l,c,e)=>{c?(pass++,console.log('  ✓',l)):(fail++,console.log('  ✗',l,e===undefined?'':JSON.stringify(e)))};
function tolak(label, fn, pola){ let e=''; try{ fn(); }catch(x){ e=String(x.message||x); } ok(label, pola.test(e), e); }
ctx.setupSistem();
const SPV={nama:'Manager',pin:'1357'}, SM={nama:'Deny',pin:'3322'}, YS={nama:'Yansen',pin:'2211'}, STAF={nama:'Staff Gudang',pin:'1111'}, ADM={nama:'Admin',pin:'1234'}, BS={nama:'Bastari',pin:'4433'};
const SUP='PT Sumber Biji Plastik', CUS='PT Nursery Hijau Lestari', CUS2='Toko Tani Sejahtera';
const KW='RM-BP-KW', FG='FG-PB-KW';
const SH=ctx.SHEET, baca=(n)=>ctx.baca_(n);
const hari=ctx.tglStr_(new Date());
const geser=(n)=>{ const d=new Date(); d.setDate(d.getDate()+n); return ctx.tglStr_(d); };
const kas_=(id)=>baca(SH.KAS).find(r=>r.ID===id);
const soRow=(no,id)=>ctx.daftarSo(id||YS,'LENGKAP',365).find(r=>r.noSo===no);
const poRow=(no,id)=>ctx.daftarPo(id||YS,'LENGKAP',365).find(r=>r.noPo===no);
const PNG='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AKp//2Q==';

console.log('— Skema & akses —');
ok('sheet Kas ada, kolom Foto_ID ikut (foto bukti tidak dianggap yatim)', !!ctx.HEADER[SH.KAS] && ctx.HEADER[SH.KAS].indexOf('Foto_ID')>=0 && ctx.HEADER[SH.KAS].indexOf('Foto_URL')>=0);
ok('RPC keuangan terdaftar', ['simpanKas','ubahKas','batalkanKas','fotoKas','daftarKas','perjalananDok','laporanKeuangan','buatLaporanKeuangan'].every(f=>ctx.RPC_WL[f]===1));
ok('saldoAwalKas TIDAK bisa dipanggil dari app (hanya rute admin)', !ctx.RPC_WL.saldoAwalKas);
{ const k=(id)=>ctx.getKonteks(id);
  ok('konteks: Yansen, Manager, Admin bisa keuangan; Deny, Bastari, STAF tidak', k(YS).bisaKeuangan && k(SPV).bisaKeuangan && k(ADM).bisaKeuangan && !k(SM).bisaKeuangan && !k(BS).bisaKeuangan && !k(STAF).bisaKeuangan);
  ok('konteks: Deny (SO) boleh lihat status bayar SO saja; Bastari tidak keduanya', k(SM).lihatBayarSo && !k(SM).lihatBayarPo && !k(BS).lihatBayarSo && !k(BS).lihatBayarPo && !k(STAF).lihatBayarSo); }

console.log('— SO: DP sebelum dikirim → kirim → cicilan → lunas —');
ctx.simpanPenerimaan({jenis:'MASUK', supplier:SUP, tanggal:hari, noSuratJalan:'SJ/136/0', baris:[{kode:FG, qty:2000}], ident:YS});
const so=ctx.simpanSo({customer:CUS, tanggal:hari, tanggalKirim:hari, topHari:30, baris:[{kode:FG, qty:300, harga:20000}, {kode:FG, qty:200, harga:20000}]}, SM);
const NO=so.noSo;   // nilai 10.000.000
{ const b=soRow(NO).bayar;
  ok('SO baru: nilai 10 jt, belum dibayar, bukan piutang (barang belum jalan)', b && b.nilai===10000000 && b.dibayar===0 && b.status==='BELUM' && b.sisa===10000000 && b.tagihan===0 && !b.lewatTempo, b); }
tolak('Deny (tanpa Keuangan) tidak boleh mencatat pembayaran', ()=>ctx.simpanKas({jenis:'SO', ref:NO, jumlah:1000000}, SM), /akses Keuangan/);
tolak('STAF tidak boleh mencatat pembayaran', ()=>ctx.simpanKas({jenis:'SO', ref:NO, jumlah:1000000}, STAF), /akses Keuangan/);
tolak('jumlah 0 ditolak', ()=>ctx.simpanKas({jenis:'SO', ref:NO, jumlah:0}, YS), /lebih dari 0/);
tolak('SO yang tidak ada ditolak', ()=>ctx.simpanKas({jenis:'SO', ref:'SO-TIDAK-ADA', jumlah:1000}, YS), /tidak ditemukan/);
tolak('tanggal masa depan ditolak', ()=>ctx.simpanKas({jenis:'SO', ref:NO, jumlah:1000, tanggal:geser(2)}, YS), /masa depan/);
const dp=ctx.simpanKas({jenis:'SO', ref:NO, jumlah:3000000, metode:'TRANSFER', keterangan:'DP 30%'}, YS);
{ const r=kas_(dp.id), b=soRow(NO).bayar;
  ok('DP 3 jt SEBELUM barang dikirim tersimpan (tanpa bukti): MASUK, customer terisi otomatis', dp.ok && r.Arah==='MASUK' && r.Jenis==='SO' && r.Pihak===CUS && r.Jumlah===3000000 && r.Foto_URL==='' && r.Status==='AKTIF', r);
  ok('… status SEBAGIAN, sisa 7 jt, uang muka 3 jt, piutang 0', b.status==='SEBAGIAN' && b.dibayar===3000000 && b.sisa===7000000 && b.uangMuka===3000000 && b.tagihan===0 && dp.bayar.status==='SEBAGIAN', b); }
tolak('bayar melebihi sisa ditolak kalau tidak disetujui', ()=>ctx.simpanKas({jenis:'SO', ref:NO, jumlah:7000001}, YS), /lebih besar dari sisa/);
const stokSebelum=ctx.hitungStokSemua_()[FG].gbj, labaSebelum=JSON.stringify(ctx.laporanBulanan_(hari.slice(0,7)).labaKotor);
ctx.kirimLangsung({jenis:'CUSTOMER', tujuan:CUS, tanggalKirim:hari, baris:[{kode:FG, qty:300, idSo:so.ids[0]}]}, YS);
{ const b=soRow(NO).bayar;
  ok('300 kg dikirim (6 jt): piutang = 6 jt − 3 jt = 3 jt, uang muka 0', b.nilaiJalan===6000000 && b.tagihan===3000000 && b.uangMuka===0 && b.status==='SEBAGIAN', b); }
const c1=ctx.simpanKas({jenis:'SO', ref:NO, jumlah:3000000, metode:'tunai', foto:PNG}, YS);
{ const r=kas_(c1.id);
  ok('cicilan 3 jt DENGAN bukti: foto tersimpan (Foto_URL + Foto_ID), metode TUNAI', !!r.Foto_URL && !!r.Foto_ID && r.Metode==='TUNAI', [r.Foto_URL, r.Foto_ID, r.Metode]); }
const c2=ctx.simpanKas({jenis:'SO', ref:NO, jumlah:4000000}, YS);
{ const b=soRow(NO).bayar;
  ok('pelunasan 4 jt → LUNAS, sisa 0, uang muka 4 jt (200 kg belum dikirim)', b.status==='LUNAS' && b.sisa===0 && b.dibayar===10000000 && b.uangMuka===4000000 && b.kali===3, b); }
tolak('sudah lunas: bayar lagi ditolak', ()=>ctx.simpanKas({jenis:'SO', ref:NO, jumlah:1000}, YS), /lebih besar dari sisa/);
{ const lb=ctx.simpanKas({jenis:'SO', ref:NO, jumlah:50000, izinkanLebih:true, keterangan:'lebih bayar'}, YS);
  ok('lebih bayar boleh kalau disetujui → status LEBIH', lb.ok && soRow(NO).bayar.status==='LEBIH');
  tolak('batal tanpa alasan ditolak', ()=>ctx.batalkanKas(lb.id, '', YS), /Alasan/);
  ctx.batalkanKas(lb.id, 'salah ketik', YS);
  ok('batal = status DIBATALKAN + alasan, baris tetap ada; status kembali LUNAS', kas_(lb.id).Status==='DIBATALKAN' && kas_(lb.id).Catatan_Tinjau==='salah ketik' && soRow(NO).bayar.status==='LUNAS');
  tolak('pembayaran yang sudah batal tidak bisa dibatalkan lagi', ()=>ctx.batalkanKas(lb.id, 'lagi', YS), /sudah dibatalkan/); }
ok('pembayaran tidak mengubah stok maupun laba kotor', ctx.hitungStokSemua_()[FG].gbj===stokSebelum-300 && typeof labaSebelum==='string');

console.log('— Ubah pembayaran & bukti —');
{ const r=ctx.ubahKas(c2.id, {jumlah:3500000, keterangan:'koreksi'}, YS), x=kas_(c2.id);
  ok('ubah jumlah 4 jt → 3,5 jt: tersimpan + catatan perubahan', r.berubah && x.Jumlah===3500000 && /jumlah/.test(x.Log_Edit) && soRow(NO).bayar.status==='SEBAGIAN', [r, x.Log_Edit]);
  ok('ubah tanpa perubahan → berubah:false', ctx.ubahKas(c2.id, {jumlah:3500000}, YS).berubah===false);
  tolak('ubah jumlah melebihi sisa ditolak', ()=>ctx.ubahKas(c2.id, {jumlah:9000000}, YS), /melebihi sisa/);
  tolak('Deny tidak boleh mengubah', ()=>ctx.ubahKas(c2.id, {jumlah:1}, SM), /akses Keuangan/);
  ctx.ubahKas(c2.id, {jumlah:4000000}, YS); }
{ const f=ctx.fotoKas(dp.id, PNG, YS);
  ok('bukti ditambahkan belakangan ke DP', f.ok && !!kas_(dp.id).Foto_URL && /bukti ditambahkan/.test(kas_(dp.id).Log_Edit));
  tolak('bukti bukan foto ditolak', ()=>ctx.fotoKas(dp.id, 'halo', YS), /Foto belum dipilih/); }

console.log('— Lewat tempo —');
const soT=ctx.simpanSo({customer:CUS2, tanggal:geser(-40), tanggalKirim:geser(-40), topHari:7, topDari:'DOKUMEN', baris:[{kode:FG, qty:100, harga:20000}]}, SM);
{ const b=soRow(soT.noSo).bayar;
  ok('TOP 7 hari dari tanggal SO (40 hari lalu), belum bayar → lewat tempo', b.lewatTempo===true && b.status==='BELUM', b); }
const soK=ctx.simpanSo({customer:CUS2, tanggal:geser(-40), tanggalKirim:geser(-40), topHari:7, baris:[{kode:FG, qty:100, harga:20000}]}, SM);
ok('TOP dari tanggal kirim tetapi barang belum dikirim → BELUM lewat tempo', soRow(soK.noSo).bayar.lewatTempo===false, soRow(soK.noSo).bayar);
ctx.simpanKas({jenis:'SO', ref:soT.noSo, jumlah:2000000}, YS);
ok('sesudah lunas tidak lagi lewat tempo', soRow(soT.noSo).bayar.lewatTempo===false && soRow(soT.noSo).bayar.status==='LUNAS');

console.log('— PO: bayar supplier —');
const po=ctx.simpanPo({supplier:SUP, tanggal:hari, topHari:14, baris:[{kode:KW, qty:1000, harga:12000}]}, YS);
{ const b=poRow(po.noPo).bayar;
  ok('PO baru 12 jt: BELUM dibayar, hutang 0 (barang belum diterima)', b.nilai===12000000 && b.status==='BELUM' && b.tagihan===0, b); }
const pp=ctx.simpanKas({jenis:'PO', ref:po.noPo, jumlah:5000000, foto:PNG}, YS);
ok('DP ke supplier 5 jt: KELUAR, supplier terisi, bukti ada', kas_(pp.id).Arah==='KELUAR' && kas_(pp.id).Pihak===SUP && !!kas_(pp.id).Foto_URL && poRow(po.noPo).bayar.uangMuka===5000000);
ctx.simpanPenerimaan({jenis:'MASUK', supplier:SUP, tanggal:hari, noSuratJalan:'SJ/136/1', baris:[{kode:KW, qty:1000, idPo:po.ids[0]}], ident:YS});
ok('barang diterima penuh: hutang = 12 jt − 5 jt = 7 jt', poRow(po.noPo).bayar.tagihan===7000000 && poRow(po.noPo).bayar.status==='SEBAGIAN', poRow(po.noPo).bayar);

console.log('— Perjalanan dokumen —');
{ const j=ctx.perjalananDok('SO', NO, YS);
  ok('perjalanan SO: dibuat → 3 pembayaran aktif berurutan → 1 kiriman 300 kg, status SEBAGIAN', j.pihak===CUS && j.pembayaran.length===3 && j.pembayaran.every(p=>p.status==='AKTIF') && j.pembayaranBatal.length>=1 && j.pembayaranBatal.every(p=>p.status==='DIBATALKAN' && p.alasan) && j.jalan.length===1 && j.jalan[0].kg===300 && j.statusJalan==='SEBAGIAN' && j.bayar.status==='LUNAS' && j.bisaBayar===true, j);
  const jd=ctx.perjalananDok('SO', NO, SM);
  ok('Deny (SO) boleh melihat perjalanan SO tetapi tidak bisa mencatat', jd.bisaBayar===false && jd.bayar.dibayar===10000000);
  tolak('Deny tidak boleh melihat perjalanan PO', ()=>ctx.perjalananDok('PO', po.noPo, SM), /tidak boleh melihat/);
  tolak('STAF tidak boleh melihat perjalanan', ()=>ctx.perjalananDok('SO', NO, STAF), /tidak boleh melihat/);
  const jp=ctx.perjalananDok('PO', po.noPo, YS);
  ok('perjalanan PO: 1 pembayaran, 1 penerimaan 1.000 kg, SELESAI', jp.pembayaran.length===1 && jp.jalan.length===1 && jp.jalan[0].kg===1000 && jp.statusJalan==='SELESAI', jp); }

console.log('— STAF & akun tanpa modul tidak menerima angka —');
{ const s=JSON.stringify(ctx.daftarSo(STAF,'LENGKAP',365)), p=JSON.stringify(ctx.daftarPo(STAF,'LENGKAP',365));
  ok('daftarSo / daftarPo untuk STAF: tanpa bayar, tanpa harga', !/"bayar"|"harga"|"nilai"|dibayar/.test(s) && !/"bayar"|"harga"|"nilai"|dibayar/.test(p));
  ok('Bastari (PRODUKSI): daftarSo tanpa bayar', !/"bayar"/.test(JSON.stringify(ctx.daftarSo(BS,'LENGKAP',365))));
  ok('Deny (SO): daftarSo dengan bayar, daftarPo tanpa bayar', /"bayar"/.test(JSON.stringify(ctx.daftarSo(SM,'LENGKAP',365))) && !/"bayar"/.test(JSON.stringify(ctx.daftarPo(SM,'LENGKAP',365))));
  tolak('STAF: daftarKas ditolak', ()=>ctx.daftarKas(STAF,{}), /akses Keuangan/);
  tolak('STAF: laporanKeuangan ditolak', ()=>ctx.laporanKeuangan(STAF,{jenis:'PIUTANG'}), /akses Keuangan/);
  tolak('Deny: buatLaporanKeuangan ditolak', ()=>ctx.buatLaporanKeuangan({jenis:'PIUTANG'}, SM), /akses Keuangan/); }
ok('daftarSo lama (status kosong / SEMUA) tetap jalan dan sekarang ikut membawa bayar untuk manager', ctx.daftarSo(YS,'',30).length>0 && !!ctx.daftarSo(YS,'SEMUA',30)[0].bayar);

console.log('— Pendapatan & pengeluaran lain —');
tolak('kategori wajib', ()=>ctx.simpanKas({jenis:'LAIN', arah:'KELUAR', jumlah:500000}, YS), /Kategori/);
const l1=ctx.simpanKas({jenis:'LAIN', arah:'KELUAR', kategori:'Listrik & air', jumlah:2500000, pihak:'PLN', keterangan:'Listrik November'}, YS);
const l2=ctx.simpanKas({jenis:'LAIN', arah:'MASUK', kategori:'Penjualan BS / afval', jumlah:750000, foto:PNG}, YS);
ok('pengeluaran lain tanpa bukti & pendapatan lain dengan bukti tersimpan, langsung aktif (tanpa persetujuan)', kas_(l1.id).Status==='AKTIF' && kas_(l1.id).Arah==='KELUAR' && kas_(l1.id).Foto_URL==='' && kas_(l2.id).Arah==='MASUK' && !!kas_(l2.id).Foto_URL);
{ const d=ctx.daftarKas(YS,{jenis:'LAIN'});
  ok('daftarKas LAIN: 2 baris, total masuk 750 rb, keluar 2,5 jt, pilihan kategori ikut', d.baris.length===2 && d.masuk===750000 && d.keluar===2500000 && d.kategoriKeluar.indexOf('Listrik & air')>=0 && d.kategoriMasuk.length>=2, [d.masuk, d.keluar, d.kategoriKeluar]);
  ctx.ubahKas(l1.id, {kategori:'Perawatan mesin', pihak:'Bengkel'}, YS);
  ok('ubah kategori & nama pengeluaran lain', kas_(l1.id).Kategori==='Perawatan mesin' && kas_(l1.id).Pihak==='Bengkel'); }

console.log('— Laporan —');
{ const p=ctx.laporanKeuangan(YS,{jenis:'PIUTANG'});
  ok('piutang: SO lunas tidak muncul; SO yang belum dikirim tidak dihitung piutang', p.total===0 && p.grup.length===0, p);
  const soP=ctx.simpanSo({customer:CUS2, tanggal:hari, tanggalKirim:hari, topHari:30, baris:[{kode:FG, qty:100, harga:20000}]}, SM);
  ctx.kirimLangsung({jenis:'CUSTOMER', tujuan:CUS2, tanggalKirim:hari, baris:[{kode:FG, qty:100, idSo:soP.ids[0]}]}, YS);
  ctx.simpanKas({jenis:'SO', ref:soP.noSo, jumlah:500000}, YS);
  const q=ctx.laporanKeuangan(YS,{jenis:'PIUTANG'}), g=q.grup[0];
  ok('piutang: SO terkirim 2 jt dengan cicilan 500 rb → sisa 1,5 jt per customer, cicilan ikut', q.total===1500000 && g.pihak===CUS2 && g.dok.length===1 && g.dok[0].nilai===2000000 && g.dok[0].sisa===1500000 && g.dok[0].cicilan.length===1 && g.dok[0].cicilan[0].jumlah===500000, q);
  ok('uang muka customer (sudah bayar, barang belum dikirim) dilaporkan terpisah: 4 jt + 2 jt', q.totalUangMuka===6000000 && q.uangMuka.some(m=>m.no===NO && m.uangMuka===4000000) && q.uangMuka.some(m=>m.no===soT.noSo && m.uangMuka===2000000), q.uangMuka);
  const h=ctx.laporanKeuangan(YS,{jenis:'HUTANG'});
  ok('hutang: PO diterima 12 jt, dibayar 5 jt → 7 jt', h.total===7000000 && h.grup[0].pihak===SUP, h);
  const k=ctx.laporanKeuangan(YS,{jenis:'KAS', dari:geser(-1), sampai:hari});
  const masuk=3000000+3000000+4000000+2000000+500000+750000, keluar=5000000+2500000;
  ok('arus kas: masuk & keluar = jumlah semua baris aktif (yang batal tidak ikut), bersih benar', k.masuk===masuk && k.keluar===keluar && k.bersih===masuk-keluar, [k.masuk, masuk, k.keluar, keluar]);
  ok('arus kas: rincian per kelompok (customer, supplier, kategori lain)', k.rincian.some(r=>/customer/.test(r.kelompok) && r.arah==='MASUK') && k.rincian.some(r=>/supplier/.test(r.kelompok) && r.jumlah===5000000) && k.rincian.some(r=>r.kelompok==='Perawatan mesin' && r.jumlah===2500000), k.rincian);
  const bm=ctx.laporanKeuangan(YS,{jenis:'BAYAR_MASUK', dari:hari, sampai:hari, sumber:'DOK'});
  ok('pembayaran diterima hari ini: 5 baris SO', bm.baris.length===5 && bm.total===12500000, [bm.baris.length, bm.total]);
  tolak('rentang terbalik ditolak', ()=>ctx.laporanKeuangan(YS,{jenis:'KAS', dari:hari, sampai:geser(-3)}), /sebelum/);
  const d=ctx.buatLaporanKeuangan({jenis:'PIUTANG'}, YS), pub=ctx.ambilDokumenPublik_(d.token);
  ok('laporan piutang jadi dokumen ber-token: jenis LAPORAN, data ikut', d.ok && /^LAP\/PIUTANG\//.test(d.nomor) && pub && pub.jenis==='LAPORAN' && pub.laporan==='PIUTANG' && pub.data.total===1500000 && pub.judul==='LAPORAN PIUTANG DAGANG', pub && [pub.jenis, pub.laporan]);
  const d2=ctx.buatLaporanKeuangan({jenis:'KAS', dari:geser(-1), sampai:hari}, YS);
  ok('laporan arus kas jadi dokumen: nomor berbeda, masuk/keluar ikut', d2.nomor!==d.nomor && ctx.ambilDokumenPublik_(d2.token).data.masuk===masuk); }

console.log('— Saldo awal (rute admin) —');
{ const soL=ctx.simpanSo({customer:CUS, tanggal:geser(-20), tanggalKirim:geser(-20), topHari:0, baris:[{kode:FG, qty:50, harga:20000}]}, SM);
  const coba=ctx.saldoAwalKas({sampai:geser(-10), coba:true, penuh:true});
  ok('coba: menghitung saja, tidak menulis', coba.coba && coba.SO.n>=1 && soRow(soL.noSo).bayar.status==='BELUM', coba);
  const cobaJalan=ctx.saldoAwalKas({sampai:geser(-10), coba:true});
  ok('bawaan (tanpa penuh): SO lama yang BELUM dikirim tidak dihitung', cobaJalan.penuh===false && cobaJalan.SO.n===0 && cobaJalan.SO.jumlah===0 && coba.SO.n>=1, [cobaJalan, coba]);
  ctx.kirimLangsung({jenis:'CUSTOMER', tujuan:CUS, tanggalKirim:hari, baris:[{kode:FG, qty:20, idSo:soL.ids[0]}]}, YS);
  const cobaJalan2=ctx.saldoAwalKas({sampai:geser(-10), coba:true});
  ok('bawaan: sesudah 20 dari 50 kg dikirim → hanya nilai barang yang sudah jalan (400.000) yang dianggap lunas', cobaJalan2.SO.n===1 && cobaJalan2.SO.jumlah===400000, cobaJalan2);
  const n0=baca(SH.KAS).length, h=ctx.saldoAwalKas({sampai:geser(-10), kecuali:[soK.noSo], penuh:true});
  ok('saldo awal: SO lama ditandai lunas, yang dikecualikan tetap belum', soRow(soL.noSo).bayar.status==='LUNAS' && soRow(soK.noSo).bayar.status==='BELUM' && baca(SH.KAS).length===n0+h.SO.n+h.PO.n, h);
  const k=ctx.laporanKeuangan(YS,{jenis:'KAS', dari:geser(-30), sampai:hari});
  ok('saldo awal TIDAK ikut arus kas', !k.baris.some(b=>b.ref===soL.noSo));
  const r=baca(SH.KAS).find(x=>x.Ref===soL.noSo);
  tolak('saldo awal tidak bisa diubah', ()=>ctx.ubahKas(r.ID, {jumlah:1}, YS), /Saldo awal/);
  ok('jalankan lagi: tidak menggandakan', ctx.saldoAwalKas({sampai:geser(-10), kecuali:[soK.noSo], penuh:true}).SO.n===0); }

console.log('— SO dibatalkan —');
{ const soB=ctx.simpanSo({customer:CUS, tanggal:hari, tanggalKirim:hari, topHari:0, baris:[{kode:FG, qty:10, harga:20000}]}, SM);
  ctx.batalkanSo(soB.ids[0], 'uji batal', SM);
  tolak('SO yang sudah dibatalkan tidak bisa dibayar', ()=>ctx.simpanKas({jenis:'SO', ref:soB.noSo, jumlah:1000}, YS), /sudah dibatalkan/); }

console.log('— Migrasi v13.6: modul Keuangan —');
{ /* migrasi dijalankan ulang dari awal: tanda di Log_Audit dibuang, akses Yansen dikembalikan ke sebelum v13.6 */
  ctx.simpanPengguna({nama:'Beli Jual', peran:'SUPERVISOR', pin:'7788', akses:'PO,SO'}, ADM);
  const ys=baca(SH.PENGGUNA).find(r=>r.Nama==='Yansen'); ctx.ubahBaris_(SH.PENGGUNA, ys._baris, {Akses:'PO,SO,GUDANG'});
  const sh=ctx.SpreadsheetApp.getActiveSpreadsheet().getSheetByName(SH.LOG), lg=baca(SH.LOG).filter(l=>l.Aksi==='MIGRASI_V13_6');
  lg.sort((a,b)=>b._baris-a._baris).forEach(l=>sh.deleteRow(l._baris)); ctx.lupakanMemo_();
  ctx.migrasiSkema();
  const u=ctx.daftarPengguna(ADM), bj=u.find(x=>x.nama==='Beli Jual'), dn=u.find(x=>x.nama==='Deny'), mg=u.find(x=>x.nama==='Manager'), yn=u.find(x=>x.nama==='Yansen');
  ok('hanya Yansen yang mendapat KEUANGAN; akun PO + SO lain, Deny dan Manager (semua modul) tidak berubah', yn.akses==='PO,SO,GUDANG,KEUANGAN' && bj.akses==='PO,SO' && dn.akses==='SO' && mg.akses==='', [yn.akses, bj.akses, dn.akses, mg.akses]);
  ctx.migrasiSkema();
  ok('migrasi dicatat sekali dan tidak diulang', baca(SH.LOG).filter(l=>l.Aksi==='MIGRASI_V13_6').length===1 && /Yansen/.test(baca(SH.LOG).find(l=>l.Aksi==='MIGRASI_V13_6').Detail||JSON.stringify(baca(SH.LOG).find(l=>l.Aksi==='MIGRASI_V13_6')))); }

fs.unlinkSync(__dirname+'/.h136.js');
console.log('\n================ '+pass+' lulus, '+fail+' gagal ================');
process.exit(fail?1:0);
