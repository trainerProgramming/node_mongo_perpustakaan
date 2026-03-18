# Implementasi Plan: Sistem Manajemen Perpustakaan Digital

## 1. Persiapan Database & Koleksi
**Teknologi yang digunakan:**
- MongoDB Server
- MongoDB Compass
- Node.js dengan driver `mongodb`

**Nama Database:** `Perpustakaan_Digital_NamaKamu`

**Daftar Collection:**
1. `Buku`: Menyimpan data buku (ID buku, judul, stok, id_kategori)
2. `Kategori`: Menyimpan data kategori buku (ID kategori, nama kategori)
3. `Anggota`: Menyimpan data anggota (ID anggota, nama)
4. `Petugas`: Menyimpan data petugas (ID petugas, nama petugas)
5. `Peminjaman`: Menyimpan log transaksi (ID peminjaman, id_buku, id_anggota, id_petugas, tanggal_pinjam, status)

---

## 2. Persiapan Data (Format JSON)
Siapkan 5 file JSON untuk di-import menggunakan MongoDB Compass:
1. `buku.json`
2. `kategori.json`
3. `anggota.json`
4. `petugas.json`
5. `peminjaman.json`

**Langkah:**
1. Buat koneksi di MongoDB Compass ke `mongodb://localhost:27017`.
2. Buat database baru bernama `Perpustakaan_Digital_NamaKamu`.
3. Buat ke-5 collection di atas secara manual.
4. Klik **Add Data -> Import File** pada masing-masing collection dan masukkan file JSON yang sesuai.

---

## 3. Inisialisasi Proyek Node.js
Buka terminal VSCode di dalam folder proyek Anda (`d:/Belajar Kelas/antigravity/node_mongo`), lalu jalankan:
```bash
npm init -y
npm install mongodb
```

---

## 4. Perencanaan Script Node.js

Buat file konfigurasi koneksi database:
- `db.js` : Menyimpan koneksi ke MongoDB agar file lain dapat menggunakan koneksi yang sama.

### 4.1. Script CRUD (Create, Read, Update, Delete)
Fokus: Modifikasi data dasar.
- **`insert_perpustakaan.js`**
  - Menyisipkan 1 data buku ke collection `Buku`.
  - Menyisipkan 1 data anggota ke collection `Anggota`.
  - Menampilkan hasil insert.
- **`update_perpustakaan.js`**
  - Memperbarui `stok` buku tertentu.
  - Memperbarui `status` peminjaman dari "dipinjam" menjadi "dikembalikan".
  - Menampilkan hasil update.
- **`delete_anggota.js`**
  - Menghapus satu anggota tertentu berdasarkan ID dari collection `Anggota`.
  - Menampilkan hasil penghapusan data.

### 4.2. Script Join Collection (Aggregation)
Fokus: Penggunaan `$lookup` untuk relasi data.
- **`join_all_perpustakaan.js`**
  - Menggabungkan data dari `Peminjaman`, `Buku`, `Anggota`, dan `Petugas`.
  - Struktur pipeline akan berisi beberapa `$lookup` ke masing-masing collection.
- **`join_filter_perpustakaan.js`**
  - Menggabungkan tabel seperti script sebelumnya.
  - Ditambah `$match` (status = "dipinjam").
  - Ditambah `$sort` (tanggal_pinjam order descending).

### 4.3. Script Aggregation (Analisis Data)
Fokus: Pengolahan analitik dari collection.
- **`aggregation_perpustakaan.js`**
  - `$group` pada collection `Peminjaman` berdasarkan `id_buku` untuk mencari: Jumlah peminjaman per buku.
  - Gunakan `limit(1)` atau logika sorting di hasil group untuk menemukan Buku Paling Populer.
  - `$group` pada collection `Peminjaman` berdasarkan `id_anggota` untuk menghitung total peminjaman per anggota.

### 4.4. Logika Transaksi
Fokus: Simulasi peminjaman dan pengembalian.
- **`logika_transaksi.js`**
  - Simulasi peminjaman:
    - Cek ketersediaan buku (`stok > 0`).
    - Lakukan insert/update transaksi log.
    - Update stok buku berkurang (`$inc`).
  - Simulasi pengembalian:
    - Update status di transaksi log menjadi "dikembalikan".
    - Update stok buku bertambah (`$inc`).

---

## 5. Ceklis Proses Eksekusi & Screenshot
Berikut dalah daftar pengecekan yang harus dilakukan:
- [ ] Database `Perpustakaan_Digital_NamaKamu` tampil di MongoDB Compass beserta 5 collection-nya.
- [ ] Screenshot MongoDB Compass yang menampilkan seluruh data.
- [ ] Jalan dan ambil screenshot dari perintah `node insert_perpustakaan.js`.
- [ ] Jalan dan ambil screenshot dari perintah `node update_perpustakaan.js`.
- [ ] Jalan dan ambil screenshot dari perintah `node delete_anggota.js`.
- [ ] Jalan dan ambil screenshot dari perintah `node join_all_perpustakaan.js`.
- [ ] Jalan dan ambil screenshot dari perintah `node join_filter_perpustakaan.js`.
- [ ] Jalan dan ambil screenshot dari perintah `node aggregation_perpustakaan.js`.
- [ ] Jalan dan ambil screenshot dari perintah `node logika_transaksi.js`.

---

## 6. Output & Reporting (Submission)
Kumpulkan semua file di atas ke dalam satu folder proyek `node_mongo`.
Bentuk akhir struktur file sebelum compress:
```
/node_mongo
  ├── /data
  │   ├── anggota.json
  │   ├── buku.json
  │   ├── kategori.json
  │   ├── peminjaman.json
  │   └── petugas.json
  ├── /screenshot
  │   ├── compass.png
  │   ├── terminal_insert.png
  │   └── ... (screenshot lainnya)
  ├── db.js
  ├── insert_perpustakaan.js
  ├── update_perpustakaan.js
  ├── delete_anggota.js
  ├── join_all_perpustakaan.js
  ├── join_filter_perpustakaan.js
  ├── aggregation_perpustakaan.js
  ├── logika_transaksi.js
  ├── implementation_plan.md
  └── package.json
```
Terakhir, _compress_ folder proyek ke dalam format `.zip` dengan nama `TUGAS_MONGODB_PERPUSTAKAAN_NamaKamu.zip`.
