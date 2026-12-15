/**
 * DATA OPERASIONAL: PENEGAKAN PERDA, PATROLI, TIBUMTRANMAS (DATA RAWAN), SATLINMAS, & PPNS
 */
window.SATPOL_DATA = window.SATPOL_DATA || {};

window.SATPOL_DATA.daftarPerda = [
    { nomor: 'Perda No. 12 Tahun 2021', tahun: '2021', judul: 'Pembentukan Produk Hukum Daerah', file: 'assets/docs/perda/PERDA No. 12 Tahun 2021 Tentang Pembentukan Produk Hukum Daerah.pdf' },
    { nomor: 'Perda No. 7 Tahun 2021', tahun: '2021', judul: 'Kawasan Tanpa Rokok', file: 'assets/docs/perda/PERDA No. 7 Tahun 2021 Tentang Kawasan Tanpa Rokok.pdf' },
    { nomor: 'Perda No. 6 Tahun 2021', tahun: '2021', judul: 'Penyelenggaraan Parkiran', file: 'assets/docs/perda/PERDA No. 6 Tahun 2021 Tentang Penyelenggaraan Parkiran.pdf' },
    { nomor: 'Perda No. 2 Tahun 2021', tahun: '2021', judul: 'Penyelenggaraan Penanggulangan Bencana', file: 'assets/docs/perda/PERDA No. 2 Tahun 2021 Tentang Penyelenggaraan Penanggulangan Bencana.pdf' },
    { nomor: 'Perda No. 1 Tahun 2020', tahun: '2020', judul: 'Pengelolaan Barang Milik Daerah', file: 'assets/docs/perda/PERDA No. 1 Tahun 2020 Tentang Pengelolaan Barang Milik Daerah.pdf' },
    { nomor: 'Perda No. 4 Tahun 2018', tahun: '2018', judul: 'Penyelenggaraan Usaha Rumah Kos', file: 'assets/docs/perda/PERDA No. 4 Tahun 2018 Tentang Penyelangaraan Usaha Rumah Kos.pdf' },
    { nomor: 'Perda No. 3 Tahun 2018', tahun: '2018', judul: 'Perlindungan dan Pengelolaan Lingkungan Hidup', file: 'assets/docs/perda/PERDA No. 3 Tahun 2018 Tentang Perlindungan Pengelolaan Lingkungan Hidup.pdf' },
    { nomor: 'Perda No. 2 Tahun 2017', tahun: '2017', judul: 'Penataan dan Pemberdayaan Pedagang Kaki Lima', file: 'assets/docs/perda/PERDA No. 2 Tahun 2017 Tentang Penataan dan Pemberdayaan Pedagang Kaki Lima.pdf' },
    { nomor: 'Perda No. 5 Tahun 2016', tahun: '2016', judul: 'Bangunan Gedung', file: 'assets/docs/perda/PERDA No. 5 Tahun 2016 Tentang Bangunan Gedung.pdf' },
    { nomor: 'Perda No. 14 Tahun 2012', tahun: '2012', judul: 'Pembinaan dan Pengendalian Operasional Ojek', file: 'assets/docs/perda/PERDA No. 14 Tahun 2012 Tentang Pembinaan dan Pengendalian Operasional Ojek.pdf' },
    { nomor: 'Perda No. 8 Tahun 2012', tahun: '2012', judul: 'Rencana Tata Ruang Wilayah Kabupaten Fakfak', file: 'assets/docs/perda/PERDA No. 8 Tahun 2012 Tentang Rencana Tata Ruang Wilayah Kab. Fakfak.pdf' },
    { nomor: 'Perda No. 8 Tahun 1990', tahun: '1990', judul: 'Penyelenggaraan Kebersihan, Keindahan, Kesehatan, Keamanan dan Ketertiban', file: 'assets/docs/perda/PERDA No. 8 Tahun 1990 Tentang penyelenggaraan Kebersihan, keindahan, Kesehatan, Keamanan dan Ketertiban.pdf' }
];

