/* v13.8 (James, 10 Des 2026): setiap tab menu Laporan punya daftar laporannya sendiri dengan saringan dan PDF sendiri.
   - Angka sama dengan layar yang sudah ada (stok, nilai stok, laba kotor, kartu stok = posisi stok).
   - Saringan bekerja (supplier / customer, barang, shift, kategori, status PO / SO).
   - Akses: STAF tidak dapat apa pun; laporan opname hanya akun dengan modul Manajemen; PDF tersimpan sebagai dokumen LAPORAN. */
const fs=require('fs');
let src=fs.readFileSync(__dirname+'/harness.js','utf8').replace("return 'pemilik@contoh.co.id';","return '';");
fs.writeFileSync(__dirname + '/.h138.js', src);
const {ctx}=require(__dirname + '/.h138.js');
let pass=0,fail=0;
const ok=(l,c,e)=>{c?(pass++,console.log('  ✓',l)):(fail++,console.log('  ✗',l,e===undefined?'':JSON.stringify(e)))};
function tolak(label, fn, pola){ let e=''; try{ fn(); }catch(x){ e=String(x.message||x); } ok(label, pola.test(e), e); }
const FOTO='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/wAALCAABAAEBAREA/8QAFAABAAAAAAAAAAAAAAAAAAAACf/EABQQAQAAAAAAAAAAAAAAAAAAAAD/2gAIAQEAAD8AKp//2Q==';
ctx.setupSistem();
const ADM={nama:'Admin',pin:'1234'}, YS={nama:'Yansen',pin:'2211'}, SM={nama:'Deny',pin:'3322'}, PRD={nama:'Bastari',pin:'4433'}, STAF={nama:'Staf Uji',pin:'1111'};
ctx.simpanPengguna({nama:'Staf Uji', peran:'STAF', pin:'1111'}, ADM);
const SUP='PT Sumber Biji Plastik', SUP2='CV Pigmen Jaya', CUS='PT Nursery Hijau Lestari', CUS2='Toko Tani Sejahtera';
const KW='RM-BP-KW', FG='FG-PB-KW';
const hari=ctx.tglStr_(new Date()), bulan=hari.slice(0,7), awal=bulan+'-01';
const lap=(p,u)=>ctx.laporanMenu(u||ADM,p);
const jml=(t,i)=>Math.round(t.baris.reduce((s,r)=>s+(Number(r[i])||0),0)*100)/100;

console.log('— Data: PO, penerimaan, shift, SO, kirim, opname, daur ulang, rusak —');
const po=ctx.simpanPo({supplier:SUP, tanggal:hari, perkiraanDatang:hari, topHari:0, baris:[{kode:KW, qty:1000, harga:13000}]}, ADM);
ctx.simpanPo({supplier:SUP2, tanggal:hari, perkiraanDatang:hari, topHari:0, baris:[{kode:KW, qty:200, harga:12000}]}, ADM);
ctx.simpanPenerimaan({jenis:'MASUK', supplier:SUP, tanggal:hari, noSuratJalan:'SJB/1', baris:[{kode:KW, qty:1000, idPo:po.ids[0]}], ident:ADM});
ctx.simpanPenerimaan({jenis:'MASUK', supplier:SUP2, tanggal:hari, noSuratJalan:'SJB/2', baris:[{kode:FG, qty:2000}], ident:ADM});
ctx.simpanLaporanShift({tanggal:hari, shift:'1', blowing:{operator:'Sri',ambil:[{kode:KW,qty:300}],hasil:[{kualitas:'KW',qty:280}],bs:[{kualitas:'KW',qty:10}]}}, ADM);
ctx.simpanLaporanShift({tanggal:hari, shift:'2', blowing:{operator:'Budi',ambil:[{kode:KW,qty:200}],hasil:[{kualitas:'KW',qty:190}],bs:[{kualitas:'KW',qty:6}]}}, ADM);
const s1=ctx.simpanSo({customer:CUS, tanggal:hari, tanggalKirim:hari, topHari:0, baris:[{kode:FG, qty:500, harga:20000}]}, ADM);
const s2=ctx.simpanSo({customer:CUS2, tanggal:hari, tanggalKirim:hari, topHari:0, baris:[{kode:FG, qty:300, harga:21000}]}, ADM);
ctx.kirimLangsung({jenis:'CUSTOMER', tujuan:CUS, tanggalKirim:hari, baris:[{kode:FG, qty:500, idSo:s1.ids[0]}]}, ADM);
ctx.kirimLangsung({jenis:'CUSTOMER', tujuan:CUS2, tanggalKirim:hari, baris:[{kode:FG, qty:100, idSo:s2.ids[0]}]}, ADM);
ctx.simpanOpname({baris:[{kode:KW, fisik:480}], catatan:'opname uji v13.8'}, ADM);
const bsKode = ctx.baca_(ctx.SHEET.ITEM).find(r=>r.Kategori==='SCRAP' && r.Kualitas==='KW').Kode_Item;
const du=ctx.mulaiDaurUlang({vendor:'Chassen Uji', tanggal:hari, scrap:[{kode:bsKode, qty:12}], foto:FOTO, ident:ADM});
ctx.selesaikanDaurUlang({id:du.id, tanggalTerima:hari, hasil:[{kode:KW, qty:11}], biayaJasa:11*3000, foto:FOTO, ident:ADM});
try{ ctx.simpanKerusakan({kode:FG, qty:5, tanggal:hari, penyebab:'kena air', ident:STAF}); }catch(e){ console.log('rusak:', e.message); }
ctx.lupakanMemo_();

