/**
 * Helper global & konfigurasi dasar SIBISTER Satpol PP Fakfak
 * Seluruh path gambar ditulis dari root proyek, misal: 'assets/images/berita/nama-file.jpeg'
 */
window.SATPOL_DATA = window.SATPOL_DATA || {};

window.SATPOL_ASSET = function (path) {
    if (!path) return '';
    if (/^(https?:\/\/|data:|\/|\.\.\/)/.test(path)) return path;
    const inPages = window.location.pathname.replace(/\\/g, '/').includes('/pages/');
    return inPages ? '../' + path : path;
};

// Statistik ringkasan yang tampil di Beranda (index.html)
window.SATPOL_DATA.beranda = {
    statistik: [
        { key: 'personel', icon: 'fa-solid fa-users', angka: '266', label: 'Total Personel', href: 'pages/personel.html' },
        { key: 'kegiatan', icon: 'fa-solid fa-calendar-days', angka: '20', label: 'Jumlah Kegiatan Terdata', href: 'pages/berita.html' },
        { key: 'penindakan', icon: 'fa-solid fa-clipboard-list', angka: '8', label: 'Laporan Penindakan', href: 'pages/informasi-perda.html' },
        { key: 'pengaduan', icon: 'fa-solid fa-comments', angka: '8', label: 'Pengaduan Masyarakat', href: 'pages/pengaduan.html' }
    ]
};

window.SATPOL_DATA.kontakSosmed = {
    alamat: 'Jl. Jenderal Sudirman, Wagom Utara, Distrik Fakfak, Kabupaten Fakfak, Papua Bar. 98611, Indonesia',
    lokasiPeta: 'Dinas Kominfostaper Kab. Fakfak, 37CV+5FH, Jl. Yos Sudarso, Wagom Utara, Distrik Fakfak, Kabupaten Fakfak, Papua Bar. 98611, Indonesia',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Dinas+Kominfostaper+Kab.+Fakfak+37CV%2B5FH+Wagom+Utara+Fakfak',
    email: 'satpolpp@fakfakkab.go.id',
    whatsappDisplay: '+62 821 4961 734',
    whatsappUrl: 'https://wa.me/628214961734',
    facebookUrl: 'https://www.facebook.com/share/1UM96vDc8X/',
    instagramUrl: 'https://www.instagram.com/satpolppkab.fakfak?utm_source=ig_web_button_share_sheet&bqrl=ZDNlZDc0MzIxNw=='
};
