const Activity = require('../models/Activity');

exports.listActivities = async (req, res) => {
    try {
        const activities = await Activity.getAll();
        res.render('activities/index', { title: 'Riwayat Aktivitas', activities, user: req.session.user });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.showMonitoring = (req, res) => {
    res.render('monitoring', { title: 'Monitoring Kamera', user: req.session.user });
};

// API for ESP32/Python script to log activity
exports.apiLogActivity = async (req, res) => {
    try {
        const { face_id, status } = req.body;
        const photo_path = req.file ? `/uploads/${req.file.filename}` : '';
        
        const id = await Activity.create({ face_id, status, photo_path });
        res.status(201).json({ success: true, id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: 'Server Error' });
    }
};
