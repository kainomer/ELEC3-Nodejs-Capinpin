# ELEC 3 - Node.js

- **Name:** Capinpin, Patricia R.
- **Section:** IV-BSIT-A
- **Course:** ELEC 3 - Node.js

## Activities

| Activity | Description | Folder |
|---|---|---|
| N1 | Project setup and package management with npm and package.json | [set1/n1-setup](set1/n1-setup) |
| N2 | Modular calculator using require() and module.exports | [set1/n2-calculator](set1/n2-calculator) |
| N3 | File manager that creates, reads, updates, deletes and lists files using fs and path | [set1/n3-file-manager](set1/n3-file-manager) |
| N4 | Basic HTTP server (Set 2) | [set2/n4-server](set2/n4-server) |
| N5 | REST-style API (Set 2) | [set2/n5-api](set2/n5-api) |
| N6 | Middleware and API testing (Set 2) | [set2/n6-middleware](set2/n6-middleware) |

## How to run

```
cd set1/n1-setup
npm install
npm start
```

```
cd set1/n2-calculator
node index.js add 12 8
```

```
cd set1/n3-file-manager
node index.js create notes.txt "Hello"
node index.js list
```

## Screenshots

### N1 - Project Setup
![N1 npm start](set1/n1-setup/screenshots/npm_start.png)

### N2 - Modular Calculator
![N2 operations](set1/n2-calculator/screenshots/operations.png)

### N3 - File Manager
![N3 list](set1/n3-file-manager/screenshots/list.png)

---

## Set 2

### N4 - Basic HTTP Server
**Folder:** `set2/n4-server`

How to run: `cd set2/n4-server` then `node server.js`, then open http://localhost:8000

Routes: `/`, `/about`, `/contact`, and any other URL shows 404.

![Home](set2/n4-server/screenshots/home.png)
![About](set2/n4-server/screenshots/about.png)
![Contact](set2/n4-server/screenshots/contact.png)
![404](set2/n4-server/screenshots/404.png)

### N5 - REST-style API (students)
**Folder:** `set2/n5-api`

How to run: `cd set2/n5-api` then `node server.js` (port 3000)

| Method | URL | Description |
|---|---|---|
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get one student |
| POST | /api/students | Add a student (201) |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |

![GET all](set2/n5-api/screenshots/get_all.png)
![Not found](set2/n5-api/screenshots/get_not_found.png)

### N6 - Middleware
**Folder:** `set2/n6-middleware`

How to run: `cd set2/n6-middleware` then `node server.js` (port 3000)

Middleware chain: `logger` → `jsonHeader` → `handleRoutes`. Tested using Thunder Client in VS Code.

![GET all](set2/n6-middleware/screenshots/get_all.png)
![GET one](set2/n6-middleware/screenshots/get_one.png)
![POST](set2/n6-middleware/screenshots/post.png)
![PUT](set2/n6-middleware/screenshots/put.png)
![DELETE](set2/n6-middleware/screenshots/delete.png)
![Logger output](set2/n6-middleware/screenshots/logger.png)

Written explanation: `set2/n6-middleware/N6_answers.docx`