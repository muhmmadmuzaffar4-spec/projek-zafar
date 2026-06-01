const Face = require('../models/Face');
const Activity = require('../models/Activity');

exports.showDashboard = async (req, res) => {
    try {
        const totalFaces = await Face.count();
        const totalActivitiesToday = await Activity.getTodayCount();
        const unknownToday = await Activity.getUnknownTodayCount();
        const recentActivities = await Activity.getRecent(5);
        
        res.render('dashboard', {
            title: 'Dashboard',
            user: req.session.user,
            stats: {
                totalFaces,
                totalActivitiesToday,
                unknownToday,
                cameraStatus: 'Active' // Mock status
            },
            recentActivities
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};
