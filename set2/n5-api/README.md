# N5 - Students API

Run: `npm start` (server at http://localhost:3000)

| Method | Endpoint | What it does |
|---|---|---|
| GET | /api/students | Returns all students |
| GET | /api/students/:id | Returns one student, or 404 if the id does not exist |
| POST | /api/students | Adds a new student from the JSON body, returns it with status 201 |
| PUT | /api/students/:id | Updates an existing student |
| DELETE | /api/students/:id | Removes a student |

Example POST body: `{ "name": "Dan Cruz", "course": "BSIT" }`
