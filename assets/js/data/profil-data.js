/**
 * DATA PROFIL & DOKUMENTASI SEBELUM-SESUDAH (BEFORE-AFTER)
 */
window.SATPOL_DATA = window.SATPOL_DATA || {};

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
