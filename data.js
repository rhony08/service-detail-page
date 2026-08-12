const SERVICES = [
  {
    id: "jasa-desain-interior-minimalis",
    title: "Jasa Desain Interior Minimalis",
    category: "Desain & Kreatif",
    price: 5000000,
    oldPrice: 6500000,
    rating: 4.8,
    reviewCount: 86,
    orders: 120,
    duration: "7–14 hari",
    provider: "Rumah Design Studio",
    location: "Jakarta, Indonesia",
    memberSince: 2021,
    avatarText: "RD",
    imgText: "Interior+Minimalis",
    short: "Desain interior minimalis 2D & 3D siap eksekusi dengan revisi hingga 2 kali.",
    included: [
      "Konsultasi awal dan analisis kebutuhan ruang (gratis)",
      "2 alternatif konsep desain interior",
      "Gambar kerja 2D dan render 3D fotorealistik",
      "Daftar material & estimasi budget per item",
      "Revisi hingga 2 kali"
    ],
    terms: [
      "Harga disesuaikan luas ruangan dan tingkat kesulitan",
      "Pengerjaan 7–14 hari kerja setelah DP 50%",
      "File desain menjadi hak klien setelah pelunasan"
    ],
    portfolio: ["Ruang Keluarga", "Kamar Tidur", "Dapur Minimalis", "Ruang Kerja"],
    reviews: [
      { name: "Andini Putri", initials: "AN", date: "12 Juli 2026", stars: 5, comment: "Hasilnya sangat memuaskan! Desain ruang keluarga kami jadi terasa lebih luas dan estetik. Prosesnya cepat dan komunikatif." },
      { name: "Bima Ramadhan", initials: "BR", date: "28 Juni 2026", stars: 5, comment: "Render 3D-nya sangat detail dan sesuai konsep yang saya inginkan. Timnya sabar menjawab pertanyaan sampai pelunasan." },
      { name: "Sari Nurhaliza", initials: "SN", date: "15 Juni 2026", stars: 4, comment: "Desainnya bagus dan harga sesuai budget. Revisi tambahan tetap diakomodasi dengan baik." }
    ]
  },
  {
    id: "jasa-renovasi-rumah",
    title: "Jasa Renovasi Rumah Borongan",
    category: "Konstruksi",
    price: 25000000,
    oldPrice: null,
    rating: 4.7,
    reviewCount: 64,
    orders: 84,
    duration: "30–60 hari",
    provider: "PT Bangun Karya",
    location: "Surabaya, Indonesia",
    memberSince: 2018,
    avatarText: "BK",
    imgText: "Renovasi+Rumah",
    short: "Renovasi rumah sistem borongan dengan material berkualitas dan garansi 1 tahun.",
    included: [
      "Survey lokasi dan estimasi biaya gratis",
      "Jasa pembongkaran & pembersihan area kerja",
      "Pengerjaan struktur, finishing, dan MEP",
      "Supervisi harian dengan laporan progres foto",
      "Garansi pengerjaan 1 tahun"
    ],
    terms: [
      "Harga per meter persegi sesuai spek material",
      "Pembayaran bertahap sesuai progres pengerjaan",
      "Biaya material dapat disesuaikan dengan budget klien"
    ],
    portfolio: ["Rumah Tipe 36", "Apartemen 2BR", "Kantor Kecil", "Renovasi Total"],
    reviews: [
      { name: "Hendra Wijaya", initials: "HW", date: "3 Juni 2026", stars: 5, comment: "Hasil renovasi rumah kami rapi dan tepat waktu. Laporan progres hariannya sangat membantu." },
      { name: "Laila Anjani", initials: "LA", date: "20 Mei 2026", stars: 4, comment: "Kualitas material sesuai perjanjian. Satu-dua detail perlu penyesuaian, tapi tim cepat merespons." },
      { name: "Rizky Pratama", initials: "RP", date: "2 Mei 2026", stars: 5, comment: "Profesional dari awal sampai serah terima. Rumah jadi terasa baru total." }
    ]
  },
  {
    id: "jasa-pembuatan-website-company-profile",
    title: "Jasa Pembuatan Website Company Profile",
    category: "Teknologi",
    price: 3500000,
    oldPrice: 4500000,
    rating: 4.9,
    reviewCount: 132,
    orders: 210,
    duration: "7–10 hari",
    provider: "Pixel Dev Studio",
    location: "Bandung, Indonesia",
    memberSince: 2020,
    avatarText: "PX",
    imgText: "Company+Profile",
    short: "Website company profile modern, responsif, SEO-friendly, dan mudah dikelola.",
    included: [
      "Desain UI/UX responsif untuk semua perangkat",
      "Hingga 6 halaman konten",
      "Optimasi kecepatan & SEO dasar",
      "Integrasi WhatsApp, Google Maps, dan form kontak",
      "Pelatihan penggunaan dan pendampingan 1 bulan"
    ],
    terms: [
      "Konten teks & foto disediakan klien",
      "Domain dan hosting ditanggung klien",
      "Revisi desain hingga 3 kali"
    ],
    portfolio: ["Desain Landing Page", "Web Korporasi", "Web UMKM", "Dashboard Sederhana"],
    reviews: [
      { name: "Dimas Aditya", initials: "DA", date: "18 Juni 2026", stars: 5, comment: "Website perusahaan kami tampil jauh lebih profesional. Proses cepat dan komunikasi lancar." },
      { name: "Rina Kusuma", initials: "RK", date: "9 Juni 2026", stars: 5, comment: "Hasilnya sangat rapi dan SEO-friendly. Bisnis kami mulai banyak mendapat leads dari website." },
      { name: "Yoga Saputra", initials: "YS", date: "25 Mei 2026", stars: 4, comment: "Designnya modern dan sesuai request. Sedikit lambat di beberapa revisi, tapi hasil akhir memuaskan." }
    ]
  },
  {
    id: "jasa-fotografi-produk",
    title: "Jasa Fotografi Produk",
    category: "Fotografi",
    price: 750000,
    oldPrice: 950000,
    rating: 4.8,
    reviewCount: 118,
    orders: 156,
    duration: "2–4 hari",
    provider: "Lensa Kreatif",
    location: "Jakarta, Indonesia",
    memberSince: 2019,
    avatarText: "LK",
    imgText: "Foto+Produk",
    short: "Foto produk studio berkualitas untuk katalog online, marketplace, dan iklan.",
    included: [
      "Sesi pemotretan di studio profesional",
      "Hingga 5 sudut pengambilan per produk",
      "Retouching dan koreksi warna",
      "Background putih atau sesuai kebutuhan",
      "File resolusi tinggi + versi web"
    ],
    terms: [
      "Minimal 5 produk per pemesanan",
      "Produk diserahkan H-1 sebelum sesi",
      "Harga belum termasuk biaya sewa properti tambahan"
    ],
    portfolio: ["Katalog Produk", "Cosmetics Shoot", "Makanan & Minuman", "Fashion Flatlay"],
    reviews: [
      { name: "Tasya Amelia", initials: "TA", date: "30 Juni 2026", stars: 5, comment: "Foto produknya tajam dan warnanya natural. Penjualan online saya naik setelah ganti foto." },
      { name: "Fajar Nugroho", initials: "FN", date: "11 Juni 2026", stars: 5, comment: "Hasil edit sangat detail. Timnya juga membantu arahan styling produk." },
      { name: "Nadia Putri", initials: "NP", date: "27 Mei 2026", stars: 4, comment: "Kualitas bagus, pengerjaan sesuai jadwal. Harga sedikit di atas pasar tapi sebanding." }
    ]
  },
  {
    id: "jasa-landscaping-taman",
    title: "Jasa Landscaping & Pembuatan Taman",
    category: "Desain & Kreatif",
    price: 4200000,
    oldPrice: null,
    rating: 4.6,
    reviewCount: 41,
    orders: 62,
    duration: "14–21 hari",
    provider: "GreenScape Indonesia",
    location: "Bogor, Indonesia",
    memberSince: 2022,
    avatarText: "GS",
    imgText: "Desain+Taman",
    short: "Desain dan pembuatan taman rumah, kantor, dan area komersial dengan tanaman pilihan.",
    included: [
      "Konsultasi desain taman sesuai lahan",
      "Pembuatan gambar desain 2D/3D",
      "Penanaman, pengerasan, dan instalasi lampu taman",
      "Pemilihan tanaman lokal yang mudah dirawat",
      "Garansi tanaman 1 bulan"
    ],
    terms: [
      "Harga tergantung luas lahan dan jenis tanaman",
      "Akses lokasi wajib disiapkan klien",
      "Perawatan lanjutan tersedia terpisah"
    ],
    portfolio: ["Taman Rumah Minimalis", "Taman Vertikal", "Halaman Kantor", "Taman Rooftop"],
    reviews: [
      { name: "Dewi Lestari", initials: "DL", date: "14 Juni 2026", stars: 5, comment: "Taman rumah kami sekarang jadi spot favorit keluarga. Desainnya segar dan natural." },
      { name: "Agus Salim", initials: "AS", date: "28 Mei 2026", stars: 4, comment: "Pengerjaan rapi dan timnya ramah. Beberapa tanaman perlu penyesuaian cuaca tapi diganti tanpa ribet." },
      { name: "Maya Sari", initials: "MS", date: "10 Mei 2026", stars: 5, comment: "Dari desain sampai eksekusi semua jelas. Harga sesuai hasil akhirnya." }
    ]
  },
  {
    id: "jasa-desain-logo-branding",
    title: "Jasa Desain Logo & Branding",
    category: "Desain & Kreatif",
    price: 1500000,
    oldPrice: 2000000,
    rating: 4.9,
    reviewCount: 210,
    orders: 340,
    duration: "3–5 hari",
    provider: "Karya Visual",
    location: "Yogyakarta, Indonesia",
    memberSince: 2017,
    avatarText: "KV",
    imgText: "Logo+Branding",
    short: "Desain logo profesional lengkap dengan brand guidelines dan file siap cetak.",
    included: [
      "3 konsep logo awal untuk dipilih",
      "Revisi hingga 4 kali",
      "Brand guidelines sederhana (warna & tipografi)",
      "File AI, PDF, PNG, dan SVG",
      "Variasi logo untuk media sosial"
    ],
    terms: [
      "Hak cipta logo dialihkan setelah pelunasan",
      "Proyek dipercepat tersedia (extra biaya)",
      "Konsultasi tambahan setelah serah terima dikenakan biaya"
    ],
    portfolio: ["Logo UMKM Kopi", "Brand Kuliner", "Identitas Perusahaan", "Logo Event"],
    reviews: [
      { name: "Bagas Firmansyah", initials: "BF", date: "22 Juni 2026", stars: 5, comment: "Logonya sangat sesuai dengan karakter brand kami. Proses revisinya cepat dan responsif." },
      { name: "Citra Ayu", initials: "CA", date: "5 Juni 2026", stars: 5, comment: "File yang diberikan lengkap dan rapi. Brand guidelines-nya sangat membantu tim internal." },
      { name: "Deni Kurniawan", initials: "DK", date: "19 Mei 2026", stars: 5, comment: "Harga bersahabat tapi kualitas kelas premium. Sudah 2 kali pakai jasa mereka." }
    ]
  },
  {
    id: "jasa-penerjemah-dokumen",
    title: "Jasa Penerjemah Dokumen (ID–EN)",
    category: "Layanan Lainnya",
    price: 100000,
    oldPrice: null,
    rating: 4.7,
    reviewCount: 305,
    orders: 520,
    duration: "1–3 hari",
    provider: "Bahasa Kita",
    location: "Tangerang, Indonesia",
    memberSince: 2019,
    avatarText: "BK",
    imgText: "Translasi+Dokumen",
    short: "Penerjemahan dokumen Indonesia–Inggris oleh penerjemah tersumpah dan berpengalaman.",
    included: [
      "Penerjemahan oleh translator native-level",
      "2x pengecekan kualitas (QA)",
      "Hasil dalam format yang sama dengan dokumen asli",
      "Penerjemahan tersumpah (jika diperlukan)",
      "Dokumen siap pakai untuk keperluan resmi"
    ],
    terms: [
      "Harga per halaman (minimal 2 halaman)",
      "Dokumen rahasia dijamin kerahasiaannya",
      "Pengerjaan express tersedia dengan biaya tambahan"
    ],
    portfolio: ["Dokumen Legal", "Laporan Bisnis", "Sertifikat Resmi", "Konten Web"],
    reviews: [
      { name: "Intan Rahma", initials: "IR", date: "17 Juni 2026", stars: 5, comment: "Terjemahannya akurat dan istilah teknisnya tepat. Sangat membantu untuk keperluan visa." },
      { name: "Andreas Setiawan", initials: "AS", date: "29 Mei 2026", stars: 5, comment: "Cepat, rapi, dan profesional. Sudah langganan untuk dokumen kantor." },
      { name: "Putri Maharani", initials: "PM", date: "12 Mei 2026", stars: 4, comment: "Hasil bagus, komunikasi jelas. Harga per halaman cukup kompetitif." }
    ]
  },
  {
    id: "jasa-pembersihan-rumah",
    title: "Jasa Pembersihan Rumah Profesional",
    category: "Layanan Rumah Tangga",
    price: 350000,
    oldPrice: 450000,
    rating: 4.5,
    reviewCount: 278,
    orders: 430,
    duration: "4–6 jam",
    provider: "CleanPro Indonesia",
    location: "Depok, Indonesia",
    memberSince: 2021,
    avatarText: "CP",
    imgText: "Housekeeping",
    short: "Layanan bersih-bersih rumah menyeluruh dengan petugas terlatih dan alat lengkap.",
    included: [
      "Petugas terlatih & terverifikasi",
      "Pembersihan seluruh ruangan",
      "Peralatan dan cairan pembersih disediakan",
      "Pembersihan interior & exterior kaca",
      "Laporan foto hasil kerja"
    ],
    terms: [
      "Minimum 4 jam pembersihan",
      "Gratis alat jika area < 100 m²",
      "Reschedule minimal H-1 dengan konfirmasi"
    ],
    portfolio: ["Rumah Keluarga", "Apartemen Studio", "Rumah Baru", "Kantor Bersih"],
    reviews: [
      { name: "Vina Anggraini", initials: "VA", date: "21 Juni 2026", stars: 5, comment: "Rumah bersih menyeluruh dan petugasnya sopan. Sangat membantu keluarga sibuk seperti saya." },
      { name: "Rudi Hartono", initials: "RH", date: "8 Juni 2026", stars: 4, comment: "Hasilnya bagus, laporan fotonya detail. Sedikit terlambat di penjemputan tapi masih wajar." },
      { name: "Sinta Dewi", initials: "SD", date: "24 Mei 2026", stars: 4, comment: "Harga terjangkau dan petugasnya ramah. Sudah repeat order beberapa kali." }
    ]
  }
];

function formatRupiah(amount) {
  return "Rp " + amount.toLocaleString("id-ID");
}

function getServiceById(id) {
  return SERVICES.find(s => s.id === id) || SERVICES[0];
}

function getServiceFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return getServiceById(params.get("id"));
}

function starIcons(stars) {
  let html = "";
  for (let i = 1; i <= 5; i++) {
    html += i <= stars
      ? '<i class="fa-solid fa-star"></i>'
      : '<i class="fa-regular fa-star"></i>';
  }
  return html;
}