window.SATPOL_DATA.penegakanPerda = [
    { tanggal: '24 Mei 2026', perda: 'Perda No. 01/2022', jenis: 'Pelanggaran PKL / Trotoar', lokasi: 'Jl. Dr. Salasa, Fakfak Tengah', tindakLanjut: 'Penertiban & Relokasi Persuasif', status: 'Selesai' },
    { tanggal: '19 Mei 2026', perda: 'Perda No. 05/2022', jenis: 'Pembuangan Sampah Liar', lokasi: 'Pasar Thumburuni, Fakfak', tindakLanjut: 'Teguran Tertulis & Pembinaan', status: 'Selesai' },
    { tanggal: '15 Mei 2026', perda: 'Perda No. 03/2023', jenis: 'Usaha Tanpa Izin Operasional', lokasi: 'Distrik Fakfak Barat', tindakLanjut: 'Pemanggilan & Pemeriksaan PPNS', status: 'Diproses' },
    { tanggal: '11 Mei 2026', perda: 'Perda No. 08/2023', jenis: 'Bangunan Melanggar Garis Sempadan', lokasi: 'Jl. Izak Telussa, Wagom', tindakLanjut: 'Surat Peringatan II', status: 'Peringatan' },
    { tanggal: '06 Mei 2026', perda: 'Perda No. 01/2022', jenis: 'Pengambilan Air Ilegal', lokasi: 'Kampung Air Besar', tindakLanjut: 'Penghentian & Pembongkaran Pipa', status: 'Selesai' },
    { tanggal: '02 Mei 2026', perda: 'Perda No. 01/2022', jenis: 'Reklame / Spanduk Kedaluwarsa', lokasi: 'Bundaran Satu Tungku Tiga Batu', tindakLanjut: 'Pencopotan & Penertiban', status: 'Selesai' },
    { tanggal: '27 Apr 2026', perda: 'Perda No. 03/2023', jenis: 'Peredaran Minuman Beralkohol Ilegal', lokasi: 'Kawasan Pelabuhan Fakfak', tindakLanjut: 'Penyitaan Barang Bukti & BAP', status: 'Diproses' },
    { tanggal: '20 Apr 2026', perda: 'Perda No. 01/2022', jenis: 'Gangguan Ketertiban Malam Hari', lokasi: 'Kelurahan Fakfak Selatan', tindakLanjut: 'Pembinaan di Tempat', status: 'Selesai' }
];

window.SATPOL_DATA.patroli = [
    { tanggal: '26 Nov 2026', waktu: '08:00 - 12:00 WIT', jenis: 'Rutin', rute: 'Jl. Dr. Salasa – Pasar Thumburuni – Pelabuhan', regu: 'Regu I (Kota)', personel: 14, temuan: '3 lapak melewati garis batas trotoar, diberikan himbauan persuasif dan langsung dirapikan.', status: 'Selesai' },
    { tanggal: '26 Nov 2026', waktu: '20:00 - 23:30 WIT', jenis: 'Rutin', rute: 'Pusat Kota – Wagom – Taman Satu Tungku Tiga Batu', regu: 'Regu II (Malam)', personel: 12, temuan: 'Situasi kondusif, dilakukan dialog kamtibmas bersama warga dan petugas jaga malam.', status: 'Dijadwalkan' },
    { tanggal: '25 Nov 2026', waktu: '14:00 - 17:00 WIT', jenis: 'Insidental', rute: 'Kampung Air Besar – Jalur Pipa Tirta Pala', regu: 'Unit Reaksi Cepat', personel: 10, temuan: 'Pengecekan pascapenertiban sambungan air ilegal; tidak ditemukan pelanggaran baru.', status: 'Selesai' },
    { tanggal: '24 Nov 2026', waktu: '09:00 - 13:00 WIT', jenis: 'Rutin', rute: 'Distrik Fakfak Utara – Area Perkantoran Pemda', regu: 'Regu III (Pengamanan)', personel: 12, temuan: 'Pengawasan disiplin fasilitas umum dan penertiban parkir liar di bahu jalan.', status: 'Selesai' },
    { tanggal: '22 Nov 2026', waktu: '21:00 - 01:00 WIT', jenis: 'Insidental', rute: 'Gabungan TNI/Polri - Fakfak Tengah & Selatan', regu: 'Tim Gabungan', personel: 22, temuan: 'Patroli cipta kondisi akhir pekan; 1 kelompok remaja dibubarkan secara humanis.', status: 'Selesai' },
    { tanggal: '20 Nov 2026', waktu: '08:30 - 12:00 WIT', jenis: 'Rutin', rute: 'Distrik Pariwari – Pasar Dulanpokpok', regu: 'Regu II (Pasar & Pelabuhan)', personel: 11, temuan: 'Penataan akses pintu masuk pasar dan edukasi kebersihan kepada pedagang.', status: 'Selesai' }
];

window.SATPOL_DATA.tibumtranmasRawan = [
    { nama: 'Kawasan Pasar Thumburuni', distrik: 'Fakfak', jenis: 'Kepadatan PKL & Parkir Liar', tingkat: 'Tinggi', status: 'Patroli Harian', lat: -2.9265, lng: 132.2975 },
    { nama: 'Koridor Jl. Dr. Salasa', distrik: 'Fakfak Tengah', jenis: 'Penggunaan Trotoar & Kemacetan', tingkat: 'Sedang', status: 'Pemantauan Rutin', lat: -2.9220, lng: 132.3010 },
    { nama: 'Area Pelabuhan Fakfak', distrik: 'Fakfak', jenis: 'Ketertiban Bongkar Muat & Malam Hari', tingkat: 'Tinggi', status: 'Patroli Gabungan', lat: -2.9315, lng: 132.2950 },
    { nama: 'Simpang Wagom & Taman Kota', distrik: 'Pariwari', jenis: 'Keramaian Malam & Reklame Liar', tingkat: 'Sedang', status: 'Patroli Malam', lat: -2.9140, lng: 132.2860 },
    { nama: 'Jalur Pipa Kampung Air Besar', distrik: 'Fakfak Timur', jenis: 'Pengambilan Air Ilegal', tingkat: 'Rendah', status: 'Terkendali', lat: -2.9190, lng: 132.3180 }
];

