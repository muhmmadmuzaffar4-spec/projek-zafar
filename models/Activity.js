const db = require('../config/db');

class Activity {
    static async getAll() {
        const [rows] = await db.query(`
            SELECT a.*, f.name as face_name 
            FROM activities a 
            LEFT JOIN faces f ON a.face_id = f.id 
            ORDER BY a.created_at DESC
        `);
        return rows;
    }

    static async create(data) {
        const [result] = await db.query('INSERT INTO activities (face_id, status, photo_path) VALUES (?, ?, ?)', 
            [data.face_id || null, data.status, data.photo_path]);
        return result.insertId;
    }

    static async getTodayCount() {
        const [rows] = await db.query('SELECT COUNT(*) as count FROM activities WHERE DATE(created_at) = CURDATE()');
        return rows[0].count;
    }

    static async getUnknownTodayCount() {
        const [rows] = await db.query("SELECT COUNT(*) as count FROM activities WHERE status = 'Unknown' AND DATE(created_at) = CURDATE()");
        return rows[0].count;
    }

    static async getRecent(limit = 5) {
        const [rows] = await db.query(`
            SELECT a.*, f.name as face_name 
            FROM activities a 
            LEFT JOIN faces f ON a.face_id = f.id 
            ORDER BY a.created_at DESC 
            LIMIT ?
        `, [limit]);
        return rows;
    }
}

module.exports = Activity;
