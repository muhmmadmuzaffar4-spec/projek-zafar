const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.showLogin = (req, res) => {
    res.render('login', { title: 'Login Admin' });
};

exports.login = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findByUsername(username);
        if (user && await bcrypt.compare(password, user.password)) {
            req.session.user = { id: user.id, username: user.username };
            return res.redirect('/dashboard');
        }
        req.flash('error', 'Invalid username or password');
        res.redirect('/login');
    } catch (err) {
        console.error(err);
        req.flash('error', 'An error occurred');
        res.redirect('/login');
    }
};

exports.logout = (req, res) => {
    req.session.destroy();
    res.redirect('/login');
};
