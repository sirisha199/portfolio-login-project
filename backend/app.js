const express = require('express');
const path = require('path');
const session = require('express-session');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Setup session
app.use(session({
  secret: 'your_secret_key',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false }
}));

// Static files
app.use(express.static(path.join(__dirname, '../frontend')));

// Index page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// LOGIN — NO VALIDATION — ANYONE CAN LOGIN
app.post('/login', (req, res) => {
  req.session.user = true;
  res.redirect('/home');
});

// Home (portfolio)
app.get('/home', (req, res) => {
  if (req.session.user) {
    res.sendFile(path.join(__dirname, '../frontend/portfolio.html'));
  } else {
    res.redirect('/');
  }
});

// Logout
app.get('/logout', (req, res) => {
  req.session.destroy(() => {
    res.redirect('/');
  });
});

// Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
