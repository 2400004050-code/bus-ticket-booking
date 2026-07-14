console.log("===== APP.JS ĐANG CHẠY =====");
const express = require("express");
const cors = require("cors");

require("./config/database");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

console.log("✅ Đã nạp authRoutes"); // Thêm dòng này

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
    res.json({ message: "Bus Ticket API Running..." });
});
module.exports = app;
const pool = require("./config/database");

(async () => {
    try {
        const connection = await pool.getConnection();
        console.log("✅ Kết nối MySQL thành công");
        connection.release();
    } catch (error) {
        console.error("❌ Kết nối MySQL thất bại:", error.message);
    }
})();