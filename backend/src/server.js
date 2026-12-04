
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const cmsRoutes = require("./routes/cmsRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const publicRoutes = require("./routes/publicRoutes");

const db = require("./config/database");
const errorHandler = require("./middleware/errorHandler");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

// API utama
app.get("/", (req, res) => {
    res.json({
        status: "success",
        message: "Mahesa Multico CMS API is running"
    });
});

// Tes koneksi database
app.get("/api/test-db", async (req, res, next) => {
    try {
        const [rows] = await db.query("SELECT 1 AS connected");

        res.json({
            status: "success",
            message: "Database berhasil terhubung",
            data: rows[0]
        });
    } catch (error) {
        next(error);
    }
});

// Authentication
app.use("/api/auth", authRoutes);

// Admin CMS
app.use("/api/admin/cms", cmsRoutes);
app.use("/api/admin/dashboard", dashboardRoutes);

// Public API
app.use("/api/public", publicRoutes);

// Endpoint tidak ditemukan
app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: "Endpoint tidak ditemukan"
    });
});

// Penanganan error
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Mahesa Multico API berjalan di port ${PORT}`);
});
