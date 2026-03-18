const { connectDB, client } = require('./db');

async function logikaTransaksi() {
    try {
        const db = await connectDB();
        const bukuCollection = db.collection('Buku');

        // ==== Simulasi 1: Peminjaman berhasil ====
        // Skenario: Meminjam Buku B002
        let idBuku = 'B002';
        let bukuInfo = await bukuCollection.findOne({ _id: idBuku });
        
        if (bukuInfo && bukuInfo.stok > 0) {
            const updateBukuPinjam = await bukuCollection.findOneAndUpdate(
                { _id: idBuku },
                { $inc: { stok: -1 } },
                { returnDocument: 'after' }
            );
            console.log('\n--- Peminjaman Berhasil ---');
            console.log(`Stok buku ${idBuku} berkurang menjadi ${updateBukuPinjam.stok || updateBukuPinjam.value.stok}. Detail pengurang stok:`);
            console.log(updateBukuPinjam);
        } else {
            console.log('Peminjaman gagal: Stok habis');
        }

        console.log('\n----------------\n');

        // ==== Simulasi 2: Pengembalian berhasil ====
        const updateBukuKembali = await bukuCollection.findOneAndUpdate(
            { _id: idBuku },
            { $inc: { stok: 1 } },
            { returnDocument: 'after' }
        );
        console.log('\n--- Pengembalian Berhasil ---');
        console.log(`Stok buku ${idBuku} bertambah menjadi ${updateBukuKembali.stok || updateBukuKembali.value.stok}. Detail penambahan stok:`);
        console.log(updateBukuKembali);
        
    } catch (err) {
        console.error(err);
    } finally {
        await client.close();
    }
}

logikaTransaksi();
