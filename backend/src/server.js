require("dotenv").config();

const app = require("./app");

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running at http://localhost:${PORT}`);
});const pool = require("./config/database");

(async () => {
    try {
        const connection = await pool.getConnection();
        console.log("✅ Kết nối MySQL thành công");
        connection.release();
    } catch (error) {
        console.error("❌ Kết nối MySQL thất bại:", error.message);
    }
})();