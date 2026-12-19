import type {
  AccountabilityNote,
  MonthlyBudgetSnapshot,
} from "@/types/budget";

export const CATEGORY_META = [
  {
    id: "akademik-lab",
    name: "Hak Akademik & Lab",
    color: "#1D4ED8",
    isStudentDirectRight: true,
  },
  {
    id: "beasiswa-keadilan",
    name: "Beasiswa & Keadilan",
    color: "#059669",
    isStudentDirectRight: true,
  },
  {
    id: "kesejahteraan-ukm",
    name: "Kesejahteraan & UKM",
    color: "#0D9488",
    isStudentDirectRight: true,
  },
  {
    id: "operasional-gedung",
    name: "Operasional & Gedung",
    color: "#64748B",
    isStudentDirectRight: false,
  },
  {
    id: "administrasi-nonakademik",
    name: "Administrasi & Non-Akademik",
    color: "#D97706",
    isStudentDirectRight: false,
  },
] as const;

export const MONTHLY_BUDGET_DATA: MonthlyBudgetSnapshot[] = [
  {
    month: 1,
    label: "Bulan 1",
    phaseLabel: "Awal Kuliah",
    headlineEvent: "Aktivasi lisensi kuliah, lab, dan keringanan UKT awal.",
    summaryNote:
      "Belanja lab naik sedikit untuk lisensi awal, sedangkan dana UKM masih bertahap.",
    categories: [
      {
        id: "akademik-lab",
        name: "Hak Akademik & Lab",
        description:
          "Biaya perangkat lab, lisensi aplikasi kuliah, dan Wi-Fi kampus.",
        color: "#1D4ED8",
        isStudentDirectRight: true,
        plannedPct: 28,
        actualPct: 29,
        status: "Terverifikasi",
        impactText:
          "Aplikasi kuliah, akses jurnal, dan komputer lab siap sejak minggu pertama.",
        subItems: [
          {
            id: "lab-pc",
            name: "Perawatan PC & Perangkat Lab",
            plannedShareOfCategory: 0.35,
            actualShareOfCategory: 0.34,
            note: "Kalibrasi unit komputer dan penggantian SSD di 4 ruang praktikum dasar.",
          },
          {
            id: "lab-software",
            name: "Lisensi Software & Cloud",
            plannedShareOfCategory: 0.4,
            actualShareOfCategory: 0.42,
            note: "Perpanjangan paket lisensi tahunan statistik, CAD, dan kredit cloud mahasiswa (+2 pp akibat penyesuaian kurs).",
          },
          {
            id: "lab-wifi",
            name: "Bandwidth & Infrastruktur Wi-Fi",
            plannedShareOfCategory: 0.25,
            actualShareOfCategory: 0.24,
            note: "Operasional titik akses Wi-Fi gedung kuliah dan perpustakaan pusat berjalan sesuai kontrak.",
          },
        ],
      },
      {
        id: "beasiswa-keadilan",
        name: "Beasiswa & Keadilan",
        description:
          "Subsidi silang UKT, dana darurat, dan fasilitas mahasiswa disabilitas.",
        color: "#059669",
        isStudentDirectRight: true,
        plannedPct: 22,
        actualPct: 21,
        status: "Terverifikasi",
        impactText:
          "Membantu mahasiswa kurang mampu tetap bisa kuliah tanpa terhambat UKT.",
        subItems: [
          {
            id: "bea-ukt",
            name: "Subsidi Silang / Keringanan UKT",
            plannedShareOfCategory: 0.65,
            actualShareOfCategory: 0.64,
            note: "Penyaluran gelombang 1 keringanan dan penyesuaian golongan UKT bagi pemohon tervalidasi.",
          },
          {
            id: "bea-darurat",
            name: "Dana Darurat Mahasiswa",
            plannedShareOfCategory: 0.2,
            actualShareOfCategory: 0.2,
            note: "Cadangan bantuan krisis keluarga atau musibah mahasiswa terserap penuh sesuai plafon awal.",
          },
          {
            id: "bea-disabilitas",
            name: "Aksesibilitas & Dukungan Disabilitas",
            plannedShareOfCategory: 0.15,
            actualShareOfCategory: 0.16,
            note: "Penyediaan juru bahasa isyarat kelas dan perangkat pembaca layar perpustakaan.",
          },
        ],
      },
      {
        id: "kesejahteraan-ukm",
        name: "Kesejahteraan & UKM",
        description:
          "Layanan klinik, konseling mahasiswa, dan dana kegiatan UKM/Ormawa.",
        color: "#0D9488",
        isStudentDirectRight: true,
        plannedPct: 15,
        actualPct: 14,
        status: "Menunggu Laporan",
        impactText:
          "Menjamin layanan konseling dan dukungan awal program kerja UKM.",
        subItems: [
          {
            id: "kes-klinik",
            name: "Layanan Kesehatan & Konseling",
            plannedShareOfCategory: 0.45,
            actualShareOfCategory: 0.5,
            note: "Pemeriksaan kesehatan mahasiswa baru dan sesi konseling awal semester.",
          },
          {
            id: "kes-ukm",
            name: "Dana Kegiatan UKM & Ormawa",
            plannedShareOfCategory: 0.55,
            actualShareOfCategory: 0.5,
            note: "Sebagian proposal UKM masih dalam proses verifikasi administrasi pencairan.",
          },
        ],
      },
      {
        id: "operasional-gedung",
        name: "Operasional & Gedung",
        description:
          "Listrik, air bersih, AC ruang kuliah, kebersihan, dan keamanan kampus.",
        color: "#64748B",
        isStudentDirectRight: false,
        plannedPct: 22,
        actualPct: 22,
        status: "Terverifikasi",
        impactText:
          "Menjaga ruang kuliah tetap bersih, sejuk, dan aman setiap hari.",
        subItems: [
          {
            id: "ops-utilitas",
            name: "Listrik, Air, & AC",
            plannedShareOfCategory: 0.6,
            actualShareOfCategory: 0.62,
            note: "Konsumsi daya meningkat ringan saat pekan orientasi dan kuliah perdana.",
          },
          {
            id: "ops-kebersihan",
            name: "Kebersihan & Keamanan",
            plannedShareOfCategory: 0.4,
            actualShareOfCategory: 0.38,
            note: "Kontrak tenaga kebersihan dan pengamanan area parkir serta gerbang kampus.",
          },
        ],
      },
      {
        id: "administrasi-nonakademik",
        name: "Administrasi & Non-Akademik",
        description:
          "Biaya tata kelola kantor kampus, acara seremonial, dan humas.",
        color: "#D97706",
        isStudentDirectRight: false,
        plannedPct: 13,
        actualPct: 14,
        status: "Menunggu Laporan",
        impactText:
          "Acara pembukaan semester naik sedikit; perlu dipantau agar tidak berlebih.",
        subItems: [
          {
            id: "adm-tatakelola",
            name: "Manajemen & Tata Kelola",
            plannedShareOfCategory: 0.65,
            actualShareOfCategory: 0.6,
            note: "Operasional sekretariat akademik dan layanan administrasi mahasiswa awal semester.",
          },
          {
            id: "adm-seremonial",
            name: "Acara Seremonial & Humas",
            plannedShareOfCategory: 0.35,
            actualShareOfCategory: 0.4,
            note: "Rangkaian seremonial pembukaan semester dan publikasi; rincian kuitansi katering & dekorasi masih direkap.",
          },
        ],
      },
    ],
  },
  {
    month: 2,
    label: "Bulan 2",
    phaseLabel: "Praktikum",
    headlineEvent: "Kebutuhan lab & Wi-Fi melonjak, dana UKM masih tertahan.",
    summaryNote:
      "Belanja lab naik 3% saat praktikum padat, sementara pencairan dana UKM melambat.",
    categories: [
      {
        id: "akademik-lab",
        name: "Hak Akademik & Lab",
        description:
          "Dukungan sarana belajar langsung: perangkat keras laboratorium, lisensi aplikasi akademik, dan jaringan internet kampus.",
        color: "#1D4ED8",
        isStudentDirectRight: true,
        plannedPct: 30,
        actualPct: 33,
        status: "Terverifikasi",
        impactText:
          "Penambahan kapasitas perangkat lab dan bandwidth mengurangi antrean komputer praktikum dan menjaga koneksi Wi-Fi tetap stabil.",
        subItems: [
          {
            id: "lab-pc",
            name: "Perawatan PC & Perangkat Lab",
            plannedShareOfCategory: 0.35,
            actualShareOfCategory: 0.38,
            note: "Penggantian komponen catu daya dan kalibrasi alat ukur praktikum yang rusak saat pemakaian intensif.",
          },
          {
            id: "lab-software",
            name: "Lisensi Software & Cloud",
            plannedShareOfCategory: 0.35,
            actualShareOfCategory: 0.32,
            note: "Penambahan kuota komputasi cloud untuk mata kuliah pemrograman dan pemodelan data.",
          },
          {
            id: "lab-wifi",
            name: "Bandwidth & Infrastruktur Wi-Fi",
            plannedShareOfCategory: 0.3,
            actualShareOfCategory: 0.3,
            note: "Peningkatan kapasitas bandwidth jam sibuk untuk mendukung akses LMS dan praktikum daring.",
          },
        ],
      },
      {
        id: "beasiswa-keadilan",
        name: "Beasiswa & Keadilan",
        description:
          "Pemenuhan hak mahasiswa kurang mampu secara ekonomi melalui subsidi silang UKT, dana darurat, dan fasilitas inklusif.",
        color: "#059669",
        isStudentDirectRight: true,
        plannedPct: 22,
        actualPct: 21,
        status: "Terverifikasi",
        impactText:
          "Pencairan bantuan biaya hidup bulanan dan subsidi UKT lanjutan berjalan, meski 1% anggaran masih mengendap menunggu verifikasi berkas susulan.",
        subItems: [
          {
            id: "bea-ukt",
            name: "Subsidi Silang / Keringanan UKT",
            plannedShareOfCategory: 0.65,
            actualShareOfCategory: 0.66,
            note: "Realisasi banding UKT gelombang kedua bagi mahasiswa dengan perubahan kondisi ekonomi keluarga.",
          },
          {
            id: "bea-darurat",
            name: "Dana Darurat Mahasiswa",
            plannedShareOfCategory: 0.2,
            actualShareOfCategory: 0.19,
            note: "Penyaluran bantuan darurat kesehatan dan biaya hidup mendesak.",
          },
          {
            id: "bea-disabilitas",
            name: "Aksesibilitas & Dukungan Disabilitas",
            plannedShareOfCategory: 0.15,
            actualShareOfCategory: 0.15,
            note: "Pemeliharaan jalur ramah kursi roda dan materi ajar format aksesibel.",
          },
        ],
      },
      {
        id: "kesejahteraan-ukm",
        name: "Kesejahteraan & UKM",
        description:
          "Layanan klinik & konseling psikologis mahasiswa serta dukungan dana pembinaan UKM dan organisasi kemahasiswaan.",
        color: "#0D9488",
        isStudentDirectRight: true,
        plannedPct: 16,
        actualPct: 13,
        status: "Menunggu Laporan",
        impactText:
          "Dana kegiatan UKM tertahan 3% karena proses pencairan dan pelaporan SPJ kegiatan belum dipublikasikan secara berkala.",
        subItems: [
          {
            id: "kes-klinik",
            name: "Layanan Kesehatan & Konseling",
            plannedShareOfCategory: 0.4,
            actualShareOfCategory: 0.46,
            note: "Operasional klinik kampus dan konseling sebaya berjalan sesuai jadwal.",
          },
          {
            id: "kes-ukm",
            name: "Dana Kegiatan UKM & Ormawa",
            plannedShareOfCategory: 0.6,
            actualShareOfCategory: 0.54,
            note: "Serapan tertahan; 6 UKM belum menerima pencairan tahap 1 akibat verifikasi berjenjang.",
          },
        ],
      },
      {
        id: "operasional-gedung",
        name: "Operasional & Gedung",
        description:
          "Utilitas dasar ruang kuliah dan area kampus: listrik, air bersih, pendingin ruangan, kebersihan, dan keamanan.",
        color: "#64748B",
        isStudentDirectRight: false,
        plannedPct: 20,
        actualPct: 21,
        status: "Terverifikasi",
        impactText:
          "Penggunaan ruang belajar bersama hingga sore hari menaikkan beban listrik ruang kelas dan pendingin udara.",
        subItems: [
          {
            id: "ops-utilitas",
            name: "Listrik, Air, & AC",
            plannedShareOfCategory: 0.62,
            actualShareOfCategory: 0.64,
            note: "Jam operasional ruang diskusi dan laboratorium yang panjang menaikkan beban listrik.",
          },
          {
            id: "ops-kebersihan",
            name: "Kebersihan & Keamanan",
            plannedShareOfCategory: 0.38,
            actualShareOfCategory: 0.36,
            note: "Pengelolaan kebersihan rutin gedung perkuliahan dan fasilitas umum.",
          },
        ],
      },
      {
        id: "administrasi-nonakademik",
        name: "Administrasi & Non-Akademik",
        description:
          "Biaya tata kelola birokrasi, sistem administrasi umum, dokumentasi, dan kegiatan seremonial/kehumasan kampus.",
        color: "#D97706",
        isStudentDirectRight: false,
        plannedPct: 12,
        actualPct: 12,
        status: "Terverifikasi",
        impactText:
          "Pengeluaran tata kelola stabil sesuai rencana bulanan tanpa lonjakan kegiatan seremonial.",
        subItems: [
          {
            id: "adm-tatakelola",
            name: "Manajemen & Tata Kelola",
            plannedShareOfCategory: 0.7,
            actualShareOfCategory: 0.68,
            note: "Layanan surat keterangan aktif kuliah, transkrip, dan administrasi akademik.",
          },
          {
            id: "adm-seremonial",
            name: "Acara Seremonial & Humas",
            plannedShareOfCategory: 0.3,
            actualShareOfCategory: 0.32,
            note: "Publikasi kegiatan akademik dan kunjungan tamu institusi.",
          },
        ],
      },
    ],
  },
  {
    month: 3,
    label: "Bulan 3",
    phaseLabel: "Masa UTS",
    headlineEvent: "Layanan konseling & ruang belajar bertambah saat pekan UTS.",
    summaryNote:
      "Biaya acara ditunda sehingga porsi hak mahasiswa terjaga di angka 67%.",
    categories: [
      {
        id: "akademik-lab",
        name: "Hak Akademik & Lab",
        description:
          "Dukungan sarana belajar langsung: perangkat keras laboratorium, lisensi aplikasi akademik, dan jaringan internet kampus.",
        color: "#1D4ED8",
        isStudentDirectRight: true,
        plannedPct: 27,
        actualPct: 27,
        status: "Terverifikasi",
        impactText:
          "Menjaga server ujian daring/LMS tidak down saat UTS dan memastikan komputer lab siap untuk ujian praktik.",
        subItems: [
          {
            id: "lab-pc",
            name: "Perawatan PC & Perangkat Lab",
            plannedShareOfCategory: 0.36,
            actualShareOfCategory: 0.35,
            note: "Pemeriksaan perangkat ujian berbasis komputer sebelum pekan UTS.",
          },
          {
            id: "lab-software",
            name: "Lisensi Software & Cloud",
            plannedShareOfCategory: 0.34,
            actualShareOfCategory: 0.33,
            note: "Pemanfaatan platform evaluasi tugas dan sistem anti-plagiarisme.",
          },
          {
            id: "lab-wifi",
            name: "Bandwidth & Infrastruktur Wi-Fi",
            plannedShareOfCategory: 0.3,
            actualShareOfCategory: 0.32,
            note: "Penambahan cadangan bandwidth selama pelaksanaan UTS serentak.",
          },
        ],
      },
      {
        id: "beasiswa-keadilan",
        name: "Beasiswa & Keadilan",
        description:
          "Pemenuhan hak mahasiswa kurang mampu secara ekonomi melalui subsidi silang UKT, dana darurat, dan fasilitas inklusif.",
        color: "#059669",
        isStudentDirectRight: true,
        plannedPct: 23,
        actualPct: 22,
        status: "Menunggu Laporan",
        impactText:
          "Penyaluran dana darurat membantu mahasiswa terdampak kondisi ekonomi mendadak menjelang ujian, namun laporan rekap penerima belum diperbarui.",
        subItems: [
          {
            id: "bea-ukt",
            name: "Subsidi Silang / Keringanan UKT",
            plannedShareOfCategory: 0.62,
            actualShareOfCategory: 0.6,
            note: "Verifikasi pembayaran cicilan/keringanan UKT tahap tengah semester.",
          },
          {
            id: "bea-darurat",
            name: "Dana Darurat Mahasiswa",
            plannedShareOfCategory: 0.23,
            actualShareOfCategory: 0.25,
            note: "Kenaikan permohonan bantuan darurat kesehatan dan biaya hidup menjelang UTS.",
          },
          {
            id: "bea-disabilitas",
            name: "Aksesibilitas & Dukungan Disabilitas",
            plannedShareOfCategory: 0.15,
            actualShareOfCategory: 0.15,
            note: "Fasilitasi pendampingan ujian dan perpanjangan waktu aksesibel.",
          },
        ],
      },
      {
        id: "kesejahteraan-ukm",
        name: "Kesejahteraan & UKM",
        description:
          "Layanan klinik & konseling psikologis mahasiswa serta dukungan dana pembinaan UKM dan organisasi kemahasiswaan.",
        color: "#0D9488",
        isStudentDirectRight: true,
        plannedPct: 16,
        actualPct: 18,
        status: "Terverifikasi",
        impactText:
          "Menambah kuota layanan konseling psikologis dan kesehatan fisik agar mahasiswa tetap terjaga kesejahteraannya selama pekan ujian.",
        subItems: [
          {
            id: "kes-klinik",
            name: "Layanan Kesehatan & Konseling",
            plannedShareOfCategory: 0.45,
            actualShareOfCategory: 0.55,
            note: "Lonjakan sesi konseling stres akademik dan layanan klinik selama UTS (+10 pp porsi sub-pos).",
          },
          {
            id: "kes-ukm",
            name: "Dana Kegiatan UKM & Ormawa",
            plannedShareOfCategory: 0.55,
            actualShareOfCategory: 0.45,
            note: "Aktivitas rutin UKM melambat sementara selama pekan evaluasi ujian.",
          },
        ],
      },
      {
        id: "operasional-gedung",
        name: "Operasional & Gedung",
        description:
          "Utilitas dasar ruang kuliah dan area kampus: listrik, air bersih, pendingin ruangan, kebersihan, dan keamanan.",
        color: "#64748B",
        isStudentDirectRight: false,
        plannedPct: 22,
        actualPct: 23,
        status: "Terverifikasi",
        impactText:
          "Ruang baca dan aula belajar dibuka hingga malam hari sehingga pemakaian listrik dan pendingin sedikit melebihi rencana.",
        subItems: [
          {
            id: "ops-utilitas",
            name: "Listrik, Air, & AC",
            plannedShareOfCategory: 0.64,
            actualShareOfCategory: 0.66,
            note: "Perpanjangan jam buka perpustakaan dan ruang belajar mahasiswa hingga pukul 21.00.",
          },
          {
            id: "ops-kebersihan",
            name: "Kebersihan & Keamanan",
            plannedShareOfCategory: 0.36,
            actualShareOfCategory: 0.34,
            note: "Penambahan jadwal piket keamanan sore-malam di area belajar bersama.",
          },
        ],
      },
      {
        id: "administrasi-nonakademik",
        name: "Administrasi & Non-Akademik",
        description:
          "Biaya tata kelola birokrasi, sistem administrasi umum, dokumentasi, dan kegiatan seremonial/kehumasan kampus.",
        color: "#D97706",
        isStudentDirectRight: false,
        plannedPct: 12,
        actualPct: 10,
        status: "Terverifikasi",
        impactText:
          "Pengurangan acara seremonial selama UTS berhasil menekan belanja non-akademik dan memberi ruang bagi layanan mahasiswa.",
        subItems: [
          {
            id: "adm-tatakelola",
            name: "Manajemen & Tata Kelola",
            plannedShareOfCategory: 0.7,
            actualShareOfCategory: 0.74,
            note: "Pengelolaan logistik administrasi ujian dan rekap kehadiran.",
          },
          {
            id: "adm-seremonial",
            name: "Acara Seremonial & Humas",
            plannedShareOfCategory: 0.3,
            actualShareOfCategory: 0.26,
            note: "Penundaan agenda seremonial non-prioritas selama masa UTS.",
          },
        ],
      },
    ],
  },
  {
    month: 4,
    label: "Bulan 4",
    phaseLabel: "Tengah Sem.",
    headlineEvent:
      "Temuan Utama: Biaya Acara & Gedung membengkak, hak mahasiswa turun ke 61%.",
    summaryNote:
      "Lonjakan listrik gedung dan acara seremonial memangkas porsi langsung untuk mahasiswa sebesar 7%.",
    categories: [
      {
        id: "akademik-lab",
        name: "Hak Akademik & Lab",
        description:
          "Dukungan sarana belajar langsung: perangkat keras laboratorium, lisensi aplikasi akademik, dan jaringan internet kampus.",
        color: "#1D4ED8",
        isStudentDirectRight: true,
        plannedPct: 28,
        actualPct: 26,
        status: "Terverifikasi",
        impactText:
          "Penundaan peremajaan PC laboratorium (-2%) menyebabkan mahasiswa masih memakai unit lama pada beberapa ruang praktikum.",
        subItems: [
          {
            id: "lab-pc",
            name: "Perawatan PC & Perangkat Lab",
            plannedShareOfCategory: 0.38,
            actualShareOfCategory: 0.34,
            note: "Pengadaan suku cadang unit lab ditunda ke bulan berikutnya.",
          },
          {
            id: "lab-software",
            name: "Lisensi Software & Cloud",
            plannedShareOfCategory: 0.32,
            actualShareOfCategory: 0.36,
            note: "Pembayaran tambahan lisensi modul simulasi proyek pertengahan semester.",
          },
          {
            id: "lab-wifi",
            name: "Bandwidth & Infrastruktur Wi-Fi",
            plannedShareOfCategory: 0.3,
            actualShareOfCategory: 0.3,
            note: "Pemeliharaan rutin jaringan nirkabel tanpa penambahan kapasitas baru.",
          },
        ],
      },
      {
        id: "beasiswa-keadilan",
        name: "Beasiswa & Keadilan",
        description:
          "Pemenuhan hak mahasiswa kurang mampu secara ekonomi melalui subsidi silang UKT, dana darurat, dan fasilitas inklusif.",
        color: "#059669",
        isStudentDirectRight: true,
        plannedPct: 24,
        actualPct: 20,
        status: "Menunggu Laporan",
        impactText:
          "Penurunan realisasi -4% berdampak pada melambatnya penyaluran kuota tambahan keringanan UKT di tengah semester.",
        subItems: [
          {
            id: "bea-ukt",
            name: "Subsidi Silang / Keringanan UKT",
            plannedShareOfCategory: 0.64,
            actualShareOfCategory: 0.62,
            note: "Kuota subsidi silang tambahan belum tersalur penuh; daftar penerima susulan belum dipublikasikan.",
          },
          {
            id: "bea-darurat",
            name: "Dana Darurat Mahasiswa",
            plannedShareOfCategory: 0.21,
            actualShareOfCategory: 0.23,
            note: "Penyaluran dana darurat tetap berjalan bagi kasus mendesak.",
          },
          {
            id: "bea-disabilitas",
            name: "Aksesibilitas & Dukungan Disabilitas",
            plannedShareOfCategory: 0.15,
            actualShareOfCategory: 0.15,
            note: "Dukungan pendampingan akademik inklusif berlanjut sesuai jadwal.",
          },
        ],
      },
      {
        id: "kesejahteraan-ukm",
        name: "Kesejahteraan & UKM",
        description:
          "Layanan klinik & konseling psikologis mahasiswa serta dukungan dana pembinaan UKM dan organisasi kemahasiswaan.",
        color: "#0D9488",
        isStudentDirectRight: true,
        plannedPct: 16,
        actualPct: 15,
        status: "Terverifikasi",
        impactText:
          "Program pembinaan UKM berjalan moderat, namun pengajuan tambahan hibah lomba sempat tertahan penyesuaian kas.",
        subItems: [
          {
            id: "kes-klinik",
            name: "Layanan Kesehatan & Konseling",
            plannedShareOfCategory: 0.42,
            actualShareOfCategory: 0.44,
            note: "Layanan rutin pemeriksaan medis dasar dan konseling mahasiswa.",
          },
          {
            id: "kes-ukm",
            name: "Dana Kegiatan UKM & Ormawa",
            plannedShareOfCategory: 0.58,
            actualShareOfCategory: 0.56,
            note: "Dukungan kegiatan rutin UKM dan persiapan forum mahasiswa.",
          },
        ],
      },
      {
        id: "operasional-gedung",
        name: "Operasional & Gedung",
        description:
          "Utilitas dasar ruang kuliah dan area kampus: listrik, air bersih, pendingin ruangan, kebersihan, dan keamanan.",
        color: "#64748B",
        isStudentDirectRight: false,
        plannedPct: 20,
        actualPct: 23,
        status: "Perlu Klarifikasi",
        impactText:
          "Pembengkakan utilitas gedung (+3%) memerlukan audit penggunaan AC/listrik di luar jam kuliah agar tidak membebani UKT mahasiswa.",
        subItems: [
          {
            id: "ops-utilitas",
            name: "Listrik, Air, & AC",
            plannedShareOfCategory: 0.6,
            actualShareOfCategory: 0.68,
            note: "Kenaikan tagihan listrik gedung administrasi & aula yang tidak disertai rincian jam pemakaian.",
          },
          {
            id: "ops-kebersihan",
            name: "Kebersihan & Keamanan",
            plannedShareOfCategory: 0.4,
            actualShareOfCategory: 0.32,
            note: "Realokasi internal untuk menutup pembengkakan tagihan utilitas listrik.",
          },
        ],
      },
      {
        id: "administrasi-nonakademik",
        name: "Administrasi & Non-Akademik",
        description:
          "Biaya tata kelola birokrasi, sistem administrasi umum, dokumentasi, dan kegiatan seremonial/kehumasan kampus.",
        color: "#D97706",
        isStudentDirectRight: false,
        plannedPct: 12,
        actualPct: 16,
        status: "Perlu Klarifikasi",
        impactText:
          "Lonjakan belanja seremonial & humas (+4% dari rencana total) adalah indikator klasik pos yang perlu diawasi mahasiswa karena tidak berdampak langsung pada mutu belajar.",
        subItems: [
          {
            id: "adm-tatakelola",
            name: "Manajemen & Tata Kelola",
            plannedShareOfCategory: 0.68,
            actualShareOfCategory: 0.5,
            note: "Belanja tata kelola rutin tetap stabil, namun porsinya tergeser di dalam kategori ini.",
          },
          {
            id: "adm-seremonial",
            name: "Acara Seremonial & Humas",
            plannedShareOfCategory: 0.32,
            actualShareOfCategory: 0.5,
            note: "Pembengkakan biaya acara seremonial, jamuan, dan suvenir kegiatan kehumasan tanpa rincian output ke mahasiswa.",
          },
        ],
      },
    ],
  },
  {
    month: 5,
    label: "Bulan 5",
    phaseLabel: "Tugas Akhir",
    headlineEvent:
      "Anggaran diperbaiki: penghematan acara dialihkan ke lab dan UKM.",
    summaryNote:
      "Efisiensi gedung & seremonial memulihkan porsi langsung untuk mahasiswa menjadi 72%.",
    categories: [
      {
        id: "akademik-lab",
        name: "Hak Akademik & Lab",
        description:
          "Dukungan sarana belajar langsung: perangkat keras laboratorium, lisensi aplikasi akademik, dan jaringan internet kampus.",
        color: "#1D4ED8",
        isStudentDirectRight: true,
        plannedPct: 29,
        actualPct: 30,
        status: "Terverifikasi",
        impactText:
          "Memfasilitasi pengerjaan tugas besar, praktikum lanjutan, dan akses laboratorium di luar jam kuliah reguler.",
        subItems: [
          {
            id: "lab-pc",
            name: "Perawatan PC & Perangkat Lab",
            plannedShareOfCategory: 0.36,
            actualShareOfCategory: 0.38,
            note: "Realisasi pengadaan komponen lab yang sempat tertunda pada Bulan 4.",
          },
          {
            id: "lab-software",
            name: "Lisensi Software & Cloud",
            plannedShareOfCategory: 0.34,
            actualShareOfCategory: 0.32,
            note: "Dukungan lingkungan komputasi proyek akhir mahasiswa.",
          },
          {
            id: "lab-wifi",
            name: "Bandwidth & Infrastruktur Wi-Fi",
            plannedShareOfCategory: 0.3,
            actualShareOfCategory: 0.3,
            note: "Kestabilan jaringan untuk kolaborasi proyek dan pengumpulan tugas daring.",
          },
        ],
      },
      {
        id: "beasiswa-keadilan",
        name: "Beasiswa & Keadilan",
        description:
          "Pemenuhan hak mahasiswa kurang mampu secara ekonomi melalui subsidi silang UKT, dana darurat, dan fasilitas inklusif.",
        color: "#059669",
        isStudentDirectRight: true,
        plannedPct: 23,
        actualPct: 23,
        status: "Terverifikasi",
        impactText:
          "Menutup kekurangan penyaluran subsidi silang bulan sebelumnya sehingga seluruh penerima tervalidasi memperoleh haknya.",
        subItems: [
          {
            id: "bea-ukt",
            name: "Subsidi Silang / Keringanan UKT",
            plannedShareOfCategory: 0.63,
            actualShareOfCategory: 0.65,
            note: "Pencairan penuh sisa kuota keringanan UKT setelah verifikasi terbuka.",
          },
          {
            id: "bea-darurat",
            name: "Dana Darurat Mahasiswa",
            plannedShareOfCategory: 0.22,
            actualShareOfCategory: 0.2,
            note: "Penyaluran bantuan darurat untuk kebutuhan riset tugas akhir dan krisis mendesak.",
          },
          {
            id: "bea-disabilitas",
            name: "Aksesibilitas & Dukungan Disabilitas",
            plannedShareOfCategory: 0.15,
            actualShareOfCategory: 0.15,
            note: "Dukungan alat bantu belajar dan aksesibilitas ruang seminar mahasiswa.",
          },
        ],
      },
      {
        id: "kesejahteraan-ukm",
        name: "Kesejahteraan & UKM",
        description:
          "Layanan klinik & konseling psikologis mahasiswa serta dukungan dana pembinaan UKM dan organisasi kemahasiswaan.",
        color: "#0D9488",
        isStudentDirectRight: true,
        plannedPct: 18,
        actualPct: 19,
        status: "Terverifikasi",
        impactText:
          "Mendukung delegasi lomba mahasiswa, kegiatan pengabdian lapangan, dan pengembangan minat bakat UKM.",
        subItems: [
          {
            id: "kes-klinik",
            name: "Layanan Kesehatan & Konseling",
            plannedShareOfCategory: 0.4,
            actualShareOfCategory: 0.36,
            note: "Pelayanan kesehatan preventif dan surat keterangan sehat kegiatan lapangan.",
          },
          {
            id: "kes-ukm",
            name: "Dana Kegiatan UKM & Ormawa",
            plannedShareOfCategory: 0.6,
            actualShareOfCategory: 0.64,
            note: "Penambahan dukungan pengiriman delegasi kompetisi nasional dan proyek sosial Ormawa.",
          },
        ],
      },
      {
        id: "operasional-gedung",
        name: "Operasional & Gedung",
        description:
          "Utilitas dasar ruang kuliah dan area kampus: listrik, air bersih, pendingin ruangan, kebersihan, dan keamanan.",
        color: "#64748B",
        isStudentDirectRight: false,
        plannedPct: 19,
        actualPct: 18,
        status: "Terverifikasi",
        impactText:
          "Penjadwalan ulang pendingin gedung di luar jam kuliah menghemat 1% anggaran tanpa mengurangi kenyamanan ruang kelas.",
        subItems: [
          {
            id: "ops-utilitas",
            name: "Listrik, Air, & AC",
            plannedShareOfCategory: 0.62,
            actualShareOfCategory: 0.6,
            note: "Efisiensi pemadaman otomatis AC/lampu ruang kosong menurunkan tagihan bulanan.",
          },
          {
            id: "ops-kebersihan",
            name: "Kebersihan & Keamanan",
            plannedShareOfCategory: 0.38,
            actualShareOfCategory: 0.4,
            note: "Standar kebersihan dan pengamanan area laboratorium tetap terjaga.",
          },
        ],
      },
      {
        id: "administrasi-nonakademik",
        name: "Administrasi & Non-Akademik",
        description:
          "Biaya tata kelola birokrasi, sistem administrasi umum, dokumentasi, dan kegiatan seremonial/kehumasan kampus.",
        color: "#D97706",
        isStudentDirectRight: false,
        plannedPct: 11,
        actualPct: 10,
        status: "Menunggu Laporan",
        impactText:
          "Pembatasan pos seremonial berhasil menurunkan beban biaya non-akademik menjadi 10%, menunggu dokumen final rekap kas.",
        subItems: [
          {
            id: "adm-tatakelola",
            name: "Manajemen & Tata Kelola",
            plannedShareOfCategory: 0.72,
            actualShareOfCategory: 0.75,
            note: "Digitalisasi proses persetujuan kegiatan mahasiswa menekan biaya kertas dan rapat.",
          },
          {
            id: "adm-seremonial",
            name: "Acara Seremonial & Humas",
            plannedShareOfCategory: 0.28,
            actualShareOfCategory: 0.25,
            note: "Pembatasan anggaran jamuan seremonial; bukti pertanggungjawaban akhir dalam proses unggah.",
          },
        ],
      },
    ],
  },
  {
    month: 6,
    label: "Bulan 6",
    phaseLabel: "Masa UAS",
    headlineEvent:
      "Semua pos terverifikasi dan laporan semester dipublikasikan ke mahasiswa.",
    summaryNote:
      "Fokus akhir semester pada kelancaran UAS, subsidi UKT, dan keterbukaan laporan.",
    categories: [
      {
        id: "akademik-lab",
        name: "Hak Akademik & Lab",
        description:
          "Dukungan sarana belajar langsung: perangkat keras laboratorium, lisensi aplikasi akademik, dan jaringan internet kampus.",
        color: "#1D4ED8",
        isStudentDirectRight: true,
        plannedPct: 28,
        actualPct: 28,
        status: "Terverifikasi",
        impactText:
          "Menjamin kelancaran UAS, presentasi proyek akhir, dan akses perpustakaan/Wi-Fi selama masa penilaian akhir.",
        subItems: [
          {
            id: "lab-pc",
            name: "Perawatan PC & Perangkat Lab",
            plannedShareOfCategory: 0.35,
            actualShareOfCategory: 0.35,
            note: "Kesiapan perangkat evaluasi akhir dan audit inventaris alat laboratorium.",
          },
          {
            id: "lab-software",
            name: "Lisensi Software & Cloud",
            plannedShareOfCategory: 0.35,
            actualShareOfCategory: 0.34,
            note: "Pengolahan nilai akhir, repositori tugas akhir, dan arsip LMS.",
          },
          {
            id: "lab-wifi",
            name: "Bandwidth & Infrastruktur Wi-Fi",
            plannedShareOfCategory: 0.3,
            actualShareOfCategory: 0.31,
            note: "Dukungan akses jaringan stabil pada pekan pengumpulan proyek akhir dan UAS.",
          },
        ],
      },
      {
        id: "beasiswa-keadilan",
        name: "Beasiswa & Keadilan",
        description:
          "Pemenuhan hak mahasiswa kurang mampu secara ekonomi melalui subsidi silang UKT, dana darurat, dan fasilitas inklusif.",
        color: "#059669",
        isStudentDirectRight: true,
        plannedPct: 25,
        actualPct: 26,
        status: "Terverifikasi",
        impactText:
          "Tambahan realisasi +1% menutup pengajuan keringanan UKT persiapan semester baru dan memastikan tidak ada mahasiswa putus kuliah karena biaya.",
        subItems: [
          {
            id: "bea-ukt",
            name: "Subsidi Silang / Keringanan UKT",
            plannedShareOfCategory: 0.64,
            actualShareOfCategory: 0.65,
            note: "Realisasi penuh bantuan keringanan UKT dan persiapan skema pembebasan bagi mahasiswa tidak mampu.",
          },
          {
            id: "bea-darurat",
            name: "Dana Darurat Mahasiswa",
            plannedShareOfCategory: 0.21,
            actualShareOfCategory: 0.2,
            note: "Penutupan kasus bantuan darurat akhir semester dengan laporan terverifikasi.",
          },
          {
            id: "bea-disabilitas",
            name: "Aksesibilitas & Dukungan Disabilitas",
            plannedShareOfCategory: 0.15,
            actualShareOfCategory: 0.15,
            note: "Pendampingan UAS aksesibel dan evaluasi layanan inklusif semester berjalan.",
          },
        ],
      },
      {
        id: "kesejahteraan-ukm",
        name: "Kesejahteraan & UKM",
        description:
          "Layanan klinik & konseling psikologis mahasiswa serta dukungan dana pembinaan UKM dan organisasi kemahasiswaan.",
        color: "#0D9488",
        isStudentDirectRight: true,
        plannedPct: 16,
        actualPct: 16,
        status: "Terverifikasi",
        impactText:
          "Menutup seluruh laporan kegiatan Ormawa/UKM semester berjalan dan menjaga layanan konseling akhir semester.",
        subItems: [
          {
            id: "kes-klinik",
            name: "Layanan Kesehatan & Konseling",
            plannedShareOfCategory: 0.45,
            actualShareOfCategory: 0.47,
            note: "Pendampingan kesehatan mental mahasiswa selama masa UAS dan evaluasi akhir.",
          },
          {
            id: "kes-ukm",
            name: "Dana Kegiatan UKM & Ormawa",
            plannedShareOfCategory: 0.55,
            actualShareOfCategory: 0.53,
            note: "Penyelesaian laporan pertanggungjawaban akhir semester seluruh UKM.",
          },
        ],
      },
      {
        id: "operasional-gedung",
        name: "Operasional & Gedung",
        description:
          "Utilitas dasar ruang kuliah dan area kampus: listrik, air bersih, pendingin ruangan, kebersihan, dan keamanan.",
        color: "#64748B",
        isStudentDirectRight: false,
        plannedPct: 20,
        actualPct: 20,
        status: "Terverifikasi",
        impactText:
          "Operasional gedung berjalan efisien sesuai rencana tanpa pemborosan utilitas di akhir semester.",
        subItems: [
          {
            id: "ops-utilitas",
            name: "Listrik, Air, & AC",
            plannedShareOfCategory: 0.62,
            actualShareOfCategory: 0.61,
            note: "Pengendalian beban utilitas gedung sesuai jadwal ujian akhir.",
          },
          {
            id: "ops-kebersihan",
            name: "Kebersihan & Keamanan",
            plannedShareOfCategory: 0.38,
            actualShareOfCategory: 0.39,
            note: "Kebersihan ruang ujian dan pengamanan area kampus akhir semester.",
          },
        ],
      },
      {
        id: "administrasi-nonakademik",
        name: "Administrasi & Non-Akademik",
        description:
          "Biaya tata kelola birokrasi, sistem administrasi umum, dokumentasi, dan kegiatan seremonial/kehumasan kampus.",
        color: "#D97706",
        isStudentDirectRight: false,
        plannedPct: 11,
        actualPct: 10,
        status: "Terverifikasi",
        impactText:
          "Efisiensi biaya seremonial (-1%) dialihkan untuk memperkuat transparansi publikasi laporan tahunan/semester kampus.",
        subItems: [
          {
            id: "adm-tatakelola",
            name: "Manajemen & Tata Kelola",
            plannedShareOfCategory: 0.75,
            actualShareOfCategory: 0.78,
            note: "Penyusunan laporan akuntabilitas publik dan audit internal semester sesuai Pasal 78 UU 12/2012.",
          },
          {
            id: "adm-seremonial",
            name: "Acara Seremonial & Humas",
            plannedShareOfCategory: 0.25,
            actualShareOfCategory: 0.22,
            note: "Publikasi ringkasan kinerja semester dan sosialisasi kebijakan UKT semester depan.",
          },
        ],
      },
    ],
  },
];

