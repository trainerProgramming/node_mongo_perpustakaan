const { connectDB, client } = require('./db');

async function aggregateData() {
    try {
        const db = await connectDB();
        const peminjamanCollection = db.collection('peminjaman');

        // ==== Analisis 1: Jumlah Peminjaman per Buku ====
        const pinjamPerBukuPipeline = [
            {
                $group: {
                    _id: "$id_buku",
                    total_pinjam: { $sum: 1 }
                }
            },
            {
                $lookup: {
                    from: "Buku",
                    localField: "_id",
                    foreignField: "_id",
                    as: "buku"
                }
            },
            { $unwind: "$buku" },
            {
                $project: {
                    _id: 0,
                    judul: "$buku.judul",
                    total_pinjam: 1
                }
            },
            { $sort: { total_pinjam: -1 } }
        ];

        const pinjamPerBuku = await peminjamanCollection.aggregate(pinjamPerBukuPipeline).toArray();
        console.log("Jumlah Peminjaman per Buku:");
        console.log(pinjamPerBuku);

        // ==== Analisis 2: Buku Paling Populer ====
        if (pinjamPerBuku.length > 0) {
            console.log("\nBuku paling populer:");
            console.log(`${pinjamPerBuku[0].judul} dengan ${pinjamPerBuku[0].total_pinjam} kali peminjaman`);
        }

        // ==== Analisis 3: Total Peminjaman per Anggota ====
        const pinjamPerAnggotaPipeline = [
            {
                $group: {
                    _id: "$id_anggota",
                    total_pinjam: { $sum: 1 }
                }
            },
            {
                $lookup: {
                    from: "anggota",
                    localField: "_id",
                    foreignField: "_id",
                    as: "anggota"
                }
            },
            { $unwind: "$anggota" },
            {
                $project: {
                    _id: 0,
                    nama: "$anggota.nama",
                    total_pinjam: 1
                }
            },
            { $sort: { total_pinjam: -1 } }
        ];

        const pinjamPerAnggota = await peminjamanCollection.aggregate(pinjamPerAnggotaPipeline).toArray();
        console.log("\nTotal Peminjaman per Anggota:");
        console.log(pinjamPerAnggota);

    } catch (error) {
        console.error(error);
    } finally {
        await client.close();
    }
}

aggregateData();
