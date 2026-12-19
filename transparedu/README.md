# TransparEdu — Simulasi Transparansi & Akuntabilitas Anggaran Pendidikan

Aplikasi web interaktif berbasis **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Recharts**, dan **`lucide-react`** sebagai aksi nyata proyek sosial **Kelompok Besar-5 KK-01** (*Civic Integrity: Gerakan Mahasiswa Membangun Budaya Antikorupsi*, SDGs Tujuan 16).

> **Catatan Etika Simulasi:** Aplikasi ini menggunakan **Mode Simulasi Edukatif** (bukan data keuangan internal rahasia perguruan tinggi) untuk membantu mahasiswa memahami aliran alokasi biaya kuliah bulanan, akuntabilitas pos, dan evaluasi keadilan terhadap hak mahasiswa.

---

## Fitur Utama (4 Halaman)

1. **Simulator "Uang Saya Bulan Ini" (`/`):**
   - Preset biaya kuliah per semester (`Rp 8.000.000`, `Rp 10.000.000` default, `Rp 15.000.000`) atau nominal kustom yang otomatis dibagi 6 bulan.
   - Pemilih periode **Bulan 1 – Bulan 6** dan *toggle* tampilan **Rupiah (Rp)** vs **Persentase (%)**.
   - Grafik distribusi & perbandingan rencana vs. realisasi (Batang & Donat via Recharts).
   - Kartu kategori lengkap dengan *Impact Card* serta **modal *drill-down* sub-pos**.
   - Ringkasan konteks riset KK-01 (**BPK RI 2024**, **KPK 2024**, dan **UU No. 12 Tahun 2012 Pasal 63, 76, 78**).
2. **Linimasa Bulanan — Budget vs. Actual (`/timeline`):**
   - Grafik tren hak mahasiswa dan komposisi 5 kategori dari Bulan 1 hingga Bulan 6.
   - Sorotan peristiwa bulanan dan tabel perubahan pos (*over-budget* / *under-budget*) dengan filter.
3. **Lensa Keadilan & Simulasi What-If (`/scorecard`):**
   - Pengelompokan pos berdampak langsung ke hak & keadilan mahasiswa vs. operasional/administrasi umum.
   - *Slider* simulasi *What-If* interaktif untuk menguji pengalihan efisiensi operasional & acara seremonial ke **Beasiswa & Keadilan** serta **Hak Akademik & Lab** secara *real-time*.
4. **Catatan Akuntabilitas (`/feedback`):**
   - Formulir pertanyaan, catatan transparansi, atau usulan prioritas berbasis bulan dan kategori anggaran yang tersimpan persisten pada `localStorage` browser.

---

## Menjalankan Proyek Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` pada browser.

### Validasi TypeScript, Linting, & Production Build

```bash
npm run lint
npm run build
```
