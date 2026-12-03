
require("dotenv").config();

const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");
const bcrypt = require("bcryptjs");
const db = require("../config/database");

async function createAdmin() {
    const rl = readline.createInterface({ input, output });

    try {
        console.log("\n=== CREATE SUPERADMIN ===\n");

        const name = await rl.question("Nama lengkap: ");
        const username = await rl.question("Username: ");
        const email = await rl.question("Email: ");
        const password = await rl.question("Password: ");

        if (!name.trim() || !username.trim() || !email.trim() || !password) {
            throw new Error("Semua data wajib diisi.");
        }

        if (password.length < 8) {
            throw new Error("Password minimal 8 karakter.");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO users (name, username, email, password, role)
            VALUES (?, ?, ?, ?, 'superadmin')
        `;

        await db.execute(sql, [
            name.trim(),
            username.trim(),
            email.trim(),
            hashedPassword
        ]);

        console.log("\nSuperadmin berhasil dibuat!");

    } catch (error) {
        console.error("\nGagal membuat Superadmin:", error.message);
    } finally {
        rl.close();
        await db.end();
    }
}

createAdmin();
 