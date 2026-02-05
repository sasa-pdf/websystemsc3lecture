const http = require('http');
const os = require('os');
const fs = require('fs');
const packageInfo = require('./package.json');

let visitedPages = [];

const server = http.createServer((req, res) => {
    const timestamp = new Date().toLocaleString();
    console.log(`[${timestamp}] Page visited: ${req.url}`);
    visitedPages.push({ url: req.url, time: timestamp });
    
    res.writeHead(200, {'Content-Type': 'text/html'});
    if (req.url === '/') {
        const content = '<h1>Welcome to Homepage!</h1>\n';
        console.log('Content sent:', content);
        res.end(content);
    } else if (req.url === '/about') {
        const content = `
            <h1>About OS</h1>
            <ul>
                <li>Hostname: ${os.hostname()}</li>
                <li>Architecture: ${os.arch()}</li>
                <li>Total Memory: ${(os.totalmem() / (1024 ** 3)).toFixed(2)} GB</li>
                <li>Version: ${os.version()}</li>
            </ul>`;
        console.log('Content sent: About OS page');
        res.end(content);
    } else if (req.url === '/profile') {
        fs.readFile('profile.txt', 'utf8', (err, data) => {
            if (err) {
                console.log('Error reading profile file');
                res.end('Error reading profile file.\n');
            } else {
                const content = `
                <h1>Profile Information</h1>
                <pre>${data}</pre>`;
                console.log('Content sent: Profile page');
                res.end(content);
            }
        });
    } else if (req.url === '/author') {
        const content = `
            <h1>Author Information</h1>
                <p>Name: ${(packageInfo.author)}</p>
        <p>Version: ${(packageInfo.version)}</p>
        <p>Description: ${(packageInfo.description)}</p>`;
        console.log('Content sent: Author page');
        res.end(content);
    } else if (req.url === '/products') {
        const content = 'Our Products Page!\n';
        console.log('Content sent:', content);
        res.end(content);
    } else if (req.url === '/blog') {
        const content = 'Blog Page!\n';
        console.log('Content sent:', content);
        res.end(content);
    } else if (req.url === '/dashboard') {
        const content = 'Dashboard Page!\n';
        console.log('Content sent:', content);
        res.end(content);
    } else if (req.url === '/visited-pages') {
        const pagesList = visitedPages.map(p => `${p.time} - ${p.url}`).join('<br>');
        const content = `<h1>Visited Pages</h1><pre>${pagesList}</pre>`;
        console.log('Content sent: Visited pages');
        res.end(content);
    } else {
        const content = "<h1>Page not found!</h1>\n";
        console.log('Content sent:', content);
        res.end(content);
    }
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000/');
    console.log('Visit http://localhost:3000/visited-pages to see all visited pages');
});