console.log('— Katalog per tab —');
const kAdm=ctx.katalogLaporan(ADM), menu=new Set(kAdm.map(k=>k.menu));
ok('admin: 28 laporan', kAdm.length===28, kAdm.length);
ok('admin: semua tab punya laporan', ['produksi','stok','opname','beli','jual','daur','bulanan','nilai','prediksi'].every(m=>menu.has(m)), [...menu]);
ok('getKonteks membawa katalogLap', ctx.getKonteks(ADM).katalogLap.length===28);
ok('STAF: katalog kosong', ctx.katalogLaporan(STAF).length===0 && ctx.getKonteks(STAF).katalogLap.length===0);
const kPrd=ctx.katalogLaporan(PRD);
ok('Bastari (PRODUKSI): produksi ada, opname tidak', kPrd.some(k=>k.menu==='produksi') && !kPrd.some(k=>k.menu==='opname'));

console.log('— Setiap laporan jalan untuk admin —');
let gagal=[];
kAdm.forEach(k=>{ try{ const d=lap({kode:k.kode, dari:awal, sampai:hari, bulan, item:KW});
  if(!d.judul||!Array.isArray(d.tabel)||d.kode!==k.kode) gagal.push(k.kode+': bentuk'); }catch(e){ gagal.push(k.kode+': '+e.message); } });
ok('28 laporan tanpa galat', gagal.length===0, gagal);

console.log('— Angka sama dengan layar yang ada —');
const sp=lap({kode:'STOK_POSISI'}), ls=ctx.laporanStok(ADM);
ok('posisi stok total = laporan stok', Math.abs(sp.tabel.reduce((s,t)=>s+t.total[2],0)-ls.total.gbj)<0.01, [sp.tabel.map(t=>t.total[2]), ls.total.gbj]);
const spB=lap({kode:'STOK_POSISI', kategori:'BAHAN_BAKU'});
ok('saring kategori: hanya bahan baku', spB.tabel.length===1 && spB.tabel[0].judul==='Bahan baku' && spB.saring.teks==='Bahan baku saja');
const ns=lap({kode:'NILAI_STOK'}), nv=ctx.laporanNilaiStok(ADM);
ok('nilai persediaan = laporan nilai stok', ns.ringkas[0].nilai===nv.total.nilai, [ns.ringkas[0].nilai, nv.total.nilai]);
const lb=lap({kode:'LABA_BULAN', bulan}), lbA=ctx.laporanBulanan_(bulan);
ok('laba kotor = laporan bulanan', lb.ringkas[2].nilai===lbA.labaKotor && lb.ringkas[0].nilai===lbA.penjualan, [lb.ringkas, lbA.labaKotor]);
const mut=lap({kode:'STOK_MUTASI', dari:awal, sampai:hari});
let beda=0; mut.tabel.forEach(t=>t.baris.forEach(r=>{ const c=r[1]+r[2]+r[3]+r[4]+r[5]-r[6]-r[7]-r[8]-r[9]-r[10]+r[11]; if(Math.abs(c-r[12])>0.01) beda++; }));
ok('mutasi: awal + masuk − keluar ± opname = akhir di setiap baris', beda===0, beda);
const kwMut=mut.tabel.flatMap(t=>t.baris).find(r=>r[0]===ctx.petaItem_()[KW].nama);
ok('mutasi KW: beli 1000, dipakai 500, dari chassen 11, opname ±', kwMut && kwMut[2]===1000 && kwMut[7]===500 && kwMut[4]===11, kwMut);
const kar=lap({kode:'STOK_KARTU', item:KW, dari:awal, sampai:hari}), akhir=ctx.hitungStokSemua_()[KW].gbj;
ok('kartu stok: saldo akhir = stok', Math.abs(kar.ringkas[3].nilai-akhir)<0.01, [kar.ringkas[3].nilai, akhir]);
ok('kartu stok: baris beli, ambil blowing, opname, dari chassen', ['Beli','Diambil blowing','Stock opname','Dari chassen'].every(j=>kar.tabel[0].baris.some(r=>r[1]===j)), kar.tabel[0].baris.map(r=>r[1]));
tolak('kartu stok tanpa barang ditolak', ()=>lap({kode:'STOK_KARTU'}), /Pilih barangnya/);

