# H-Plast IPC — notes for Claude Code

IPC (Inventory & Production Control), branded **H-Plast**: a phone-first PWA for a polybag factory. Staff log every stock movement (kg, optional photo); the system computes stock, moving-average cost (HPP), monthly COGS / gross profit / shrinkage, PO / SO with payment terms, scrap recycling via an outside crusher (chassen), and printable documents (invoice, SO, PO, surat jalan).

## How the owner works
- Talks in a casual mix of Bahasa Indonesia and English — answer the same way and keep his terms (surat jalan, SO, BS, chassen, opname, tutup bulan, HPP, bal, sak, dus).
- Concise: do the work, then report in a few lines (what changed, what is live, what he needs to do).
- Verify like a staff member on a phone (Pixel-7-size viewport, touch), not only with unit tests.
- **"Simple, no menu behind a menu."** Actions sit on the screen where the work happens. The app must follow how the floor really works (print → sign → load → send → photo).
- Staff are not tech-savvy and use cheap Android phones. Speed beats beauty.

## Hard rules
1. This project is H-Plast only — never put names of other businesses into code, data, docs, fixtures or commits.
2. **Live data is sacred.** Before any import, reset, purge, merge, migration or bulk edit on live: back up first, get explicit OK, then do it. Dated changes must not disturb later transactions.
3. **Never create test rows/documents on live** — use the test environment or a local worker.
4. The admin key is a Worker secret: never print it, put it in chat, docs, commits or scripts (scripts read it from a local file at run time).
5. Never commit live exports, backups, keys or `ipc-live.json` — the repo is public.
6. Production deploys only with the owner's go-ahead in that conversation. Order: backend → frontend → test env. Test env first when asked.
7. Never deploy Worker code through the Cloudflare dashboard / browser — only wrangler.
8. Prices / HPP / Rp are filtered **on the server** (`bolehLihatHpp_`); STAF never receives money fields. Every new endpoint keeps that. `keluar()` must wipe every screen that can show money.
9. Every write path validates all lines first and fails as a whole (engine rollback); errors name the line ("Baris #8 (Polybag KW): …").
10. Every cancellation needs a reason (≥ 3 chars); cancel = status DIBATALKAN + audit log, never hard delete.
11. Kilograms are the stored unit; "bal" is display/entry only (`KG_PER_BAL`).
12. All UI text is i18n in `apps-script/Script.html` (`T.id` + `T.en`) — add both for every new label; never change existing label text unless asked.

## Layout
- `apps-script/*.gs` — business logic (Apps Script style, Indonesian names). `Config.gs` (`APP.versi`, sheets, headers, defaults), `Server.gs` (RPC whitelist `RPC_WL`, users/access, receipts/shipments, reports), `Pembelian.gs` (PO, migrations), `Penjualan.gs` (SO, export), `Produksi.gs` (shift reports), `TutupBulan.gs`, `DaurUlang.gs`, `Dokumen.gs`, `Media.gs`.
- `apps-script/Index.html` + `Styles.html` + `Script.html` — the whole frontend.
- `cloudflare/src/` — Worker (`worker.js` routes, `mesin.js` Sheets-on-SQLite engine, `shim.js`, generated `backend.js`).
- `tools/` — `build-cf.py` (backend bundle), `build-app.py` (PWA → `docs/app/`; on the `test` branch `--test` → `docs/app-test/`), `build-demo.py` (offline demo → `docs/index.html`).
- Generated files are never hand-edited: `cloudflare/src/backend.js`, `docs/app/*`, `docs/app-test/*`, `docs/index.html`.
- A new `.gs` file must be added to `tools/build-cf.py`, `tests/harness.js` and `tools/build-demo.py`.

