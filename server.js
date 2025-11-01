'use strict';

const http = require('http');

const portFromEnv = process.env.PORT;
const serverPort = typeof portFromEnv === 'string' && portFromEnv.trim() !== '' ? Number(portFromEnv) : 3000;

const server = http.createServer((request, response) => {
  if (request.method === 'GET' && (request.url === '/' || request.url === '/color')) {
    const body = 'Green';
    response.writeHead(200, { 'Content-Type': 'text/plain', 'Content-Length': Buffer.byteLength(body) });
    response.end(body);
    return;
  }

  response.writeHead(404, { 'Content-Type': 'text/plain' });
  response.end('Not Found');
});

server.listen(serverPort, () => {
  console.log(`Server listening on http://localhost:${serverPort}`);
});


