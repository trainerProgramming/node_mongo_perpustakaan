const { connectDB, client } = require('./db');

async function insertData() {
    try {
        const db = await connectDB();
        
        // 1. Insert Buku
        const bukuCollection = db.collection('Buku');
        const newBuku = { 
            _id: 'B009', 
            judul: 'Belajar Fundamental Node.js', 
            pengarang: 'Tim Antigravity', 
            penerbit: 'AI Press', 
            tahun_terbit: 2026, 
            id_kategori: 'KAT001', 
            stok: 15 
        };
        const insertBuku = await bukuCollection.insertOne(newBuku);
        
        // 2. Insert Anggota
        const anggotaCollection = db.collection('anggota');
        const newAnggota = {
            _id: 'A007',
            nama: 'Zainuddin',
            email: 'zainuddin@email.com',
            telepon: '081112223334',
            alamat: 'Jl. Merak No 10, Semarang',
            tanggal_daftar: '2026-03-18'
        };
        const insertAnggota = await anggotaCollection.insertOne(newAnggota);
        
        // Output Terminal sesuai requirement
        console.log('\n--- Insert Berhasil ---');
        if (insertBuku.acknowledged) {
            console.log(`1 data buku ditambahkan:`);
            console.log(newBuku);
        }
        if (insertAnggota.acknowledged) {
            console.log(`\n1 data anggota ditambahkan:`);
            console.log(newAnggota);
        }

    } catch (err) {
        console.error(err);
    } finally {
        await client.close();
    }
}

insertData();
