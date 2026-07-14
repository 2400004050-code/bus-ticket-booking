exports.profile = async (req, res) => {

    res.json({
        success: true,
        message: "Lấy thông tin thành công",
        user: req.user
    });

};