const authService = require("../services/authService");

console.log("authService =", authService);

// Đăng ký
exports.register = async (req, res) => {
    try {
        const result = await authService.register(req.body);

        return res.status(201).json(result);

    } catch (error) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }
};

// Đăng nhập
exports.login = async (req, res) => {
    try {

        const { email, mat_khau } = req.body;

        const result = await authService.login(email, mat_khau);

        return res.status(200).json(result);

    } catch (error) {

        return res.status(400).json({
            success: false,     
            message: error.message
        });

    }
};