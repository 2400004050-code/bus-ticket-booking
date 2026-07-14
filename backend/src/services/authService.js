const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// ====================== REGISTER ======================
const register = async (userData) => {

    const { ho_ten, email, so_dien_thoai, mat_khau } = userData;

    const existingUser = await User.findByEmail(email);

    if (existingUser) {
        throw new Error("Email đã tồn tại");
    }

    const hashedPassword = await bcrypt.hash(mat_khau, 10);

    await User.createUser({
        ho_ten,
        email,
        so_dien_thoai,
        mat_khau: hashedPassword
    });

    return {
        success: true,
        message: "Đăng ký thành công"
    };
};

// ====================== LOGIN ======================
const login = async (email, mat_khau) => {

    const user = await User.findByEmail(email);

    if (!user) {
        throw new Error("Email không tồn tại");
    }

    const checkPassword = await bcrypt.compare(
        mat_khau,
        user.mat_khau
    );

    if (!checkPassword) {
        throw new Error("Sai mật khẩu");
    }

    const token = jwt.sign(
        {
            ma_nguoi_dung: user.ma_nguoi_dung,
            email: user.email,
            ma_vai_tro: user.ma_vai_tro
        },
        process.env.JWT_SECRET,
        {
            expiresIn: process.env.JWT_EXPIRES_IN
        }
    );

    return {
        success: true,
        message: "Đăng nhập thành công",
        token,
        user: {
            ma_nguoi_dung: user.ma_nguoi_dung,
            ho_ten: user.ho_ten,
            email: user.email,
            ma_vai_tro: user.ma_vai_tro
        }
    };
};

module.exports = {
    register,
    login
};