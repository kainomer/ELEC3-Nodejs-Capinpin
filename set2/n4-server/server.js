// Name: Capinpin, Patricia R.
// Section: IV-BSIT -A
// Activity: N4 - Basic HTTP Server
// Date: November 18, 2026

const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Home</h1><p>Name: Capinpin, Patricia R.</p><p>Section: IV-BSIT -A</p>');
  } else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>About</h1><p>Write a short description about yourself here.</p>');
  } else if (req.url === '/contact') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Contact</h1><p>Email: yourname@example.com</p>');
  } else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>404</h1><p>Page not found</p>');
  }
});

server.listen(8000, () => {
  console.log('Server is running at http://localhost:8000');
});
