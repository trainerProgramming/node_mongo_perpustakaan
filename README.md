# Sistem Manajemen Perpustakaan Digital

Proyek ini adalah sistem database berbasis MongoDB yang digunakan untuk mengelola data perpustakaan digital. Sistem ini mencakup pengelolaan data buku, kategori, anggota, petugas, serta transaksi peminjaman.

Proses pengolahan data menggunakan **Node.js** dan driver bawaan `mongodb` untuk melakukan operasi CRUD, relasi antar collection (`$lookup`), dan analisis data (`$group`).

## Persiapan & Prasyarat
Sebelum menjalankan proyek, pastikan Anda telah menginstal:
1.  **Node.js**: (Minimal versi 14+)
2.  **MongoDB Server**: Server database lokal MongoDB memfasilitasi penyimpanan data (jalan di port `27017`).
3.  **MongoDB Compass**: Aplikasi GUI untuk melihat dan mengelola data MongoDB.

---

## 🚀 Langkah 1: Instalasi Node.js Dependencies
Buka terminal/command prompt di direktori proyek ini, lalu jalankan perintah berikut untuk menginstal _driver_ MongoDB:

```bash
npm install
```

---

## 🗄️ Langkah 2: Setup Database & Import Data
1.  Buka **MongoDB Compass** dan hubungkan ke koneksi lokal (`mongodb://localhost:27017`).
2.  Buat database baru dengan nama **`Perpustakaan_Digital_Ainun`**.
3.  Di dalam database tersebut, buat 5 collection kosong sebagai berikut:
    *   `Buku`
    *   `Kategori`
    *   `Anggota`
    *   `Petugas`
    *   `Peminjaman`
4.  Buka satu per satu collection yang telah dibuat, klik tab **Add Data -> Import File**.
5.  Pilih format JSON, lalu arahkan ke file yang ada di dalam folder `data/` sesuai dengan nama collection (contoh: untuk collection Buku, import `data/buku.json`). Lakukan hingga kelima collection terisi.

---

## 💻 Langkah 3: Menjalankan Perintah (Fitur Sistem)

Setelah library terinstal dan data berhasil di-import di MongoDB, seluruh operasi dapat dieksekusi melalui terminal menggunakan perintah di bawah ini.

*Catatan: Apabila ditugaskan untuk mengumpulkan laporan, jangan lupa **Screenshot** output dari terminal setelah Anda menjalankan masing-masing perintah.*

### 1. Insert Data (CRUD - Create)
Menambahkan 1 data buku dan 1 data anggota baru ke dalam database.
```bash
node insert_perpustakaan.js
```

### 2. Update Data (CRUD - Update)
Memperbarui stok salah satu buku dan mengubah status peminjaman dari "dipinjam" menjadi "dikembalikan".
```bash
node update_perpustakaan.js
```

### 3. Delete Data (CRUD - Delete)
Menghapus salah satu data anggota berdasarkan ID anggotanya (dalam kasus ini: Anggota dengan ID A002).
```bash
node delete_anggota.js
```

### 4. Join Collection Tanpa Kriteria
Menampilkan riwayat data peminjaman yang menggabungkan collection (`Buku`, `Anggota`, `Petugas`) tanpa kriteria tertentu menggunakan Pipeline Aggregation `$lookup`.
```bash
node join_all_perpustakaan.js
```

### 5. Join Collection dengan Filter & Sorting
Menggabungkan data dari beberapa collection, di mana hanya data peminjaman bersatus **"dipinjam"** (`$match`) yang muncul dan diurutkan secara **descending** berdasarkan tanggal pinjam (`$sort`).
```bash
node join_filter_perpustakaan.js
```

### 6. Aggregation (Analisis Data Lengkap)
Menampilkan analisis data berupa:
- Jumlah peminjaman per masing-masing buku.
- Menentukan buku mana yang paling populer.
- Menghitung total peminjaman dari setiap anggota.
```bash
node aggregation_perpustakaan.js
```

### 7. Logika Transaksi (Logika Peminjaman & Pengembalian)
Sebuah skenario untuk memvalidasi ketersediaan stok buku saat dipinjam (stok berkurang) dan saat anggota mengembalikan buku (stok bertambah).
```bash
node logika_transaksi.js
```

---

## 📦 Pengepakan Laporan Tugas Akhir
1. Buka kembali **MongoDB Compass**, screenshot tampilan collection kalian agar terlihat bahwa data berhasil ter-import dan diperbarui (termasuk status dikembalikan/dipinjam).
2. Simpan semua file `.png` / `.jpg` screenshot ke dalam satu folder yang sama dengan proyek.
3. Compress semua file dalam folder proyek ini menjadi bentuk file `.zip`.
4. Beri nama file ZIP laporan Anda dengan format **`TUGAS_MONGODB_PERPUSTAKAAN_Ainun.zip`**.
