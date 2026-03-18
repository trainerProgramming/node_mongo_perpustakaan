const { connectDB, client } = require('./db');

async function deleteData() {
    try {
        const db = await connectDB();
        
        const anggotaCollection = db.collection('anggota');
        const targetId = 'A002';

        // Cari data sebelum dihapus untuk ditampilkan di console log
        const targetData = await anggotaCollection.findOne({ _id: targetId });

        const deleteResult = await anggotaCollection.deleteOne({ _id: targetId });

        if(deleteResult.deletedCount > 0) {
            console.log('\n--- Delete Berhasil ---');
            console.log(`Data anggota dengan ID ${targetId} telah dihapus. Detail data yang dihapus:`);
            console.log(targetData);
        } else {
            console.log('Data anggota tidak ditemukan, mungkin sudah dihapus');
        }

    } catch (err) {
        console.error(err);
    } finally {
        await client.close();
    }
}

deleteData();
