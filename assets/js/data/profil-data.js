/**
 * DATA PROFIL & DOKUMENTASI SEBELUM-SESUDAH (BEFORE-AFTER)
 */
window.SATPOL_DATA = window.SATPOL_DATA || {};

window.SATPOL_DATA.visiMisi = {
    visi: 'Terwujudnya Kabupaten Fakfak yang Mandiri, Sejahtera, Aman, dan Berdaya Saing Berlandaskan Keberagaman',
    misi: [
        'Mewujudkan tata kelola pemerintahan yang baik, bersih, efektif, akuntabel, transparan, dan demokratis.',
        'Mendorong kemandirian ekonomi daerah melalui pengelolaan potensi sumber daya alam lokal dan penguatan ekonomi kerakyatan.',
        'Meningkatkan kualitas sumber daya manusia (SDM) melalui pelayanan dasar pendidikan, kesehatan, dan pemberdayaan masyarakat.',
        'Membangun infrastruktur yang merata dan berkelanjutan untuk mendukung konektivitas dan aktivitas masyarakat.',
        'Melestarikan lingkungan hidup serta memperkuat nilai budaya dan kearifan lokal masyarakat Kabupaten Fakfak.'
    ]
};

window.SATPOL_DATA.pejabatStruktural = [
    { nama: 'Anggelina Sirfefa, SSTP, M.Si', jabatan: 'Kepala Satuan Polisi Pamong Praja', golongan: 'IV/b - Pembina Tingkat I' },
    { nama: 'Nerius Kabes, S.AP', jabatan: 'Sekretaris Satuan Polisi Pamong Praja', golongan: 'IV/b - Pembina Tingkat I' },
    { nama: 'La Hamid, S.Sos', jabatan: 'Kepala Bidang Penegakan Perda', golongan: 'IV/a - Pembina' },
    { nama: 'Syaiful Anwar Suaeri, S.STP.', jabatan: 'Kepala Bidang Ketentraman dan Ketertiban Umum', golongan: 'III/d - Penata Tingkat I' },
    { nama: 'Mohamad Ramli Ugar, S.Sos', jabatan: 'Kepala Seksi Hubungan Antar Lembaga', golongan: 'III/d - Penata Tingkat I' },
    { nama: 'Mimin Iba, SH', jabatan: 'Kepala Sub Bagian Umum', golongan: 'III/d - Penata Tingkat I' },
    { nama: 'Guntar, S.SOS, M.M.', jabatan: 'Kepala Seksi Operasional dan Pengendalian', golongan: 'III/d - Penata Tingkat I' },
    { nama: 'Haris Rumakur, S.Sos', jabatan: 'Kepala Seksi Bimbingan dan Penyuluhan', golongan: 'III/c - Penata' },
    { nama: 'Sitti Maimuna F, S.E.', jabatan: 'Kepala Sub Bagian Perencanaan dan Pelaporan', golongan: 'III/c - Penata' },
    { nama: 'Rajal Niulain, S.Sos', jabatan: 'Kepala Seksi Ketertiban Umum', golongan: 'III/c - Penata' },
    { nama: 'Abdul Razak Pauspaus, S.IP', jabatan: 'Kepala Seksi Pembinaan Satlinmas dan Pemadam Kebakaran', golongan: 'III/b - Penata Muda Tingkat I' }
];

window.SATPOL_DATA.beforeAfter = [
    {
        id: 'ba-01',
        kategori: 'Penertiban Lapangan',
        judul: 'Penataan Kawasan Trotoar Jalan Dr. Salasa',
        tanggal: 'Mei 2026',
        lokasi: 'Jalan Dr. Salasa, Fakfak Tengah',
        sebelum: {
            judul: 'Sebelum Penertiban',
            deskripsi: 'Sebagian badan jalan dan trotoar dipadati lapak tidak beraturan sehingga menyempitkan jalur pejalan kaki dan memicu kemacetan pagi hari.',
            foto: 'assets/images/berita/penertiban-lapak-pkl.jpeg',
            metrik: [
                { label: 'Lapak di Trotoar', nilai: '34 Unit' },
                { label: 'Lebar Akses Pejalan Kaki', nilai: '0,6 m' }
            ]
        },
        sesudah: {
            judul: 'Sesudah Penertiban',
            deskripsi: 'Pedagang direlokasi ke zona pasar yang telah ditetapkan secara persuasif. Trotoar kembali bersih, tertata, dan aman dilalui masyarakat.',
            foto: 'assets/images/berita/himbauan-arahan-penertiban.jpeg',
            metrik: [
                { label: 'Lapak di Trotoar', nilai: '0 Unit' },
                { label: 'Lebar Akses Pejalan Kaki', nilai: '2,2 m' }
            ]
        }
    },
    {
        id: 'ba-02',
        kategori: 'Penanganan Lapangan',
        judul: 'Pemulihan Jalur Pipa Distribusi Air Bersih',
        tanggal: 'September 2026',
        lokasi: 'Kampung Air Besar, Fakfak',
        sebelum: {
            judul: 'Sebelum Penanganan',
            deskripsi: 'Jaringan pipa penyalur mengalami kebocoran dan sambungan ilegal sehingga pasokan air bersih ke permukiman warga terganggu.',
            foto: 'assets/images/berita/penertiban-air-ilegal-tirta-pala.jpeg',
            metrik: [
                { label: 'Titik Kebocoran/Ilegal', nilai: '7 Titik' },
                { label: 'Distribusi Air', nilai: '45%' }
            ]
        },
        sesudah: {
            judul: 'Sesudah Penanganan',
            deskripsi: 'Satpol PP bersama tim teknis menertibkan pengambilan air ilegal dan membenahi jalur pipa utama sepanjang 2,5 km menuju permukiman.',
            foto: 'assets/images/berita/penanganan-krisis-air.jpeg',
            metrik: [
                { label: 'Titik Kebocoran/Ilegal', nilai: '0 Titik' },
                { label: 'Distribusi Air', nilai: '95%' }
            ]
        }
    },
    {
        id: 'ba-03',
        kategori: 'Kinerja Operasional',
        judul: 'Transformasi Sistem Pelaporan & Respon Aduan',
        tanggal: '2025 - 2026',
        lokasi: 'Kantor Satpol PP Kabupaten Fakfak',
        sebelum: {
            judul: 'Sebelum Digitalisasi (2025)',
            deskripsi: 'Pencatatan aduan masyarakat dilakukan secara manual di buku piket sehingga pelacakan progres penanganan memerlukan waktu lebih lama.',
            foto: 'assets/images/profil/peta-lokasi-kantor.jpeg',
            metrik: [
                { label: 'Rata-rata Respon', nilai: '48 Jam' },
                { label: 'Transparansi Publik', nilai: 'Manual' }
            ]
        },
        sesudah: {
            judul: 'Sesudah SIBISTER (2026)',
            deskripsi: 'Aduan tercatat terstruktur melalui portal publik dengan kode tiket, status penanganan transparan, dan koordinasi cepat antar regu.',
            foto: 'assets/images/berita/serah-terima-trantibum.jpeg',
            metrik: [
                { label: 'Rata-rata Respon', nilai: '< 6 Jam' },
                { label: 'Transparansi Publik', nilai: 'Realtime' }
            ]
        }
    }
];
