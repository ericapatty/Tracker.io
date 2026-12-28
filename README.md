# Tracker.io — Personal Finance & Expense Tracker

Tracker.io adalah aplikasi web sederhana untuk mencatat dan memantau keuangan pribadi. Pengguna dapat mencatat pemasukan maupun pengeluaran, melihat ringkasan saldo, serta mengelola dan mencari riwayat transaksi.

## Fitur

- **Tambah transaksi:** mencatat keterangan, nominal, tanggal, dan klasifikasi transaksi.
- **Ringkasan keuangan:** menampilkan total pemasukan, total pengeluaran, dan saldo saat ini.
- **Edit transaksi:** mengubah informasi transaksi yang sudah dicatat.
- **Ubah tipe transaksi:** memindahkan transaksi dari pemasukan ke pengeluaran, atau sebaliknya.
- **Hapus transaksi:** menghapus transaksi yang tidak diperlukan.
- **Pencarian:** memfilter transaksi berdasarkan judul saat pengguna mengetik kata kunci.
- **Penyimpanan lokal:** data disimpan menggunakan `localStorage`, sehingga tetap tersedia ketika halaman dimuat ulang.
- **Validasi input:** mencegah penyimpanan jika keterangan kosong atau nominal kurang dari Rp1.

## Teknologi

- HTML5
- CSS3
- JavaScript (Vanilla JavaScript)
- Browser Web Storage API (`localStorage`)

## Struktur Proyek

```text
Tracker.io/
├── index.html   # Struktur halaman dan formulir transaksi
├── style.css    # Tampilan dan tata letak aplikasi
├── main.js      # Logika transaksi dan interaksi aplikasi
└── README.md    # Dokumentasi proyek
```

## Cara Menjalankan

Aplikasi ini merupakan website statis dan tidak memerlukan instalasi dependency.

1. Unduh atau ekstrak folder proyek.
2. Buka folder proyek menggunakan Visual Studio Code.
3. Buka file `index.html` di browser, atau jalankan menggunakan ekstensi **Live Server**.
4. Aplikasi siap digunakan untuk mencatat transaksi.

## Cara Penggunaan

1. Isi keterangan transaksi, nominal, tanggal, dan klasifikasi.
2. Klik **Simpan** untuk menambahkan transaksi.
3. Gunakan tombol **Edit** untuk mengubah data transaksi.
4. Gunakan **Ubah Tipe** untuk mengganti kategori pemasukan/pengeluaran.
5. Klik **Hapus** untuk menghapus transaksi.
6. Ketik kata kunci pada kolom pencarian untuk menemukan transaksi berdasarkan judul.

## Penyimpanan Data

Data transaksi disimpan pada browser menggunakan `localStorage` dengan key `transactions`. Data diubah menjadi format JSON saat disimpan dan dibaca kembali ketika aplikasi dibuka. Karena penyimpanan bersifat lokal pada browser, data tidak otomatis tersinkronisasi antarperangkat atau antarbrowser.

## Catatan

- Pastikan JavaScript dan penyimpanan lokal pada browser aktif.
- Menghapus data situs atau `localStorage` browser dapat menghapus riwayat transaksi yang tersimpan.
- Proyek ini merupakan aplikasi pencatatan keuangan sederhana untuk pembelajaran dan penggunaan pribadi, bukan layanan keuangan atau perbankan.
