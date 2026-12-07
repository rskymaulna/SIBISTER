/**
 * DATA BERITA & INFO TERBARU — SIBISTER Satpol PP Kabupaten Fakfak
 * Cara menambah berita: tambahkan 1 objek baru di urutan paling atas array di bawah ini.
 * - tipe: 'berita' (muncul di grid Berita & Kegiatan) atau 'info' (muncul di sidebar Info Terbaru)
 * - gambar: path relatif dari root proyek (contoh: 'assets/images/berita/nama-foto.jpeg')
 */
window.SATPOL_BERITA = [
    {
        slug: 'penertiban-pkl-jl-dr-salasa',
        tipe: 'berita',
        kategori: 'Patroli & Penertiban',
        judul: 'Penertiban PKL di Jalan Dr. Salasa Berjalan Kondusif',
        tanggal: '24 Mei 2026',
        penulis: 'Admin Satpol PP',
        lokasi: 'Jalan Dr. Salasa, Fakfak',
        gambar: 'assets/images/berita/penertiban-lapak-pkl.jpeg',
        ringkasan: 'Satpol PP Kabupaten Fakfak melaksanakan operasi penertiban pedagang kaki lima di sepanjang Jalan Dr. Salasa secara humanis dan persuasif.',
        isi: [
            'Satuan Polisi Pamong Praja (Satpol PP) Kabupaten Fakfak melaksanakan kegiatan penertiban Pedagang Kaki Lima (PKL) yang berjualan di badan jalan dan trotoar sepanjang Jalan Dr. Salasa. Kegiatan ini merupakan tindak lanjut dari penegakan Peraturan Daerah tentang Ketertiban Umum dan Ketenteraman Masyarakat.',
            'Dalam pelaksanaannya, personel Satpol PP mengedepankan pendekatan persuasif dan humanis. Petugas memberikan edukasi secara langsung kepada para pedagang mengenai pentingnya menjaga fungsi fasilitas umum agar arus lalu lintas dan akses pejalan kaki tetap lancar serta aman.',
            'Sebagian besar pedagang menyambut baik arahan petugas dan secara sukarela memindahkan lapak ke area yang telah disediakan pemerintah daerah. Kegiatan berlangsung tertib, aman, dan kondusif tanpa adanya gesekan di lapangan.',
            'Ke depan, Satpol PP Kabupaten Fakfak akan terus melakukan patroli pemantauan secara berkala guna memastikan kawasan pusat kota tetap tertata rapi dan nyaman bagi seluruh masyarakat Fakfak.'
        ],
        tags: ['Penertiban PKL', 'Jalan Dr. Salasa', 'Perda Trantibum']
    },
    {
        slug: 'serah-terima-tugas-trantibum',
        tipe: 'berita',
        kategori: 'Kegiatan',
        judul: 'Penyerahan Sekaligus Serahterima Tugas Anggota Trantibum Satpol PP Kabupaten Fakfak',
        tanggal: '08 September 2026',
        penulis: 'Admin Satpol PP',
        lokasi: 'Kantor Satpol PP Kabupaten Fakfak',
        gambar: 'assets/images/berita/serah-terima-trantibum.jpeg',
        ringkasan: 'Pelaksanaan penyerahan dan serah terima tugas anggota Ketenteraman dan Ketertiban Umum (Trantibum) guna memperkuat kesiapsiagaan operasional.',
        isi: [
            'Satuan Polisi Pamong Praja Kabupaten Fakfak menggelar kegiatan penyerahan sekaligus serah terima tugas anggota Bidang Ketenteraman dan Ketertiban Umum (Trantibum) di lingkungan Kantor Satpol PP Kabupaten Fakfak.',
            'Kegiatan ini bertujuan untuk memastikan kesinambungan pelaksanaan tugas pengamanan, patroli wilayah, serta pengawasan ketertiban umum berjalan optimal di setiap regu operasional yang bertugas.',
            'Dalam arahannya, pimpinan Satpol PP menekankan pentingnya disiplin, soliditas antarregu, serta pelayanan yang humanis kepada masyarakat sesuai semboyan Tugas, Humanis, dan Profesional.',
            'Melalui serah terima tugas ini diharapkan koordinasi lapangan semakin solid dalam merespons setiap laporan maupun potensi gangguan ketertiban di wilayah Kabupaten Fakfak.'
        ],
        tags: ['Trantibum', 'Personel', 'Internal Satpol PP']
    },
    {
        slug: 'penanganan-krisis-air-bersih',
        tipe: 'berita',
        kategori: 'Kegiatan',
        judul: 'Satpol PP Kabupaten Fakfak Turut Dukung Penanganan Krisis Air Bersih',
        tanggal: '05 September 2026',
        penulis: 'Admin Satpol PP',
        lokasi: 'Kampung Air Besar, Kabupaten Fakfak',
        gambar: 'assets/images/berita/penanganan-krisis-air.jpeg',
        ringkasan: 'Personel Satpol PP Kabupaten Fakfak terjun langsung mendukung pembenahan jaringan pipa di sumber air guna mempercepat pemulihan distribusi air bersih.',
        isi: [
            'Dalam upaya mendukung penanganan krisis air bersih di wilayah Kabupaten Fakfak, Satuan Polisi Pamong Praja (Satpol PP) Kabupaten Fakfak turut mengerahkan personel untuk membantu pekerjaan pembenahan jaringan pipa distribusi dari sumber air menuju pipa penyalur utama di Kampung Air Besar.',
            'Medan menuju titik sumber air cukup menantang dengan jarak tempuh sekitar 2,5 kilometer melintasi jalur perbukitan. Meski demikian, personel tetap semangat bergotong royong bersama tim teknis dan warga sekitar.',
            'Kegiatan ini menjadi bentuk nyata kepedulian dan dukungan Satpol PP terhadap pemenuhan kebutuhan dasar masyarakat, di samping pelaksanaan tugas utama penegakan Peraturan Daerah.',
            'Diharapkan dengan perbaikan jaringan pipa tersebut, ketersediaan dan kelancaran distribusi air bersih bagi masyarakat di wilayah Fakfak dapat segera kembali normal.'
        ],
        tags: ['Krisis Air Bersih', 'Bakti Sosial', 'Kampung Air Besar']
    },
    {
        slug: 'patroli-penertiban-pkl-pusat-kota',
        tipe: 'info',
        kategori: 'Info Terbaru',
        judul: 'Satpol PP Fakfak Gelar Patroli Penertiban PKL di Pusat Kota',
        tanggal: '26 Mei 2025',
        penulis: 'Admin Satpol PP',
        lokasi: 'Pusat Kota Fakfak',
        gambar: 'assets/images/berita/himbauan-arahan-penertiban.jpeg',
        ringkasan: 'Patroli rutin dan pemberian himbauan penertiban kepada pelaku usaha di kawasan pusat kota Fakfak.',
        isi: [
            'Tim patroli Satpol PP Kabupaten Fakfak melaksanakan kegiatan pengawasan dan penertiban rutin di sejumlah ruas jalan utama pusat kota Fakfak. Kegiatan difokuskan pada penataan lapak pedagang kaki lima serta kendaraan yang parkir di bahu jalan.',
            'Petugas memberikan himbauan dan arahan secara langsung kepada para pelaku usaha agar mematuhi batas zona berjualan sesuai peraturan daerah yang berlaku.',
            'Masyarakat diimbau untuk turut menjaga ketertiban dan kebersihan lingkungan bersama, serta dapat melaporkan gangguan ketertiban umum melalui kanal Pengaduan Masyarakat Satpol PP Kabupaten Fakfak.'
        ],
        tags: ['Info Terbaru', 'Patroli', 'Pusat Kota']
    },
    {
        slug: 'sosialisasi-perda-no-2-2023',
        tipe: 'info',
        kategori: 'Sosialisasi',
        judul: 'Sosialisasi Perda Nomor 2 Tahun 2023 tentang Ketertiban Umum',
        tanggal: '22 Mei 2025',
        penulis: 'Admin Satpol PP',
        lokasi: 'Kelurahan Fakfak Tengah & Fakfak Selatan',
        gambar: 'assets/images/berita/himbauan-arahan-penertiban.jpeg',
        ringkasan: 'Sosialisasi Peraturan Daerah Nomor 2 Tahun 2023 tentang Penyelenggaraan Ketertiban Umum kepada warga dan tokoh masyarakat.',
        isi: [
            'Satpol PP Kabupaten Fakfak melaksanakan sosialisasi Peraturan Daerah Nomor 2 Tahun 2023 tentang Ketertiban Umum dan Ketenteraman Masyarakat kepada warga di wilayah Kelurahan Fakfak Tengah dan Fakfak Selatan.',
            'Materi sosialisasi mencakup ketentuan penggunaan fasilitas umum, ketertiban lingkungan, izin keramaian, serta tahapan penegakan Perda yang mengedepankan pembinaan sebelum penindakan.',
            'Melalui kegiatan ini, masyarakat diharapkan semakin memahami hak dan kewajibannya sehingga tercipta lingkungan Kabupaten Fakfak yang aman, tertib, dan tenteram.'
        ],
        tags: ['Sosialisasi', 'Perda No. 2 Tahun 2023', 'Ketertiban Umum']
    },
    {
        slug: 'apel-pagi-pengarahan-pimpinan',
        tipe: 'info',
        kategori: 'Kegiatan',
        judul: 'Apel Pagi Pengarahan Pimpinan Satpol PP Kabupaten Fakfak',
        tanggal: '20 Mei 2025',
        penulis: 'Admin Satpol PP',
        lokasi: 'Halaman Kantor Satpol PP Kabupaten Fakfak',
        gambar: 'assets/images/berita/serah-terima-trantibum.jpeg',
        ringkasan: 'Apel pagi rutin sebagai sarana pembinaan kedisiplinan dan penyampaian arahan pimpinan terkait target operasional mingguan.',
        isi: [
            'Seluruh personel Satpol PP Kabupaten Fakfak mengikuti apel pagi rutin yang dilaksanakan di halaman kantor sebagai sarana pembinaan kedisiplinan, pengecekan kesiapan regu, serta evaluasi pelaksanaan tugas.',
            'Dalam amanatnya, pimpinan Satpol PP menekankan pentingnya ketepatan waktu, kerapian atribut dinas, serta kesiapsiagaan merespons aduan masyarakat dengan cepat dan terukur.',
            'Apel ditutup dengan pembagian jadwal patroli harian dan pengecekan kelengkapan operasional masing-masing bidang.'
        ],
        tags: ['Apel Pagi', 'Disiplin', 'Kegiatan Rutin']
    },
    {
        slug: 'rakor-penegakan-perda',
        tipe: 'berita',
        kategori: 'Penegakan Perda',
        judul: 'Rapat Koordinasi Penegakan Perda dengan Instansi Terkait',
        tanggal: '18 Mei 2025',
        penulis: 'Admin Satpol PP',
        lokasi: 'Aula Kantor Bupati Fakfak',
        gambar: 'assets/images/berita/penertiban-air-ilegal-tirta-pala.jpeg',
        ringkasan: 'Rapat koordinasi lintas instansi membahas langkah strategis optimalisasi penegakan Peraturan Daerah di Kabupaten Fakfak.',
        isi: [
            'Kepala Satpol PP Kabupaten Fakfak membuka rapat koordinasi penegakan Peraturan Daerah bersama perwakilan perangkat daerah, unsur TNI/Polri, dan instansi teknis terkait.',
            'Pembahasan difokuskan pada sinkronisasi data pelanggaran di lapangan, mekanisme penindakan terpadu, serta penguatan peran Penyidik Pegawai Negeri Sipil (PPNS) dalam menangani perkara pelanggaran Perda.',
            'Hasil rapat menyepakati pembentukan tim koordinasi terpadu untuk mempercepat tindak lanjut laporan masyarakat di wilayah strategis Kabupaten Fakfak.'
        ],
        tags: ['Rakor', 'Penegakan Perda', 'Sinergi Instansi']
    },
    {
        slug: 'peningkatan-kapasitas-personel',
        tipe: 'berita',
        kategori: 'Sosialisasi',
        judul: 'Peningkatan Kapasitas Personel Satpol PP Fakfak',
        tanggal: '16 Mei 2025',
        penulis: 'Admin Satpol PP',
        lokasi: 'Aula Kantor Bupati Fakfak',
        gambar: 'assets/images/damkar/edukasi-armada-damkar-sp2-bomberay.jpeg',
        ringkasan: 'Sebanyak 85 personel Satpol PP Kabupaten Fakfak mengikuti pelatihan peningkatan kapasitas operasional selama 3 hari.',
        isi: [
            'Sebanyak 85 personel Satpol PP Kabupaten Fakfak mengikuti kegiatan pelatihan peningkatan kapasitas aparatur yang berlangsung selama 3 hari di Aula Kantor Bupati Fakfak.',
            'Pelatihan meliputi teknik komunikasi persuasif di lapangan, prosedur standar patroli dan pengamanan, penanganan kondisi darurat, serta pemahaman regulasi daerah terbaru.',
            'Melalui peningkatan kapasitas ini, personel diharapkan semakin profesional, tanggap, dan mampu memberikan pelayanan terbaik kepada masyarakat.'
        ],
        tags: ['Pelatihan', 'SDM Personel', 'Kapasitas']
    },
    {
        slug: 'patroli-malam-gabungan',
        tipe: 'berita',
        kategori: 'Patroli & Penertiban',
        judul: 'Patroli Malam Gabungan Jaga Keamanan Kota Fakfak',
        tanggal: '10 Mei 2025',
        penulis: 'Admin Satpol PP',
        lokasi: 'Titik Rawan & Pusat Keramaian Kota Fakfak',
        gambar: 'assets/images/berita/penertiban-lapak-pkl.jpeg',
        ringkasan: 'Patroli malam gabungan Satpol PP bersama Polres dan Kodim Fakfak untuk menjaga keamanan dan ketertiban masyarakat.',
        isi: [
            'Satpol PP Kabupaten Fakfak bersama Polres Fakfak dan Kodim Fakfak melaksanakan patroli malam gabungan menyusuri titik-titik rawan dan pusat keramaian di wilayah kota.',
            'Patroli gabungan ini bertujuan mencegah potensi gangguan ketertiban umum di malam hari sekaligus memberikan rasa aman bagi warga yang masih beraktivitas.',
            'Selama patroli berlangsung, situasi terpantau aman dan kondusif. Tim gabungan juga menyempatkan berdialog dengan warga dan penjaga malam setempat.'
        ],
        tags: ['Patroli Malam', 'Sinergi TNI-Polri', 'Keamanan']
    },
    {
        slug: 'pengamanan-hari-jadi-fakfak',
        tipe: 'info',
        kategori: 'Pengumuman',
        judul: 'Persiapan Pengamanan Acara Hari Jadi Kabupaten Fakfak',
        tanggal: '15 Mei 2025',
        penulis: 'Admin Satpol PP',
        lokasi: 'Pusat Kegiatan Hari Jadi Fakfak',
        gambar: 'assets/images/berita/serah-terima-trantibum.jpeg',
        ringkasan: 'Satpol PP menyiapkan skema pengamanan dan pengaturan ketertiban guna menyukseskan rangkaian peringatan Hari Jadi Kabupaten Fakfak.',
        isi: [
            'Menjelang peringatan Hari Jadi Kabupaten Fakfak, Satpol PP telah menyusun skema pengamanan terpadu dan penempatan personel di sejumlah titik kegiatan utama.',
            'Fokus pengamanan meliputi kelancaran akses peserta dan masyarakat, penataan area parkir dan pedagang, serta kesiapsiagaan unit reaksi cepat dan armada Damkar.',
            'Masyarakat diimbau mengikuti arahan petugas di lapangan agar seluruh rangkaian acara dapat berlangsung meriah, aman, dan tertib.'
        ],
        tags: ['Pengamanan', 'Hari Jadi Fakfak', 'Pengumuman']
    },
    {
        slug: 'evaluasi-bulanan-kinerja',
        tipe: 'info',
        kategori: 'Kegiatan',
        judul: 'Evaluasi Bulanan Kinerja Satpol PP Kabupaten Fakfak',
        tanggal: '10 Mei 2025',
        penulis: 'Admin Satpol PP',
        lokasi: 'Ruang Rapat Satpol PP Kabupaten Fakfak',
        gambar: 'assets/images/berita/penertiban-air-ilegal-tirta-pala.jpeg',
        ringkasan: 'Rapat evaluasi bulanan capaian kinerja operasional, penyelesaian pengaduan, dan realisasi program kerja Satpol PP.',
        isi: [
            'Satpol PP Kabupaten Fakfak melaksanakan rapat evaluasi bulanan untuk meninjau capaian indikator kinerja utama, efektivitas kegiatan patroli, serta persentase penyelesaian aduan masyarakat.',
            'Setiap kepala seksi memaparkan laporan progres kegiatan lapangan beserta kendala yang dihadapi untuk dirumuskan solusi perbaikan pada bulan berikutnya.',
            'Evaluasi rutin ini menjadi bagian dari komitmen transparansi dan peningkatan mutu pelayanan publik Satpol PP Kabupaten Fakfak.'
        ],
        tags: ['Evaluasi', 'Kinerja', 'Transparansi']
    }
];
