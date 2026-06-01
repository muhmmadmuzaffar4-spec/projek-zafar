const Face = require('../models/Face');
const fs = require('fs');
const path = require('path');

exports.listFaces = async (req, res) => {
    try {
        const query = req.query.search;
        let faces;
        if (query) {
            faces = await Face.search(query);
        } else {
            faces = await Face.getAll();
        }
        res.render('faces/index', { title: 'Manajemen Wajah', faces, user: req.session.user });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.showAddForm = (req, res) => {
    res.render('faces/add', { title: 'Tambah Wajah', user: req.session.user });
};

exports.addFace = async (req, res) => {
    try {
        const { name, photo_data } = req.body;
        let photo_path = '';

        if (photo_data) {
            // Handle base64 from camera
            const base64Data = photo_data.replace(/^data:image\/jpeg;base64,/, "");
            const filename = `camera_${Date.now()}.jpg`;
            photo_path = `/uploads/${filename}`;
            const fullPath = path.join(__dirname, '../public', photo_path);
            
            fs.writeFileSync(fullPath, base64Data, 'base64');
        } else if (req.file) {
            // Handle file upload
            photo_path = `/uploads/${req.file.filename}`;
        }
        
        await Face.create({ name, photo_path });
        req.flash('success', 'Wajah berhasil ditambahkan!');
        res.redirect('/faces');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.showEditForm = async (req, res) => {
    try {
        const face = await Face.getById(req.params.id);
        if (!face) return res.redirect('/faces');
        res.render('faces/edit', { title: 'Edit Wajah', face, user: req.session.user });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.updateFace = async (req, res) => {
    try {
        const { name } = req.body;
        const face = await Face.getById(req.params.id);
        let photo_path = face.photo_path;

        if (req.file) {
            // Delete old photo
            if (face.photo_path) {
                const oldPath = path.join(__dirname, '../public', face.photo_path);
                if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
            }
            photo_path = `/uploads/${req.file.filename}`;
        }

        await Face.update(req.params.id, { name, photo_path });
        req.flash('success', 'Wajah berhasil diperbarui!');
        res.redirect('/faces');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};

exports.apiGetNames = async (req, res) => {
    try {
        const faces = await Face.getAll();
        const names = faces.map(f => f.name);
        res.json(names);
    } catch (err) {
        res.status(500).json([]);
    }
};

exports.deleteFace = async (req, res) => {
    try {
        const face = await Face.getById(req.params.id);
        if (face && face.photo_path) {
            const photoPath = path.join(__dirname, '../public', face.photo_path);
            if (fs.existsSync(photoPath)) fs.unlinkSync(photoPath);
        }
        await Face.delete(req.params.id);
        req.flash('success', 'Wajah berhasil dihapus!');
        res.redirect('/faces');
    } catch (err) {
        console.error(err);
        res.status(500).send('Server Error');
    }
};
