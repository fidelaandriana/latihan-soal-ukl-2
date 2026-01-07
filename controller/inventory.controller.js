import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const addInvetory = async (req, res) => {
    try {
        const { name, category, location, quantity } = req.body
        const result = await prisma.inventory.create({
            data : {
                name,
                category,
                location,
                quantity
                
            }
        })
        res.status(200).json({
            message : 'Barang berhasil ditambahkan!',
            data : result
        })
    } catch (error) {
        res.json({
            message : 'Error',
            error
        })
        console.log(error)
    }
}

export const editInventory = async (req, res) => {
  try {
    const { name, category, location, quantity } = req.body;
    const result = await prisma.inventory.update({
      where: {
        id: Number(req.params.id) // sesuaikan dgn param di route
      },
      data: {
            name,
            category,
            location,
            quantity
        }
    });

    res.status(200).json({
      status: "success",
      message: "barang berhasil diubah",
      data: {
        id: result.id,
        name: result.name,
        category: result.category, 
        location: result.location,
        quantity: result.quantity
      }
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: "Terjadi kesalahan saat mengubah barang",
      error: error.message
    });
    console.log(error);
  }
}

export const getInventorybyId = async (req, res) => {
    try {
        const result = await prisma.inventory.findUnique({
            where: {
                id : Number(req.params.id)
            }
        })
        if (!result) {
                return res.status(404).json({msg : "Id barang tidak ditemukan!"})
        }
        res.status(200).json(
             {
                message : "Ini adalah barang dengan id  " + req.params.id,
                data : result
            }
        )
    } catch (error) {
        res.json({
            message : 'Error',
            error
        })
    }
}