console.log('— Produksi —');
const ps=lap({kode:'PROD_SHIFT', dari:awal, sampai:hari});
ok('rekap shift: 2 shift, bahan masuk 500', ps.tabel[0].baris.length===2 && ps.ringkas[1].nilai===500, ps.ringkas);
const ps2=lap({kode:'PROD_SHIFT', dari:awal, sampai:hari, shift:'2'});
ok('saring shift 2: 1 baris, operator Budi', ps2.tabel[0].baris.length===1 && ps2.tabel[0].baris[0][2]==='Budi' && /Shift 2/.test(ps2.saring.teks));
const po2=lap({kode:'PROD_OPERATOR', dari:awal, sampai:hari});
ok('per operator: Sri & Budi di blowing', po2.tabel[0].baris.map(r=>r[0]).sort().join()==='Budi,Sri');
const pb=lap({kode:'PROD_BAHAN', dari:awal, sampai:hari});
ok('pemakaian bahan: KW 500 kg = 100 %', pb.tabel[0].baris.length===1 && pb.tabel[0].baris[0][3]===500 && pb.tabel[0].baris[0][4]===100);
const pk=lap({kode:'PROD_KUALITAS', dari:awal, sampai:hari});
ok('per kualitas: roll KW 470', pk.tabel[0].baris.find(r=>r[0]==='KW')[1]===470, pk.tabel[0].baris);
const su=lap({kode:'PROD_SUSUT', bulan});
ok('susut bulanan = laporan bulanan', su.ringkas[3].nilai===lbA.susut.persen && su.ringkas[2].nilai===lbA.susut.bsPersen);
ok('laporan hari kosong di rentang lama', lap({kode:'PROD_HARIAN', dari:'2020-01-01', sampai:'2020-01-31'}).tabel[0].baris.length===0);
tolak('rentang terbalik ditolak', ()=>lap({kode:'PROD_HARIAN', dari:hari, sampai:'2020-01-01'}), /harus sebelum/);

console.log('— Beli & Jual —');
const bt=lap({kode:'BELI_TERIMA', dari:awal, sampai:hari});
ok('barang masuk: 3000 kg, daftar supplier', jml(bt.tabel[0],5)===3000 && bt.pihakList.join()===[SUP2,SUP].sort((a,b)=>a.localeCompare(b)).join(), bt.pihakList);
const bt1=lap({kode:'BELI_TERIMA', dari:awal, sampai:hari, pihak:SUP});
ok('saring supplier: hanya '+SUP, bt1.tabel[0].baris.length===1 && bt1.tabel[0].baris[0][1]===SUP && bt1.saring.teks===SUP);
const bt2=lap({kode:'BELI_TERIMA', dari:awal, sampai:hari, item:FG});
ok('saring barang: hanya polybag', bt2.tabel[0].baris.every(r=>r[4]===ctx.petaItem_()[FG].nama) && jml(bt2.tabel[0],5)===2000);
const bpo=lap({kode:'BELI_PO', dari:awal, sampai:hari});
ok('daftar PO: 2 baris, sisa 200', bpo.tabel[0].baris.length===2 && jml(bpo.tabel[0],6)===200, bpo.tabel[0].baris);
ok('daftar PO saring belum: 1 baris', lap({kode:'BELI_PO', dari:awal, sampai:hari, status:'BELUM'}).tabel[0].baris.length===1);
const jk=lap({kode:'JUAL_KIRIM', dari:awal, sampai:hari});
ok('barang keluar: 600 kg, 2 surat jalan', jml(jk.tabel[0],5)===600 && jk.ringkas[0].nilai===2, jk.ringkas);
ok('barang keluar saring customer', lap({kode:'JUAL_KIRIM', dari:awal, sampai:hari, pihak:CUS2}).tabel[0].baris.every(r=>r[1]===CUS2));
const jso=lap({kode:'JUAL_SO', dari:awal, sampai:hari});
ok('daftar SO: sisa kirim 200', jml(jso.tabel[0],6)===200, jso.tabel[0].baris);
const jsoS=lap({kode:'JUAL_SO', dari:awal, sampai:hari, status:'SEBAGIAN'});
ok('daftar SO saring sebagian: '+CUS2, jsoS.tabel[0].baris.length===1 && jsoS.tabel[0].baris[0][2]===CUS2 && /dikirim baru sebagian/.test(jsoS.saring.teks));
const jc=lap({kode:'JUAL_CUSTOMER', dari:awal, sampai:hari}), ji=lap({kode:'JUAL_ITEM', dari:awal, sampai:hari});
ok('per customer & per barang total sama', jml(jc.tabel[0],2)===600 && jml(ji.tabel[0],1)===600);
ok('laporan beli / jual tanpa rupiah', ['BELI_TERIMA','BELI_SUPPLIER','BELI_PO','BELI_RETUR','JUAL_KIRIM','JUAL_CUSTOMER','JUAL_ITEM','JUAL_SO','JUAL_RETUR']
  .every(k=>lap({kode:k, dari:awal, sampai:hari}).tabel.every(t=>t.kolom.every(c=>c.fmt!=='rp'))));

