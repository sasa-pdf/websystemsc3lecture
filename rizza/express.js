const express = require('express');
const app = express();

const hostname = "127.0.0.1";
const port = 3000;

// app.get('/', (req, res) => {
//     res.send('Welcome to Express.js');
// });

app.get('/', (req, res) => {
    res.send('GET request to the homepage');
});

//listening server
app.listen(port, hostname, () => {
    console.log(`Server running at http://${hostname}:${port}`);
}).on('error', (err) => {
    console.error('Server error:', err);
    process.exit(1);
});

process.on('uncaughtException', (err) => {
    console.error('Uncaught exception:', err);
    process.exit(1);
});

//post request
app.post('/', (req, res) => {
    res.send('POST request to the homepage');
});

//about route
app.get('/about',(req, res) => {
    res.send('About page');
});

//route parameters
app.get('/users/:userId/books/:bookId', (req, res) => {
    res.send(`USER ID: ${req.params.userId}, 
             BOOK ID: ${req.params.bookId}`);
});

app.get('/search', (req, res) => {
    res.send(`USER: ${req.query.user}, 
             BOOK ID: ${req.query.book ||'none'}`);
});

//404 middleware
app.use((req, res) => {
    res.status(404).send('Page not found');
});
