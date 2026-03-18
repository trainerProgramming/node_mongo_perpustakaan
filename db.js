const { MongoClient } = require('mongodb');

// URI MongoDB default dari Compass adalah mongodb://localhost:27017
const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

// Nama database sesuai dengan instruksi
const dbName = 'Perpustakaan_Digital_Ainun';

async function connectDB() {
    try {
        await client.connect();
        return client.db(dbName);
    } catch (err) {
        console.error('Koneksi MongoDB gagal:', err);
    }
}

module.exports = { connectDB, client };
