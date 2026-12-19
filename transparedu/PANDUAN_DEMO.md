# Panduan Demo Presentasi — TransparEdu (Kelompok Besar-5 KK-01)

Panduan ini disusun agar alur demonstrasi aplikasi **TransparEdu** berjalan runtut, jelas di layar proyektor kelas, dan terhubung langsung dengan fokus riset **KK-01 (Latar Belakang Masalah Transparansi & Akuntabilitas Anggaran Pendidikan Tinggi)**.

---

## 1. Persiapan Sebelum Presentasi

1. Buka terminal di folder proyek `e:\KWN\transparedu`.
2. Jalankan server pengembangan:
   ```powershell
   npm run dev
   ```
3. Buka browser (Chrome/Edge) ke alamat:
   ```text
   http://localhost:3000
   ```
4. **Tips Proyektor:**
   - Gunakan mode layar penuh (`F11`) atau zoom browser `100%–110%` agar angka KPI dan grafik terbaca jelas dari bangku belakang.
   - Pastikan Anda berada di halaman utama (`/`) sebelum mulai berbicara.

---

## 2. Alur Demo Langkah demi Langkah (Estimasi 5–7 Menit)

### Langkah 1: Pengantar & Simulator "Uang Saya Bulan Ini" (`/`)
1. **Tekankan Etika Simulasi:** Tunjukkan *banner* biru di paling atas bertuliskan **Mode Simulasi Edukatif** — jelaskan bahwa seluruh angka adalah skenario simulasi untuk literasi anggaran, bukan data keuangan internal rahasia perguruan tinggi.
2. **Simulasikan Biaya Kuliah:**
   - Tunjukkan kondisi awal default: **Rp 10.000.000 / semester** (otomatis terbagi menjadi **Rp 1.666.667 / bulan** pada **Bulan 1**).
   - Coba klik preset **Rp 15.000.000** atau ubah *toggle* tampilan antara **Rupiah Simulasi (Rp)** dan **Persentase (%)** untuk menunjukkan bahwa semua kartu dan grafik ikut berubah secara *real-time*.
3. **Buka Rincian Sub-Pos (*Drill-Down*):**
   - Klik salah satu kartu kategori (misalnya **Hak Akademik & Lab** atau **Beasiswa & Keadilan**).
   - Tunjukkan modal *drill-down* yang menampilkan rincian sub-pos, perbandingan rencana vs. realisasi, serta catatan akuntabilitasnya, lalu tutup modal.
4. **Hubungkan dengan Riset KK-01:**
   - Gulir ke bagian **"Mengapa Transparansi & Akuntabilitas Anggaran Ini Penting?"**.
   - Jelaskan secara singkat 3 pilar latar belakang masalah:
     - **Temuan BPK RI (2024):** Potensi kelebihan pemungutan UKT & IPI hingga **Rp742,67 miliar** pada 6 PTN-BH *(sampaikan catatan wajib: bukan otomatis bukti tindak pidana korupsi, melainkan temuan pengelolaan & kepatuhan keuangan)*.
     - **Kajian KPK (2024):** Disparitas alokasi operasional & kerentanan kecurangan jalur mandiri.
     - **UU No. 12 Tahun 2012:** Pasal 63 (transparansi & akuntabilitas), Pasal 76 (hak bantuan mahasiswa kurang mampu), dan Pasal 78 (publikasi laporan tahunan), selaras dengan **SDGs Tujuan 16**.

---

### Langkah 2: Linimasa Bulanan — Budget vs. Actual (`/timeline`)
1. Klik menu **Linimasa Bulanan** di navbar atas.
2. Tunjukkan grafik **Tren Hak Mahasiswa** dari Bulan 1 hingga Bulan 6:
   - Soroti bagaimana pada **Bulan 4 (Pertengahan Semester)** porsi hak mahasiswa turun menjadi **61,0%** akibat lonjakan pos seremonial & utilitas gedung, lalu pulih pada **Bulan 5 (72,0%)** setelah evaluasi.
3. Gulir ke **Tabel Pergeseran Pos** dan coba gunakan filter **"Menunggu Laporan / Perlu Klarifikasi"** untuk menunjukkan pos mana saja yang membutuhkan pengawasan mahasiswa.

---

### Langkah 3: Lensa Keadilan & Simulasi *What-If* (`/scorecard`)
1. Klik menu **Lensa Keadilan & What-If** di navbar atas.
2. Klik tombol **"Uji Kasus Bulan 4 (Perlu Klarifikasi)"** agar skenario paling kontras langsung tampil.
3. Tunjukkan pembagian dua kelompok besar:
   - **Dampak Langsung ke Hak & Keadilan Mahasiswa** (`Hak Akademik & Lab`, `Beasiswa & Keadilan`, `Kesejahteraan & UKM`).
   - **Operasional & Administrasi Umum** (`Operasional & Gedung`, `Administrasi & Non-Akademik`).
4. **Mainkan *Slider* What-If:**
   - Geser *slider* **Efisiensi Administrasi & Acara Seremonial** dan **Efisiensi Utilitas Operasional & Gedung**.
   - Tunjukkan perubahan langsung pada **Skor Simulasi What-If**, **Tambahan Dana Hak Mahasiswa (Rp/bulan & Rp/semester)**, serta grafik perbandingan Sebelum vs. Sesudah.

---

### Langkah 4: Catatan Akuntabilitas Mahasiswa (`/feedback`)
1. Klik menu **Catatan Akuntabilitas** di navbar atas.
2. Tunjukkan daftar catatan yang sudah ada (bisa disaring berdasarkan bulan atau kategori).
3. Tambahkan 1 catatan baru secara langsung:
   - Pilih **Bulan 4** dan kategori **Administrasi & Non-Akademik**.
   - Klik salah satu tombol **"Isian Cepat untuk Demo"** (atau ketik pertanyaan singkat), lalu klik **Simpan Catatan Akuntabilitas**.
4. Tekan **`F5` (Refresh Browser)** untuk membuktikan bahwa catatan tetap tersimpan di `localStorage` browser tanpa memerlukan *backend* atau *database*.

---

## 3. Antisipasi Pertanyaan Dosen / Penilai (FAQ Singkat)

- **Apakah data di aplikasi ini merupakan data asli keuangan kampus?**  
  *Bukan.* Aplikasi menggunakan **Mode Simulasi Edukatif** yang dirancang realistis untuk melatih literasi anggaran mahasiswa dan mendemonstrasikan konsep transparansi serta akuntabilitas.
- **Mengapa fokusnya dibagi per bulan (Bulan 1–6)?**  
  Agar mahasiswa dapat merasakan aliran biaya kuliahnya secara konkret setiap bulan dalam satu semester, sekaligus melihat dinamika perubahan antara rencana dan realisasi (*variance*).
- **Bagaimana kaitan aplikasi ini dengan topik KK-01?**  
  KK-01 berfokus pada **Latar Belakang Masalah** transparansi, akuntabilitas, dan pemenuhan hak mahasiswa. Aplikasi ini menerjemahkan temuan BPK RI 2024, kajian KPK 2024, dan amanat UU No. 12 Tahun 2012 menjadi pengalaman simulasi interaktif.