export const INITIAL_DEMO_NOTES: AccountabilityNote[] = [
  {
    id: "demo-note-1",
    month: 4,
    categoryId: "administrasi-nonakademik",
    categoryName: "Administrasi & Non-Akademik",
    authorAlias: "Perwakilan Mahasiswa KK-01",
    questionOrNote:
      "Pada Bulan 4, pos Acara Seremonial & Humas melonjak hingga 50% dari sub-pos Administrasi. Mohon rincian kegiatan dan alasan pengalihan prioritas dibanding Beasiswa & Keadilan.",
    createdAt: "2026-04-20T09:30:00.000Z",
  },
  {
    id: "demo-note-2",
    month: 2,
    categoryId: "kesejahteraan-ukm",
    categoryName: "Kesejahteraan & UKM",
    authorAlias: "Forum UKM Kampus",
    questionOrNote:
      "Dana kegiatan UKM pada Bulan 2 baru terserap di bawah rencana dan berstatus Menunggu Laporan. Perlu portal timeline pencairan agar prosesnya akuntabel dan dapat dipantau mahasiswa.",
    createdAt: "2026-02-18T14:15:00.000Z",
  },
  {
    id: "demo-note-3",
    month: 4,
    categoryId: "operasional-gedung",
    categoryName: "Operasional & Gedung",
    authorAlias: "Mahasiswa Simulasi",
    questionOrNote:
      "Usul pemasangan sensor/jadwal otomatis AC dan pencahayaan di gedung kuliah agar penghematan utilitas bisa dialihkan langsung ke subsidi silang UKT (Pasal 76 UU No. 12/2012).",
    createdAt: "2026-04-24T11:00:00.000Z",
  },
];
