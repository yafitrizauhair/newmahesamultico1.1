
const db = require("../config/database");

const resources = {
    products: {
        table: "products",
        fields: ["title", "description", "image_url", "is_active", "sort_order"],
        required: ["title"],
        public: true
    },
    services: {
        table: "services",
        fields: ["title", "description", "icon", "is_active", "sort_order"],
        required: ["title"],
        public: true
    },
    partnerships: {
        table: "partnerships",
        fields: [
            "audience", "title", "description", "features",
            "cta_label", "cta_target", "sort_order", "is_active"
        ],
        required: ["audience", "title"],
        public: true
    },
    process_steps: {
        table: "process_steps",
        fields: ["title", "description", "sort_order", "is_active"],
        required: ["title"],
        public: true
    },
    page_sections: {
        table: "page_sections",
        fields: [
            "section_key", "title", "subtitle", "description",
            "image_url", "content", "is_visible", "sort_order"
        ],
        required: ["section_key"],
        public: true
    },
    site_settings: {
        table: "site_settings",
        fields: ["setting_key", "setting_value"],
        required: ["setting_key"],
        public: true
    },
    inquiries: {
        table: "inquiries",
        fields: [
            "inquiry_type", "name", "company", "country",
            "email", "requirement", "message", "status"
        ],
        required: ["name", "email", "message"],
        public: false
    }
};

function getResource(req) {
    const resource = resources[req.params.resource];

    if (!resource) {
        return null;
    }

    return resource;
}

function cleanData(body, fields) {
    const data = {};

    for (const field of fields) {
        if (Object.prototype.hasOwnProperty.call(body, field)) {
            let value = body[field];

            if (field === "features" && typeof value !== "string") {
                value = JSON.stringify(value);
            }

            if (["is_active", "is_visible"].includes(field)) {
                value = value === true || value === 1 || value === "1" ? 1 : 0;
            }

            data[field] = value;
        }
    }

    return data;
}

async function list(req, res, next) {
    try {
        const config = getResource(req);

        if (!config) {
            return res.status(404).json({
                status: "error",
                message: "Modul tidak ditemukan"
            });
        }

        const [rows] = await db.query(
            `SELECT * FROM ${config.table} ORDER BY id DESC`
        );

        return res.json({
            status: "success",
            message: "Data berhasil diambil",
            data: rows
        });
    } catch (error) {
        next(error);
    }
}

async function getById(req, res, next) {
    try {
        const config = getResource(req);

        if (!config) {
            return res.status(404).json({
                status: "error",
                message: "Modul tidak ditemukan"
            });
        }

        const [rows] = await db.execute(
            `SELECT * FROM ${config.table} WHERE id = ? LIMIT 1`,
            [req.params.id]
        );

        if (rows.length === 0) {
            return res.status(404).json({
                status: "error",
                message: "Data tidak ditemukan"
            });
        }

        return res.json({
            status: "success",
            message: "Data berhasil diambil",
            data: rows[0]
        });
    } catch (error) {
        next(error);
    }
}

async function create(req, res, next) {
    try {
        const config = getResource(req);

        if (!config) {
            return res.status(404).json({
                status: "error",
                message: "Modul tidak ditemukan"
            });
        }

        const data = cleanData(req.body, config.fields);

        for (const field of config.required) {
            if (
                data[field] === undefined ||
                data[field] === null ||
                String(data[field]).trim() === ""
            ) {
                return res.status(400).json({
                    status: "error",
                    message: `${field} wajib diisi`
                });
            }
        }

        if (data.status && !["new", "read", "replied", "archived"].includes(data.status)) {
            return res.status(400).json({
                status: "error",
                message: "Status inquiry tidak valid"
            });
        }

        const columns = Object.keys(data);

        if (columns.length === 0) {
            return res.status(400).json({
                status: "error",
                message: "Tidak ada data yang dikirim"
            });
        }

        const placeholders = columns.map(() => "?").join(", ");
        const values = columns.map((column) => data[column]);

        const [result] = await db.execute(
            `INSERT INTO ${config.table} (${columns.join(", ")})
             VALUES (${placeholders})`,
            values
        );

        return res.status(201).json({
            status: "success",
            message: "Data berhasil ditambahkan",
            data: { id: result.insertId }
        });
    } catch (error) {
        next(error);
    }
}

