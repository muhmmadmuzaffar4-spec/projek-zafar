const express = require('express');
const router = express.Router();
const activityController = require('../controllers/activityController');
const { isAuthenticated } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.get('/', isAuthenticated, activityController.listActivities);
router.get('/monitoring', isAuthenticated, activityController.showMonitoring);

// API route
router.post('/api/log', upload.single('photo'), activityController.apiLogActivity);

module.exports = router;