console.log('— Opname, daur ulang, rusak, perlu beli —');
const og=lap({kode:'OPN_GUDANG', dari:awal, sampai:hari});
ok('opname gudang: 1 barang, selisih dicatat', og.tabel[0].baris.length===1 && og.tabel[0].baris[0][3]===480);
ok('selisih per barang', lap({kode:'OPN_SELISIH', dari:awal, sampai:hari}).tabel[0].baris.length===1);
const db=lap({kode:'DAUR_BATCH', dari:awal, sampai:hari});
ok('daur ulang: 12 → 11 kg, biaya jasa per kg 3000', db.tabel[0].baris.length===1 && db.tabel[0].baris[0][5]===11 && db.tabel[0].baris[0][10]===3000, db.tabel[0].baris);
ok('BS di chassen: kosong', lap({kode:'DAUR_BERJALAN'}).tabel[0].baris.length===0);
const rs=lap({kode:'STOK_RUSAK', dari:awal, sampai:hari});
const rusakSetuju=ctx.baca_(ctx.SHEET.KERUSAKAN).filter(x=>x.Status==='DISETUJUI').reduce((t,x)=>t+Number(x.Qty_Kg),0);
ok('barang rusak: 1 laporan, kg disetujui = yang mengurangi stok', rs.tabel[0].baris.length===1 && rs.ringkas[1].nilai===rusakSetuju, [rs.ringkas, rusakSetuju]);
ok('barang rusak: kolom nilai kerugian untuk yang boleh lihat HPP', rs.tabel[0].kolom.some(c=>c.fmt==='rp'));
ok('perlu beli jalan', lap({kode:'PERLU_BELI'}).tabel[0].baris.length>0);
ok('laba per bulan setahun: bulan ini ada', lap({kode:'LABA_TAHUN'}).tabel[0].baris.length>=1);

console.log('— Akses —');
tolak('STAF: laporan stok ditolak', ()=>lap({kode:'STOK_POSISI'}, STAF), /Supervisor \/ Admin/);
tolak('STAF: laba ditolak', ()=>lap({kode:'LABA_BULAN'}, STAF), /Supervisor|Manager/);
tolak('STAF: PDF ditolak', ()=>ctx.buatLaporanMenu({kode:'STOK_POSISI'}, STAF), /Supervisor \/ Admin/);
tolak('Bastari: opname ditolak', ()=>lap({kode:'OPN_GUDANG'}, PRD), /Manajemen/);
ok('Bastari: rekap shift boleh', lap({kode:'PROD_SHIFT', dari:awal, sampai:hari}, PRD).tabel[0].baris.length===2);
tolak('kode tidak dikenal ditolak', ()=>lap({kode:'APA_SAJA'}), /tidak dikenal/);
ok('whitelist RPC berisi laporan baru', ctx.RPC_WL.katalogLaporan && ctx.RPC_WL.laporanMenu && ctx.RPC_WL.buatLaporanMenu);

console.log('— PDF —');
const r=ctx.buatLaporanMenu({kode:'BELI_TERIMA', dari:awal, sampai:hari, pihak:SUP}, ADM);
ctx.lupakanMemo_();
const dok=ctx.baca_(ctx.SHEET.DOKUMEN).find(x=>x.ID===r.id), snap=JSON.parse(dok.Data_JSON);
ok('dokumen LAPORAN tersimpan dengan token', dok.Jenis==='LAPORAN' && !!r.token && r.judul==='REKAP BARANG MASUK' && /^LAP\/BELI_TERIMA\//.test(r.nomor));
ok('snapshot: laporan UMUM, saringan, tabel, A4 mendatar', snap.laporan==='UMUM' && snap.data.saring.teks===SUP && snap.data.tabel[0].baris.length===1 && snap.data.lebar===true);
ok('snapshot memakai nama perusahaan dari pengaturan', snap.perusahaan && typeof snap.perusahaan.nama==='string');

fs.unlinkSync(__dirname+'/.h138.js');
console.log(`\n${pass} lulus, ${fail} gagal`);
if (fail) process.exit(1);
