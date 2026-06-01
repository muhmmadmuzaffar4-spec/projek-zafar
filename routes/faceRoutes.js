const express = require('express');
const router = express.Router();
const faceController = require('../controllers/faceController');
const { isAuthenticated } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware');

router.get('/', isAuthenticated, faceController.listFaces);
router.get('/add', isAuthenticated, faceController.showAddForm);
router.post('/add', isAuthenticated, upload.single('photo'), faceController.addFace);
router.get('/edit/:id', isAuthenticated, faceController.showEditForm);
router.post('/edit/:id', isAuthenticated, upload.single('photo'), faceController.updateFace);
router.get('/api/names', isAuthenticated, faceController.apiGetNames);
router.get('/delete/:id', isAuthenticated, faceController.deleteFace);

module.exports = router;
