const { connectDB, client } = require('./db');

async function joinAll() {
    try {
        const db = await connectDB();
        const peminjamanCollection = db.collection('peminjaman');

        const pipeline = [
            {
                $lookup: {
                    from: "anggota",
                    localField: "id_anggota",
                    foreignField: "_id",
                    as: "data_anggota"
                }
            },
            {
                $lookup: {
                    from: "Buku",
                    localField: "id_buku",
                    foreignField: "_id",
                    as: "data_buku"
                }
            },
            {
                $lookup: {
                    from: "petugas",
                    localField: "id_petugas",
                    foreignField: "_id",
                    as: "data_petugas"
                }
            },
            { $unwind: "$data_anggota" },
            { $unwind: "$data_buku" },
            { $unwind: "$data_petugas" },
            {
                $project: {
                    _id: 0,
                    id_peminjaman: "$_id",
                    nama_anggota: "$data_anggota.nama",
                    judul_buku: "$data_buku.judul",
                    nama_petugas: "$data_petugas.nama",
                    status: "$status"
                }
            }
        ];

        const results = await peminjamanCollection.aggregate(pipeline).toArray();
        console.log(results);

    } catch (error) {
        console.error(error);
    } finally {
        await client.close();
    }
}

joinAll();
