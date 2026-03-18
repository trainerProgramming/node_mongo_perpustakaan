const { connectDB, client } = require('./db');

async function joinFilter() {
    try {
        const db = await connectDB();
        const peminjamanCollection = db.collection('peminjaman');

        const pipeline = [
            {
                $match: {
                    status: "dipinjam"
                }
            },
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
            { $unwind: "$data_anggota" },
            { $unwind: "$data_buku" },
            {
                $sort: {
                    tanggal_pinjam: -1
                }
            },
            {
                $project: {
                    _id: 0,
                    id_peminjaman: "$_id",
                    nama_anggota: "$data_anggota.nama",
                    judul_buku: "$data_buku.judul",
                    tanggal_pinjam: "$tanggal_pinjam"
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

joinFilter();
