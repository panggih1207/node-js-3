const http = require('http');

let users = [];

const server = http.createServer((req, res) => {

    if (req.url === '/users' && req.method === 'POST') {

        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const newUser = JSON.parse(body);
            users.push(newUser);

            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                message: 'User ditambahkan',
                data: newUser
            }));
        });
    }

});

server.listen(3000);const http = require('http');

let users = [];

const server = http.createServer((req, res) => {

    if (req.url === '/users' && req.method === 'POST') {

        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            const newUser = JSON.parse(body);
            users.push(newUser);

            res.writeHead(201, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({
                message: 'User ditambahkan',
                data: newUser
            }));
        });
    }

});

server.listen(3000);