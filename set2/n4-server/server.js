// Name: Capinpin, Patricia R.
// Section: IV-BSIT-A
// Activity: N4 - Basic HTTP Server
// Date: November 30, 2026

const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Home</h1><p>Name: Capinpin, Patricia R.</p><p>Section: IV-BSIT-A</p>');
  } else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>About</h1><p>I am a 4th year BSIT student. I enjoy designing and building web pages, and I am learning Node.js in ELEC 3.</p>');
  } else if (req.url === '/contact') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Contact</h1><p>School email: 23ln4844_ms@psu.edu.ph</p><p>GitHub: github.com/kainomer</p>');
  } else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>404</h1><p>Page not found</p>');
  }
});

server.listen(8000, () => {
  console.log('Server is running at http://localhost:8000');
});