## Dev workflow
1. Edit `apps-script/*` (and `cloudflare/src/worker.js` only for routes/pages).
2. `python3 tools/build-cf.py && python3 tools/build-app.py && python3 tools/build-demo.py`, then `node --check cloudflare/src/backend.js cloudflare/src/worker.js`.
3. `cd tests && npm test` — every suite green (sheet harness + `IPC_HARNESS=cf` SQLite reruns). Add a test section for every feature; new money fields need a STAF-filter test.
4. e2e in `tests/e2e/` against a local `wrangler dev` (see its README) — phone viewport, Chromium and WebKit, with and without reduced motion.
5. Bump `versi` in `Config.gs` and the expected version in `tests/test-cf.js` + `tests/test-v9.js`.
6. Commit on `main`; merge into `test` and rebuild `docs/app-test` for the test environment.
7. Schema changes: add to `HEADER`, bump the version — `migrasiSkema` adds missing sheets/columns on the next request. Write a versioned `migrasiVx_` only for data changes (flag it with a Log_Audit row so it runs once).

## Shipping flow (v13 "alur kirim", v13.1 "Buat DO opsional")
- Three steps, each on the screen where the work happens: **SO** → **Buat DO** (optional since v13.1; `siapkanKiriman`: surat jalan number + printable/WA document at once, no stock movement) → **Kirim** (`kirimKiriman` for a DO draft, or **`kirimLangsung`** straight from the SO card / "Kirim langsung" on the DO screen / "Kirim BS langsung" on the daur screen = DO + kirim in one call, the surat jalan is still created automatically; actual kg, date, signed-DO photo — only here stock moves and `Pengiriman` / `Daur_Ulang` rows are written; the photo may follow → "Belum foto DO", `fotoSj`). Never add an entry point that writes `Pengiriman` / `Daur_Ulang` without a `Kiriman` row: every shipment must have a DO document behind it (Max, 4 Nov 2026: step 2 is optional for the staff, but the printable DO must always exist).
- Data: `Kiriman` + `Kiriman_Detail` (`apps-script/Kiriman.gs`), `Pengiriman.ID_Kiriman` / `Daur_Ulang.ID_Kiriman`. Old rows without `ID_Kiriman` are shown virtually as "sudah dikirim" (`kirimanLama_`) — no migration. Over-planning against the SO is rejected per line; short stock only warns.
- Access: create/edit/cancel DO = `bolehSj_`; Kirim + DO photos = `bolehKirim_` (GUDANG); lists `bolehLihatKiriman_`. `kirimLangsung` needs `bolehKirim_` (it runs `siapkanKiriman` → `bolehSj_` as well; if the kirim step fails the fresh draft is cancelled again).
- UI: `bukaKiriman(tab, idSo)` (DO screen: Siap kirim / Belum foto DO / Sudah dikirim), `blokDoSo` on the SO card, `bukaKirimDo` sheet with the photo chooser Kamera / Galeri / Buat-cetak DO (`bukaSumberFotoDo`), `cetakDo` = document modal in view mode. Daur ulang uses the same DO draft (`simpanDoDaurUI`). v13.1: `bukaKirimLangsung(k)` = the same sheet without a DO (`S.kirim.langsung`, qty 0 = size not shipped), `bukaKirimLangsungSo(no)` from the SO card / home card, `lanjutKirimDariForm` / `lanjutKirimDaur` (forms in kirim mode: `S.doKirim` / `S.daurKirim`, primary button "Lanjut ke Kirim"), `buatDoDariKirim` (the photo chooser's "Buat / cetak DO" turns the direct sheet into a DO draft). The big top buttons (`#doAtas` with Buat DO + Kirim langsung, `#daurAtas`) are hidden while a form is open — no second "Buat DO" that wipes the form; the SO select keeps showing the chosen SO.

## Shift reports: view → edit → delete (v13.2, Max 6 Nov 2026)
- Tapping a report card opens a **view-only** screen (`bukaShift` → `S.shiftLihat`, `gambarDetailShift` renders `#shiftDetail` with no inputs at all). Changing happens only through "Edit laporan" (`editShift` → `segShift('edit')`: the form with a "Mode edit" banner, "Simpan perubahan" / "Batal ubah", the tab bar hidden). "+ Isi laporan" (`segShift('new')`) is always a blank form — an old report is never carried into it. After saving an edit the user lands back on the view screen of the same report. Reports stay editable/deletable at any time (also after the shift, e.g. cutting added later) until the month is closed.
- **Every delete / cancel in the app goes through `yakinHapus(sebutan, kunciAlasan, hapus, ket)`**: ① "Yakin mau hapus / membatalkan {x}?" with [Kembali] [Ya, hapus] (red) → ② mandatory reason sheet [Kembali] [Hapus]. Never call `mintaAlasan` alone for a destructive action and never use `tanya()` for one. Row descriptions for the dialog are registered while rendering with `apa(id, teks)`. "Hapus laporan" = `batalkanLaporanShift` (status DIBATALKAN + audit, not a hard delete). `hapusSku(kode, ident, alasan)` and `hapusKontakWa(id, ident, alasan)` require the reason on the server too (logged).
- `dialog(pesan, adaIsian, nilai, { ok, batal, bahaya })` sets the button labels per call; plain `tanya()` / `isian()` keep "Batal" / "OK".

## SKUs, BS and the stock report (v13.3, Max 13 Nov 2026)
- **One BS SKU for all qualities**: all BS is mixed and recycled into biji KW, so live uses a single scrap SKU `SCR-BS` "BS (KW + Super + Super Plus)" with **no Kualitas**. `bsUmum_()` (Produksi.gs) = active scrap without Kualitas, preferring code `SCR-BS`; `petaKualitas_()` falls back to it for every quality without its own BS SKU (`bsUmum: true`). `susunShift_` accepts BS lines without kualitas, stores general-BS lines with empty Kualitas and merges them per machine. The shift form and opname produksi show ONE BS row per machine when all qualities share the same BS SKU (`bsTunggal()`), otherwise per quality (tests and the demo still use per-quality `SCR-BS-*`). Roll / polybag qualities stay KW / Super / Super Plus (they are biji mixes).
- **Migrations must not resurrect deleted SKUs**: `migrasiV10_` tops up missing `DUMMY_ITEM` SKUs on every import and every new version; since v13.3 it skips codes deleted/merged by an admin (`skuDihapusAdmin_()` reads `ADMIN_SKU "hapus …"` and `GABUNG_ITEM "A → B"` from Log_Audit) and per-quality BS when a general BS exists. Always remove SKUs through `hapusSku` / `gabungItem` (they log), never by deleting rows.
- Item names on live: "Biji Plastik Super (A1)", "Biji Plastik Super Plus (Plani Jaya)", "Antifoam (Pelembap)", pigments "Pigmen KW" + "Pigmen 3510". There is no separate recycled-pellet SKU on live: chassen results are received as Biji Plastik KW (RM-BP-DU and RM-BIJI-PLASTIK-DAUR-UL were merged into RM-BP-KW and deleted on 14 Nov 2026; RM-BP-DU stays in `DUMMY_ITEM` for the demo/tests only).
- Laporan → Stok is split into Bahan baku · Roll · Barang jadi · BS (`gambarStok`, `S.stokKat`, groups by `kategori`; KEDUANYA counts as Barang jadi), each with its own KPI tiles.
- Live data changes for SKUs are scripted in `~/Claude Co Work/ipc-cloudflare/migrasi/` (run on a local harness copy of the export, diff, then `/admin/impor`).

## Stock value, susut and chassen fee (v13.4, Max 26–27 Nov 2026)
- **Costing (`hitungRata_`) never clamps a negative position to 0.** When more goes out than the position holds, the shortfall is kept per item (`kurang` kg + `nilaiKurang` at the last known average) and the next `masuk` settles it first. Invariant, tested in `test-v13.js` / `test-v134.js`: `pos[k].stok` (= `qty − kurang`) equals `hitungStokSemua_()[k].gbj` for every item. Readers use `pos[k].stok` and `pos[k].nilaiBersih` (never `qty` / `nilai` alone); a price difference between the estimate and the goods that settle it lands in that month's COGS. The old clamp counted later receipts in full, so the closing stock value contained goods that did not exist (phantom value) and profit was overstated.
- Negative stock is shown as it is in Laporan → Nilai stok (pill "stok minus", red, negative value) and reduces the totals; an opname settles it.
- **Susut = what cannot be used again** = hilang di produksi (bahan masuk − polybag − BS − perubahan stok roll) + susut daur ulang (BS sent − pellets returned, counted in the month the batch is RECEIVED). BS is reported on its own (it is recycled) with % of bahan masuk; BS cutting % is of roll used. Stock-opname differences are NOT susut: they are shown as a separate info line. `laporanBulanan_().susut` carries all parts; top-level `susutKg` / `susutPersen` (stored by `tutupBulan`) are the new total.
- **Chassen fee is typed per kg of pellets returned** (form + "Isi biaya jasa"); the UI shows `kg × Rp = total` and sends the TOTAL, the server still stores `Biaya_Jasa` as a total. Above Rp 20.000 per kg (`JASA_PER_KG_WAJAR`) the UI asks first, because a total was probably typed.
- Never put a literal rupiah amount ("Rp" followed by a digit) anywhere in `Script.html` / `Index.html`, comments included: the e2e check "STAF: tidak ada Rp" reads the whole page text.

## Editing and deleting completed PO / SO (v13.5, Max 8 Dec 2026)
- Lines with status SELESAI show **Ubah** and **Batalkan** like open lines; every non-cancelled PO / SO card has **Hapus PO / Hapus SO** (`hapusPo(noPo, alasan, ident, opsi)` / `hapusSo(...)`: all active lines, every line is checked before anything changes).
- Cancelling a line that already has receipts / shipments cascades only when the call carries `opsi.ikutPenerimaan` / `opsi.ikutPengiriman` (the UI asks first and names the kg) and the user has the GUDANG module or is ADMIN (Deny, SO only, cannot). Refused when a linked receipt / shipment is in a closed month or older than MAKS_EDIT_HARI, when a receipt has a supplier return, or when the PO has a supplier invoice that is MENUNGGU / VALID. Without the flag the old messages stay ("sudah ada penerimaan", "Sudah ada pengiriman").
- Cascade effects: receipts / shipments → DIBATALKAN (Catatan_Tinjau names the PO / SO), `sinkronPo_` / `sinkronSo_`; a DO left without active shipments → DIBATALKAN and its SJ document dies; a DO with other lines stays DIKIRIM, `Total_Kg` and Kiriman_Detail are rewritten from the active shipments (`rapikanKirimanSesudahBatal_`). When every line of a PO / SO is cancelled, its PO document or SO + INVOICE documents are cancelled (`tutupDokumenJikaBatalSemua_`).
- `ubahPo`: a new price on a line with receipts is copied to those receipts' `Harga_Per_Kg` (same as invoice validation); refused if one is in a closed month. `ubahSo`: a new price is refused if a linked shipment is in a closed month. Both accept `perubahan.kode` (change the item) only while nothing was received / shipped; for SO also not while the line is in a DO draft.

## Keuangan: payments, cash and the SO / PO cards (v13.6, James 9 Dec 2026)
- **One sheet `Kas`** (`Keuangan.gs`) holds SO payments (`Jenis` SO, `Arah` MASUK), PO payments (PO, KELUAR) and other income / expenses (LAIN). Payments hang on the SO / PO **number**, several per document (DP, cicilan, pelunasan), and are allowed before any goods move. Nothing here touches stock, HPP or laba kotor.
- Meaning of the numbers (`infoBayar_`): `sisa` = document value − paid; `tagihan` (piutang / hutang in the reports) = value of goods already shipped / received − paid; `uangMuka` = paid − value already shipped / received. `lewatTempo` needs sisa > 0, a due date in the past, and (TOP counted from the document date or goods already moved).
- Access: module **KEUANGAN** (`bolehKeuangan_`; ADMIN and SUPERVISOR with the module). Recording, editing, cancelling, the Keuangan screen and reports need it. Users with only SO or PO may read the payment status of their own side (`bolehLihatBayar_`, `getKonteks().lihatBayarSo / lihatBayarPo`). STAF gets nothing. `daftarSo` / `daftarPo` attach `bayar` to each row only when allowed.
- No approval step anywhere (James: reporting only). Cancel = `batalkanKas` with a reason, status DIBATALKAN; cancelled payments stay visible in the journey (`perjalananDok().pembayaranBatal`). Proof photo is optional everywhere (`Foto_URL` + `Foto_ID`, so the orphan-photo cleaner protects it).
- Opening balance: `saldoAwalKas({sampai, kecuali, jenis, coba, penuh})`, admin-only through `/admin/jalankan` (not in `RPC_WL`). For SO / PO dated up to `sampai` it records the value of goods **already shipped / received** as paid (`Metode` SALDO_AWAL; `penuh:true` = the whole document value); those rows are left out of every cash-flow total. Run it once with the cut-off the owner chooses, `coba:true` first.
- `migrasiV13_6_` gives KEUANGAN to the account named Yansen only (James: he is the one who records); anyone else gets it in Admin → Pengguna. On live Deny has PO + SO + PRODUKSI + GUDANG, so a rule based on modules would have included him.
- Reports (`laporanKeuangan` on screen, `buatLaporanKeuangan` → `Dokumen` row `Jenis` LAPORAN → `/dok/<token>`, rendered by `halamanLaporan` in `worker.js`): PIUTANG, HUTANG (position today, grouped per customer / supplier, instalments in red), KAS (dated table + totals per group), BAYAR_MASUK, BAYAR_KELUAR. The company name comes from the `PERUSAHAAN_NAMA` setting, never from code.
- SO / PO lists load once with status `'LENGKAP'` (all open lines + everything from the last 365 days) and are grouped per document in the browser (`susunDaftar`). A partly shipped SO stays whole under "Belum dikirim" until every line is done. Tabs and pills use plain words: Belum dikirim / Dikirim sebagian / Sudah dikirim, Belum diterima / Diterima sebagian / Sudah diterima, Belum dibayar / Dibayar sebagian / Lunas, Lewat jatuh tempo, Lewat jadwal kirim / datang. Do not bring back "Terbuka / Selesai".
- Cards are a **summary + next step**: number, name, date, TOP, kg, value, status pills, then the buttons for what comes next ("Kirim barang", "Terima barang", "Catat pembayaran") and "Status & pembayaran" (journey sheet). Line items, Ubah / Batalkan, DO block, documents and Hapus sit behind **Detail** (`bukaRinci`, state in `S.soBuka` / `S.poBuka`). Keep ids `so-<no>`, `sor-<id>`, `po-<no>`, `por-<id>`, `soTambah-<no>`.
- Filter chips above both lists (Belum dibayar · Lewat jatuh tempo · Belum dikirim / diterima · Lewat jadwal) look across every document and switch the tab to Semua; a date range filters by document date, ship / arrival date or due date.
- "Terima barang" on a PO card = `bukaTerimaPo(no)`: the receipt form with supplier and that PO's open lines filled in (`S.poAuto`), returning to the PO list after saving (`S.rcvKembali`).
- **Every save asks first.** `panggil()` is wrapped: functions listed in `YAKIN_FN` open a "lanjut atau tidak" sheet ([Tidak] [Ya, lanjut]) before anything is sent. It is skipped for 1.5 s after the user accepted another dialog (`baruYakin()`), so delete / cancel flows that already asked do not ask twice. "Tidak" rejects with an empty-message error (`e.batal`); `toast('')` shows nothing, callers' `.catch` must restore their button. A new write function must be added to `YAKIN_FN`.
- e2e: cards are collapsed, so `pasangBuka()` in `e2e-v11.mjs` draws them open for the older checks (`window.__bukaSemua`); the v13.6 block switches it off and uses real clicks.

## Laporan keuangan per report with filters (v13.7, James 9 Dec 2026)
- James: no "export everything at once"; each report on its own, with filters, as a PDF like the accountant's. **Laporan → tab Keuangan** (`segRepKeu`, only `bisaKeuangan`) and Keuangan → Laporan render the same screen (`lapKeuUI(wadah)`; ids are shared, so opening one clears the other). Jual / Beli tabs carry a shortcut button (`tombolLapKeu`). The CSV "Ekspor" tab stays (never remove what users use).
- Reports (`susunLaporanKeuangan_`): PIUTANG / HUTANG (filter pihak, `lewat`), REKAP_JUAL / REKAP_BELI (one row per surat jalan like one accounting invoice; an SJ with two SOs is one row; value = kg × SO price / receipt price, equals `laporanBulanan_().penjualan`; filter pihak, `status` SEMUA|BELUM|LUNAS), BAYAR_MASUK / BAYAR_KELUAR (money in / out incl. LAIN; `sumber` SEMUA|DOK|LAIN; PO / SO payments carry the document's items as `isi`), KAS (filter pihak), TAHUNAN (12 months: kg sold, sales, purchases, money in / out). Saldo awal never counts as cash. `d.saring` is stored in the PDF snapshot and printed as "Filter: …"; REKAP / TAHUNAN pages are A4 landscape (`.lap.lebar`).

## Frontend conventions (v12.10 "fluid")
- Design tokens are CSS variables at the top of `Styles.html`: palette (teal brand + neutrals + status; only tints/shades of existing colours), radius 10/14/20, one soft shadow, motion curves/durations. Animate only `transform` / `opacity`; `prefers-reduced-motion` makes everything instant; controls are never hidden behind an entrance animation.
- Icons: one inline stroke sprite in `Index.html` (`<symbol id="i-…">`), used via `ikon(name, 'tx'?)` in JS or `<svg class="i"><use href="#i-…"/></svg>`. No emoji in the UI.
- No native `prompt`/`confirm`/`alert`: use `tanya(msg)` / `isian(msg, value)` / `mintaAlasan(key)` (in-app sheet, Promise-based; callers are `async`).
- Client validation: `galat(message, fieldIdOrEl)` = toast + shake + message under the field.
- Reports: `kpiHtml`, `batangHtml`, `GRAFIK[...]` + `pasangGrafik(el)` (hand-built SVG line charts with tooltip/crosshair, sparklines, count-up). No chart libraries, no new CDNs, system fonts only.
- Status labels: sentence case, dot + text (`.pill`); cancelled rows `.batal` (dimmed + strikethrough).

## Gotchas
- `pkill wrangler` / `workerd` in the same shell as other commands can kill that shell — run it on its own.
- e2e: `segSo()` only renders when `S.view === 'so'` (call `tampil('so')` first). Combo/search lists pick on click, not pointerdown (phones fire a ghost click into whatever is underneath).
- The engine keeps sheets in memory; a function that writes then throws is rolled back by `panggil()` — but only if it throws. Validate everything first anyway.
- A tab left open across a deploy keeps old JS until reload (network-first service worker).
- The offline demo (`tools/seed.js`) exposes every function in `RPC_WL`; a backend function missing from the whitelist fails in the demo with "reading 'apply'".
- e2e on the Mac: `tests/e2e/run-e2e-mac.sh` needs `WRANGLER` (any wrangler 4 install) and `E2E_HOME`; Chromium, `--reduced-motion` and `--browser webkit` run one after another (fixed ports 8090/8787).
- `/dok/<token>` pages load html2pdf from cdnjs; a cross-origin fetch of them from the app can fail — test in a tab.
- The global `table` rule has `min-width:460px` and `white-space:nowrap` cells: a table inside a card on a phone needs `min-width:0` and `white-space:normal` (see `.lap-tabel`).
- Free Cloudflare plan: one Durable Object (one region), ~128 MB memory, photos count toward storage. No offline mode.
