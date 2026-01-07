import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export const createBorrow = async (req, res) => {
  try {
    const { user_id, item_id, borrow_date, return_date } = req.body;

    // Validasi input
    if (!user_id || !item_id || !borrow_date || !return_date) {
      return res.status(400).json({
        status: "error",
        message: "Semua field (user_id, item_id, borrow_date, return_date) wajib diisi"
      });
    }

    // Simpan ke database
    const result = await prisma.borrow.create({
      data: {
        user_id: Number(user_id),
        item_id: Number(item_id),
        borrow_date: new Date(borrow_date),
        return_date: new Date(return_date)
      }
    });

    // Response sukses
    res.status(201).json({
      status: "success",
      message: "Peminjaman berhasil dicatat",
      data: result
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan saat mencatat peminjaman",
      error: error.message
    });
  }
}

export const returnInventory = async (req, res) => {
    try {
        const { borrow_id, return_date } = req.body;

        // Validasi input
        if (!borrow_id || !return_date) {
            return res.status(400).json({
                status: "error",
                message: "borrow_id dan return_date harus diisi"
            });
        }

        // Cek apakah data peminjaman ada
        const borrowRecord = await prisma.borrow.findUnique({
            where: { id: Number(borrow_id) }
        });

        if (!borrowRecord) {
            return res.status(404).json({
                status: "error",
                message: "Data peminjaman tidak ditemukan"
            });
        }

        // Update data pengembalian
        const updatedBorrow = await prisma.borrow.update({
            where: { id: Number(borrow_id) },
            data: {
                actual_return_date: new Date(return_date)
            },
            include: {
                item: true,
                user: true
            }
        });

        // Response sesuai format
        res.status(200).json({
            status: "success",
            message: "Pengembalian berhasil dicatat",
            data: {
                borrow_id: updatedBorrow.id,
                item_id: updatedBorrow.item_id,
                user_id: updatedBorrow.user_id,
                actual_return_date: updatedBorrow.actual_return_date.toISOString().split('T')[0]
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            status: "error",
            message: "Terjadi kesalahan saat mencatat pengembalian",
            error: error.message
        });
    }
};
