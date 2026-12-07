/**
 * DATA BIDANG DAMKAR & PENYELAMATAN (INFORMASI PUBLIK)
 */
window.SATPOL_DATA = window.SATPOL_DATA || {};

window.SATPOL_DATA.damkar = {
    kejadian: [
        { tanggal: '18 Mei 2026', waktu: '14:20 WIT', lokasi: 'Kelurahan Wagom, Fakfak', jenis: 'Rumah Tinggal', penyebab: 'Korsleting Listrik', kerugian: 45000000, keterangan: 'Berhasil dipadamkan 2 unit armada' },
        { tanggal: '29 Apr 2026', waktu: '11:05 WIT', lokasi: 'Lahan Perbukitan Fakfak Timur', jenis: 'Hutan & Lahan', penyebab: 'Pembakaran Lahan', kerugian: 10000000, keterangan: 'Api terkendali sebelum merembet ke permukiman' },
        { tanggal: '12 Apr 2026', waktu: '19:40 WIT', lokasi: 'Kawasan Pasar Thumburuni', jenis: 'Kios / Lapak', penyebab: 'Kompor Gas', kerugian: 18500000, keterangan: 'Tidak ada korban jiwa' }
    ],
    response: [
        { tanggal: '18 Mei 2026', lokasi: 'Kelurahan Wagom', laporan: '14:20 WIT', tiba: '14:29 WIT', durasi: 9 },
        { tanggal: '29 Apr 2026', lokasi: 'Fakfak Timur', laporan: '11:05 WIT', tiba: '11:18 WIT', durasi: 13 },
        { tanggal: '12 Apr 2026', lokasi: 'Pasar Thumburuni', laporan: '19:40 WIT', tiba: '19:48 WIT', durasi: 8 }
    ],
    penyelamatan: [
        { tanggal: '18 Mei 2026', jenis: 'Evakuasi Warga', jumlah: 4, lokasi: 'Kelurahan Wagom', keterangan: 'Penghuni rumah dievakuasi dengan selamat' },
        { tanggal: '03 Mei 2026', jenis: 'Penyelamatan Non-Kebakaran', jumlah: 2, lokasi: 'Fakfak Tengah', keterangan: 'Evakuasi sarang tawon di rumah warga' },
        { tanggal: '21 Apr 2026', jenis: 'Penyelamatan Hewan', jumlah: 1, lokasi: 'Distrik Pariwari', keterangan: 'Evakuasi ular dari pekarangan warga' }
    ],
    anggota: [
        { nama: 'Yohanis Hindom', jabatan: 'Komandan Regu Damkar', regu: 'Regu A', kondisi: 'Sehat & Siaga' },
        { nama: 'Rizal Kabes', jabatan: 'Operator Armada', regu: 'Regu A', kondisi: 'Sehat & Siaga' },
        { nama: 'Antonius Iba', jabatan: 'Petugas Pemadam & Rescue', regu: 'Regu B', kondisi: 'Sehat & Siaga' },
        { nama: 'Fajar Uswanas', jabatan: 'Petugas Pemadam & Rescue', regu: 'Regu B', kondisi: 'Sehat & Siaga' },
        { nama: 'Markus Kambu', jabatan: 'Teknisi Peralatan & APD', regu: 'Regu C', kondisi: 'Pelatihan' }
    ],
    apd: [
        { tanggal: '25 Nov 2026', siap: '24 Personel', kondisi: 'Lengkap & Layak', alat: 'Siap Digunakan', mobil: '3 Unit Siap Operasional' },
        { tanggal: '18 Nov 2026', siap: '23 Personel', kondisi: 'Lengkap & Layak', alat: 'Siap Digunakan', mobil: '3 Unit Siap Operasional' }
    ],
    peta: [
        { nama: 'Kejadian Kebakaran Rumah — Wagom', tanggal: '18 Mei 2026', lat: -2.9145, lng: 132.2872 },
        { nama: 'Karhutla Ringan — Fakfak Timur', tanggal: '29 Apr 2026', lat: -2.9210, lng: 132.3160 },
        { nama: 'Kebakaran Kios — Pasar Thumburuni', tanggal: '12 Apr 2026', lat: -2.9265, lng: 132.2975 }
    ]
};