async function update(req, res, next) {
    try {
        const config = getResource(req);

        if (!config) {
            return res.status(404).json({
                status: "error",
                message: "Modul tidak ditemukan"
            });
        }

        const data = cleanData(req.body, config.fields);
        const columns = Object.keys(data);

        if (columns.length === 0) {
            return res.status(400).json({
                status: "error",
                message: "Tidak ada data valid untuk diperbarui"
            });
        }

        if (
            data.status &&
            !["new", "read", "replied", "archived"].includes(data.status)
        ) {
            return res.status(400).json({
                status: "error",
                message: "Status inquiry tidak valid"
            });
        }

        const assignments = columns.map((column) => `${column} = ?`).join(", ");
        const values = columns.map((column) => data[column]);

        const [result] = await db.execute(
            `UPDATE ${config.table} SET ${assignments} WHERE id = ?`,
            [...values, req.params.id]
        );

        if (result.affectedRows === 0) {
            const [rows] = await db.execute(
                `SELECT id FROM ${config.table} WHERE id = ? LIMIT 1`,
                [req.params.id]
            );

            if (rows.length === 0) {
                return res.status(404).json({
                    status: "error",
                    message: "Data tidak ditemukan"
                });
            }
        }

        return res.json({
            status: "success",
            message: "Data berhasil diperbarui"
        });
    } catch (error) {
        next(error);
    }
}

async function remove(req, res, next) {
    try {
        const config = getResource(req);

        if (!config) {
            return res.status(404).json({
                status: "error",
                message: "Modul tidak ditemukan"
            });
        }

        const [result] = await db.execute(
            `DELETE FROM ${config.table} WHERE id = ?`,
            [req.params.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                status: "error",
                message: "Data tidak ditemukan"
            });
        }

        return res.json({
            status: "success",
            message: "Data berhasil dihapus"
        });
    } catch (error) {
        next(error);
    }
}

async function publicList(req, res, next) {
    try {
        const config = getResource(req);

        if (!config || !config.public) {
            return res.status(404).json({
                status: "error",
                message: "Konten tidak ditemukan"
            });
        }

        let sql = `SELECT * FROM ${config.table}`;
        const conditions = [];

        if (config.table === "products" ||
            config.table === "services" ||
            config.table === "partnerships" ||
            config.table === "process_steps") {
            conditions.push("is_active = 1");
        }

        if (config.table === "page_sections") {
            conditions.push("is_visible = 1");
        }

        if (conditions.length > 0) {
            sql += ` WHERE ${conditions.join(" AND ")}`;
        }

        sql += " ORDER BY id ASC";

        const [rows] = await db.query(sql);

        return res.json({
            status: "success",
            message: "Konten berhasil diambil",
            data: rows
        });
    } catch (error) {
        next(error);
    }
}

async function createPublicInquiry(req, res, next) {
    try {
        const { inquiry_type, name, company, country, email, requirement, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                status: "error",
                message: "Nama, email, dan pesan wajib diisi"
            });
        }

        const [result] = await db.execute(
            `INSERT INTO inquiries
            (inquiry_type, name, company, country, email, requirement, message)
            VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                inquiry_type || null,
                name,
                company || null,
                country || null,
                email,
                requirement || null,
                message
            ]
        );

        return res.status(201).json({
            status: "success",
            message: "Pesan berhasil dikirim",
            data: { id: result.insertId }
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    list,
    getById,
    create,
    update,
    remove,
    publicList,
    createPublicInquiry
};
