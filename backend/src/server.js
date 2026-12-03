
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const db = require("./config/database");

const app = express();

// ==============================
// MIDDLEWARE
// ==============================

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==============================
// HOME ROUTE
// ==============================

app.get("/", (req, res) => {
    res.status(200).json({
        status: "success",
        message: "Mahesa Multico CMS API is running"
    });
});

// ==============================
// DATABASE TEST ROUTE
// ==============================

app.get("/api/test-db", async (req, res) => {
    try {
        const [rows] = await db.query(
            "SELECT NOW() AS server_time"
        );

        res.status(200).json({
            status: "success",
            message: "MySQL connected successfully",
            data: rows[0]
        });

    } catch (error) {
        console.error("Database Error:", error.message);

        res.status(500).json({
            status: "error",
            message: "Database connection or query failed",
            error: error.message
        });
    }
});

// ==============================
// 404 HANDLER
// ==============================

app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: "API endpoint not found"
    });
});

// ==============================
// START SERVER
// ==============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("-----------------------------------");
    console.log("MAHESA MULTICO CMS BACKEND");
    console.log("-----------------------------------");
    console.log(`Server running on http://localhost:${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV || "development"}`);
    console.log("-----------------------------------");
});
