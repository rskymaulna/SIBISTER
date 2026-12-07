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
        { icon: 'fa-solid fa-users', angka: '272', label: 'Total Personel' },
        { icon: 'fa-solid fa-calendar-days', angka: '24', label: 'Jumlah Kegiatan (Tahun 2026)' },
        { icon: 'fa-solid fa-clipboard-list', angka: '12', label: 'Laporan Penindakan' },
        { icon: 'fa-solid fa-comments', angka: '8', label: 'Pengaduan Masyarakat' }
    ]
};
