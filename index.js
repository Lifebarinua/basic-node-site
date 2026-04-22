const http = require('http');
const fs = require('fs');

const server = http.createServer((req, res) => {
    let filePath = './404.html';

    if (req.url === '/') {
        filePath = './index.html';
    } 
    else if (req.url === '/about') {
        filePath = './about.html';
    } 
    else if (req.url === '/contact-me') {
        filePath = './contact-me.html';
    }

    fs.readFile(filePath, (err, data) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Server Error');
        } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(data);
        }
    });
});

server.listen(8080, () => {
    console.log('Server running on http://localhost:8080');
});