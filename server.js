const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const bodyParser = require('body-parser');
const User = require('./models/User');
const Booking = require('./models/Booking');

const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use(session({
    secret: 'bhai-ka-secret',
    resave: false,
    saveUninitialized: true
}));

app.set('view engine', 'ejs');

// DB Connect
mongoose.connect('mongodb://localhost:27017/cabdb', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});

// Routes

// Home / Login
app.get('/', (req, res) => {
    res.render('home');
});




app.get('/login', (req, res) => {
    res.render('login');
});

app.get('/register', (req, res) => {
    res.render('register');
});



app.post('/login', async (req, res) => {
    const user = await User.findOne({ username: req.body.username, password: req.body.password });
    if (user) {
        req.session.user = user;
        res.redirect('/dashboard');
    } else {
        res.send('Invalid Credentials');
    }
});

// Register
app.get('/register', (req, res) => {
    res.render('register');
});

app.post('/register', async (req, res) => {
    const user = new User({
        username: req.body.username,
        password: req.body.password
    });
    await user.save();
    res.redirect('/');
});

// Dashboard
app.get('/dashboard', async (req, res) => {
    if (!req.session.user) return res.redirect('/');
    const bookings = await Booking.find({ userId: req.session.user._id });
    res.render('dashboard', { username: req.session.user.username, bookings });
});

// Book Cab
app.get('/book', (req, res) => {
    if (!req.session.user) return res.redirect('/');
    res.render('book');
});

app.post('/book', async (req, res) => {
    const booking = new Booking({
        userId: req.session.user._id,
        from: req.body.from,
        to: req.body.to,
        cabType: req.body.cabType
    });
    await booking.save();
    res.redirect('/dashboard');
});

// Logout
app.get('/logout', (req, res) => {
    req.session.destroy();
    res.redirect('/');
});

// Server Start
app.listen(3000, () => {
    console.log('Server started at http://localhost:3000');
});
