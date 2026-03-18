const { connectDB, client } = require('./db');

async function updateData() {
    try {
        const db = await connectDB();
        
        // Update stok buku B001
        const bukuCollection = db.collection('Buku');
        const updateBuku = await bukuCollection.updateOne(
            { _id: 'B001' },
            { $set: { stok: 8 } }
        );
        
        // Update status peminjaman PM001
        const peminjamanCollection = db.collection('peminjaman');
        const updatePeminjaman = await peminjamanCollection.updateOne(
            { _id: 'PM001' },
            { $set: { status: 'dikembalikan' } }
        );

        const detailBuku = await bukuCollection.findOne({ _id: 'B001' });
        const detailPeminjaman = await peminjamanCollection.findOne({ _id: 'PM001' });

        // Output Terminal sesuai requirement
        console.log('\n--- Update Berhasil ---');
        if (updateBuku.modifiedCount > 0 || updateBuku.matchedCount > 0) {
            console.log('Stok buku B001 telah menjadi 8. Detail data terbaru:');
            console.log(detailBuku);
        }
        
        if (updatePeminjaman.modifiedCount > 0 || updatePeminjaman.matchedCount > 0) {
            console.log('\nStatus peminjaman PM001 telah menjadi dikembalikan. Detail data terbaru:');
            console.log(detailPeminjaman);
        }

    } catch (err) {
        console.error(err);
    } finally {
        await client.close();
    }
}

updateData();
