
const express = require('express');

const app = express();
const PORT = 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// Serve static files
app.use(express.static('public'));

// Display the home page
app.get('/', (req, res) => {
    res.render('index', { submittedData: null });
});

// Handle form submission
app.post('/submit', (req, res) => {
    const userData = {
        name: req.body.name,
        email: req.body.email
    };

    res.render('index', { submittedData: userData });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
