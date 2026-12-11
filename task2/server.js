
const express = require('express');

const app = express();
const PORT = 3000;

// Temporary storage (memory)
const users = [];

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Read form data
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static('public'));

// Display registration form
app.get('/', (req, res) => {
    res.render('index', { message: null });
});

// Handle form submission
app.post('/submit', (req, res) => {
    const { name, email, age, password, confirmPassword } = req.body;

    // Server-side validation
    if (!name || name.trim().length < 2) {
        return res.status(400).render('index', {
            message: 'Please enter a valid name.'
        });
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).render('index', {
            message: 'Please enter a valid email.'
        });
    }

    if (!Number.isInteger(Number(age)) || Number(age) < 1) {
        return res.status(400).render('index', {
            message: 'Please enter a valid age.'
        });
    }

    if (!password || password.length < 8) {
        return res.status(400).render('index', {
            message: 'Password must contain at least 8 characters.'
        });
    }

    if (password !== confirmPassword) {
        return res.status(400).render('index', {
            message: 'Passwords do not match.'
        });
    }

    // Store validated user details temporarily
    // Do not store the password in this demo
    users.push({
        name: name.trim(),
        email,
        age: Number(age)
    });

    console.log('Registered users:', users);

    res.render('index', {
        message: 'Registration successful!'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