window.SATPOL_DATA.satlinmas = {
    ringkasan: { anggota: 486, posLinmas: 42, distrik: 17, kegiatan: 19 },
    pos: [
        { namaPos: 'Pos Linmas Kelurahan Fakfak Selatan', distrik: 'Fakfak', anggota: 42, kondisi: 'Aktif & Siaga', penanggungJawab: 'Komandan Regu Linmas I' },
        { namaPos: 'Pos Linmas Kelurahan Fakfak Utara', distrik: 'Fakfak', anggota: 38, kondisi: 'Aktif & Siaga', penanggungJawab: 'Komandan Regu Linmas II' },
        { namaPos: 'Pos Linmas Kelurahan Wagom', distrik: 'Pariwari', anggota: 45, kondisi: 'Aktif & Siaga', penanggungJawab: 'Komandan Regu Linmas III' },
        { namaPos: 'Pos Linmas Dulanpokpok', distrik: 'Pariwari', anggota: 34, kondisi: 'Aktif & Siaga', penanggungJawab: 'Komandan Regu Linmas IV' },
        { namaPos: 'Pos Linmas Kokas Kota', distrik: 'Kokas', anggota: 36, kondisi: 'Aktif & Siaga', penanggungJawab: 'Komandan Regu Linmas V' },
        { namaPos: 'Pos Linmas Bomberay SP2', distrik: 'Bomberay', anggota: 32, kondisi: 'Aktif & Siaga', penanggungJawab: 'Komandan Regu Linmas VI' },
        { namaPos: 'Pos Linmas Karas', distrik: 'Karas', anggota: 28, kondisi: 'Perlu Penguatan', penanggungJawab: 'Komandan Regu Linmas VII' },
        { namaPos: 'Pos Linmas Fakfak Tengah', distrik: 'Fakfak Tengah', anggota: 40, kondisi: 'Aktif & Siaga', penanggungJawab: 'Komandan Regu Linmas VIII' }
    ],
    kegiatan: [
        { judul: 'Pembinaan Kesiapsiagaan Bencana & Pengamanan Lingkungan', tanggal: '14 Okt 2026', lokasi: 'Distrik Pariwari', peserta: '65 Anggota Satlinmas', gambar: 'assets/images/damkar/edukasi-armada-damkar-sp2-bomberay.jpeg' },
        { judul: 'Apel Gabungan Pengamanan Hari Besar Daerah', tanggal: '28 Sep 2026', lokasi: 'Lapangan Pemda Fakfak', peserta: '120 Anggota Satlinmas', gambar: 'assets/images/berita/serah-terima-trantibum.jpeg' },
        { judul: 'Sinergi Patroli Kampung Bersama Babinsa & Bhabinkamtibmas', tanggal: '10 Sep 2026', lokasi: 'Distrik Kokas', peserta: '36 Anggota Satlinmas', gambar: 'assets/images/berita/himbauan-arahan-penertiban.jpeg' }
    ]
};

window.SATPOL_DATA.ppns = [
    { nomor: 'LP-PPNS/01/2026', perkara: 'Usaha Perdagangan Tanpa Izin Daerah', perda: 'Perda No. 03/2023', lokasi: 'Distrik Fakfak Barat', penyidik: 'Rony Rumbobiar (PPNS)', tahap: 'Pemeriksaan Saksi & BAP', progres: 65, status: 'Penyidikan' },
    { nomor: 'LP-PPNS/02/2026', perkara: 'Pengambilan Air Bersih Ilegal Skala Komersial', perda: 'Perda No. 01/2022', lokasi: 'Kampung Air Besar', penyidik: 'Hendra Patiran, S.H.', tahap: 'Selesai / Putusan Sanksi Administratif', progres: 100, status: 'Selesai' },
    { nomor: 'LP-PPNS/03/2026', perkara: 'Pelanggaran Garis Sempadan Bangunan', perda: 'Perda No. 08/2023', lokasi: 'Jl. Izak Telussa, Wagom', penyidik: 'Rony Rumbobiar (PPNS)', tahap: 'Pengawasan & Verifikasi Lapangan', progres: 35, status: 'Pengawasan' },
    { nomor: 'LP-PPNS/04/2026', perkara: 'Peredaran Minuman Beralkohol Tanpa Izin', perda: 'Perda No. 03/2023', lokasi: 'Kawasan Pelabuhan Fakfak', penyidik: 'Tim PPNS & Korwas Polri', tahap: 'Pemberkasan Sidang Tipiring', progres: 85, status: 'Penyidikan' },
    { nomor: 'LP-PPNS/05/2026', perkara: 'Pembuangan Limbah Usaha ke Saluran Umum', perda: 'Perda No. 05/2022', lokasi: 'Fakfak Tengah', penyidik: 'Hendra Patiran, S.H.', tahap: 'Selesai / Pembinaan & Pemulihan', progres: 100, status: 'Selesai' }
];
