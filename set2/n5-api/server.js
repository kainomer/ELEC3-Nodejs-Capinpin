// Name: Capinpin, Patricia R.
// Section: IV-BSIT-A
// Activity: N5 - REST-style API (students)
// Date: November 30, 2026

const http = require('http');

// data is kept in an array (no database)
let students = [
  { id: 1, name: 'Ana Reyes', course: 'BSIT' },
  { id: 2, name: 'Ben Santos', course: 'BSIT' },
  { id: 3, name: 'Carla Lim', course: 'BSIT' }
];
let nextId = 4;

// helper: send a JSON response
function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

// helper: read the JSON body sent by the client
function readBody(req, callback) {
  let body = '';
  req.on('data', (chunk) => {
    body += chunk.toString();
  });
  req.on('end', () => {
    try {
      callback(JSON.parse(body));
    } catch (error) {
      callback(null);   // body was not valid JSON
    }
  });
}

const server = http.createServer((req, res) => {
  // '/api/students/2' becomes ['', 'api', 'students', '2']
  const parts = req.url.split('/');

  if (parts[1] !== 'api' || parts[2] !== 'students') {
    return sendJson(res, 404, { message: 'Route not found' });
  }

  const id = parts[3] ? Number(parts[3]) : null;
  const student = students.find((s) => s.id === id);

  if (req.method === 'GET' && id === null) {
    sendJson(res, 200, students);                                  // GET all

  } else if (req.method === 'GET') {                               // GET one
    if (!student) return sendJson(res, 404, { message: 'Student not found' });
    sendJson(res, 200, student);

  } else if (req.method === 'POST' && id === null) {               // POST add
    readBody(req, (data) => {
      if (!data || !data.name) {
        return sendJson(res, 400, { message: 'name is required' });
      }
      const newStudent = { id: nextId++, name: data.name, course: data.course || 'BSIT' };
      students.push(newStudent);
      sendJson(res, 201, newStudent);
    });

  } else if (req.method === 'PUT' && id !== null) {                // PUT update
    if (!student) return sendJson(res, 404, { message: 'Student not found' });
    readBody(req, (data) => {
      if (!data) return sendJson(res, 400, { message: 'Invalid JSON body' });
      student.name = data.name || student.name;
      student.course = data.course || student.course;
      sendJson(res, 200, student);
    });

  } else if (req.method === 'DELETE' && id !== null) {             // DELETE
    if (!student) return sendJson(res, 404, { message: 'Student not found' });
    students = students.filter((s) => s.id !== id);
    sendJson(res, 200, { message: 'Student deleted' });

  } else {
    sendJson(res, 405, { message: 'Method not allowed' });
  }
});

server.listen(3000, () => {
  console.log('API running at http://localhost:3000/api/students');
});
