const mysql = require('mysql2/promise');
require('dotenv').config();

let pool;

async function getDb() {
    if (!pool) {
        pool = mysql.createPool({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
            database: process.env.DB_NAME || 'systemburger',
            waitForConnections: true,
            connectionLimit: 10,
            queueLimit: 0
        });
    }

    // Retorna um objeto que imita a API do sqlite para evitar mudar todo o código
    return {
        all: async (sql, params = []) => {
            const [rows] = await pool.execute(sql, params);
            return rows;
        },
        get: async (sql, params = []) => {
            const [rows] = await pool.execute(sql, params);
            return rows[0];
        },
        run: async (sql, params = []) => {
            const [result] = await pool.execute(sql, params);
            return { lastID: result.insertId, changes: result.affectedRows };
        },
        exec: async (sql) => {
            return await pool.query(sql);
        }
    };
}

module.exports = { getDb };
