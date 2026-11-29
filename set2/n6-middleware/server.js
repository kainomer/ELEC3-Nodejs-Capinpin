// Name: Capinpin, Patricia R.
// Section: IV-BSIT-A
// Activity: N6 - Middleware and API Testing
// Date: November 30, 2026

const http = require('http');

let students = [
  { id: 1, name: 'Ana Reyes', course: 'BSIT' },
  { id: 2, name: 'Ben Santos', course: 'BSIT' },
  { id: 3, name: 'Carla Lim', course: 'BSIT' }
];
let nextId = 4;

// ---------- MIDDLEWARE 1: logger ----------
function logger(req, res, next) {
  console.log(`${req.method} ${req.url} - ${new Date().toLocaleString()}`);
  next();   // continue to the next function
}

// ---------- MIDDLEWARE 2: sets the JSON header for every response ----------
function jsonHeader(req, res, next) {
  res.setHeader('Content-Type', 'application/json');
  next();
}

// the route handlers no longer write Content-Type, the middleware did it
function sendJson(res, status, data) {
  res.statusCode = status;
  res.end(JSON.stringify(data));
}

function readBody(req, callback) {
  let body = '';
  req.on('data', (chunk) => {
    body += chunk.toString();
  });
  req.on('end', () => {
    try {
      callback(JSON.parse(body));
    } catch (error) {
      callback(null);
    }
  });
}

// ---------- ROUTE HANDLER ----------
function handleRoutes(req, res) {
  const parts = req.url.split('/');

  if (parts[1] !== 'api' || parts[2] !== 'students') {
    return sendJson(res, 404, { message: 'Route not found' });
  }

  const id = parts[3] ? Number(parts[3]) : null;
  const student = students.find((s) => s.id === id);

  if (req.method === 'GET' && id === null) {
    sendJson(res, 200, students);

  } else if (req.method === 'GET') {
    if (!student) return sendJson(res, 404, { message: 'Student not found' });
    sendJson(res, 200, student);

  } else if (req.method === 'POST' && id === null) {
    readBody(req, (data) => {
      if (!data || !data.name) {
        return sendJson(res, 400, { message: 'name is required' });
      }
      const newStudent = { id: nextId++, name: data.name, course: data.course || 'BSIT' };
      students.push(newStudent);
      sendJson(res, 201, newStudent);
    });

  } else if (req.method === 'PUT' && id !== null) {
    if (!student) return sendJson(res, 404, { message: 'Student not found' });
    readBody(req, (data) => {
      if (!data) return sendJson(res, 400, { message: 'Invalid JSON body' });
      student.name = data.name || student.name;
      student.course = data.course || student.course;
      sendJson(res, 200, student);
    });

  } else if (req.method === 'DELETE' && id !== null) {
    if (!student) return sendJson(res, 404, { message: 'Student not found' });
    students = students.filter((s) => s.id !== id);
    sendJson(res, 200, { message: 'Student deleted' });

  } else {
    sendJson(res, 405, { message: 'Method not allowed' });
  }
}

// every request goes: logger -> jsonHeader -> handleRoutes
const server = http.createServer((req, res) => {
  logger(req, res, () => {
    jsonHeader(req, res, () => {
      handleRoutes(req, res);
    });
  });
});

server.listen(3000, () => {
  console.log('API with middleware running at http://localhost:3000/api/students');
});
