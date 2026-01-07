import { PrismaClient } from "@prisma/client";
import jwt from "jsonwebtoken";
import md5 from "md5";

const prisma = new PrismaClient();
const secretKey = "rahasia-superku"; 

// POST /api/auth/login
export const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    // Cek input
    if (!username || !password) {
      return res.status(400).json({
        status: "error",
        message: "Username dan password wajib diisi"
      });
    }

    // Cari user berdasarkan username & password (dengan md5)
    const user = await prisma.User.findFirst({
      where: {
        username: username,
        password: md5(password)
      }
    });

    if (!user) {
      return res.status(401).json({
        status: "error",
        message: "Username atau password salah"
      });
    }

    // Buat token JWT
    const token = jwt.sign(
      { id: user.id, username: user.username },
      secretKey,
      { expiresIn: "1h" }
    );

    // Kirim respons sesuai format soal
    return res.status(200).json({
      status: "success",
      message: "Login berhasil",
      token: token
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: "error",
      message: error.message
    });
  }
};
