const db = require('../config/db');

class Face {
    static async getAll() {
        const [rows] = await db.query('SELECT * FROM faces ORDER BY created_at DESC');
        return rows;
    }

    static async getById(id) {
        const [rows] = await db.query('SELECT * FROM faces WHERE id = ?', [id]);
        return rows[0];
    }

    static async create(data) {
        const [result] = await db.query('INSERT INTO faces (name, photo_path) VALUES (?, ?)', [data.name, data.photo_path]);
        return result.insertId;
    }

    static async update(id, data) {
        await db.query('UPDATE faces SET name = ?, photo_path = ? WHERE id = ?', [data.name, data.photo_path, id]);
    }

    static async delete(id) {
        await db.query('DELETE FROM faces WHERE id = ?', [id]);
    }

    static async search(query) {
        const [rows] = await db.query('SELECT * FROM faces WHERE name LIKE ?', [`%${query}%`]);
        return rows;
    }

    static async count() {
        const [rows] = await db.query('SELECT COUNT(*) as count FROM faces');
        return rows[0].count;
    }
}

module.exports = Face;
