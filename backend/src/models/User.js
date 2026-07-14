const pool = require("../config/database");

// Tìm user theo email
const findByEmail = async (email) => {
    const [rows] = await pool.execute(
        "SELECT * FROM nguoi_dung WHERE email = ?",
        [email]
    );

    return rows[0];
};

// Thêm người dùng mới
const createUser = async (user) => {

    const { ho_ten, email, so_dien_thoai, mat_khau } = user;

    const [result] = await pool.execute(
        `INSERT INTO nguoi_dung
        (ho_ten, email, so_dien_thoai, mat_khau, ma_vai_tro)
        VALUES (?, ?, ?, ?, ?)`,
        [
            ho_ten,
            email,
            so_dien_thoai,
            mat_khau,
            3 // Khách hàng
        ]
    );

    return result;
};

module.exports = {
    findByEmail,
    createUser
};