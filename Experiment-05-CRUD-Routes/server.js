const http = require('http');

let students = [
    { id: 1, name: 'Aarav', age: 20 }
];

const server = http.createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');

    const url = new URL(req.url, 'http://localhost:3000');
    const path = url.pathname;
    const method = req.method;

    // GET: Fetch all students
    if (method === 'GET' && path === '/students') {
        res.writeHead(200);
        res.end(JSON.stringify(students));
    }

    // POST: Add a new student
    else if (method === 'POST' && path === '/students') {
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const data = JSON.parse(body);

                if (typeof data.name !== 'string' ||
                    !data.name.trim() ||
                    !Number.isInteger(data.age) ||
                    data.age <= 0) {
                    res.writeHead(400);
                    return res.end(JSON.stringify({
                        message: 'Invalid student data'
                    }));
                }

                const newStudent = {
                    id: Date.now(),
                    name: data.name.trim(),
                    age: data.age
                };

                students.push(newStudent);

                res.writeHead(201);
                res.end(JSON.stringify(newStudent));
            } catch {
                res.writeHead(400);
                res.end(JSON.stringify({
                    message: 'Invalid JSON'
                }));
            }
        });
    }

    // PUT: Update an existing student
    else if (method === 'PUT' && path.startsWith('/students/')) {
        const id = Number(path.split('/')[2]);
        let body = '';

        req.on('data', chunk => {
            body += chunk;
        });

        req.on('end', () => {
            try {
                const data = JSON.parse(body);
                const student = students.find(s => s.id === id);

                if (!student) {
                    res.writeHead(404);
                    return res.end(JSON.stringify({
                        message: 'Student not found'
                    }));
                }

                if (typeof data.name !== 'string' ||
                    !data.name.trim() ||
                    !Number.isInteger(data.age) ||
                    data.age <= 0) {
                    res.writeHead(400);
                    return res.end(JSON.stringify({
                        message: 'Invalid student data'
                    }));
                }

                student.name = data.name.trim();
                student.age = data.age;

                res.writeHead(200);
                res.end(JSON.stringify(student));
            } catch {
                res.writeHead(400);
                res.end(JSON.stringify({
                    message: 'Invalid JSON'
                }));
            }
        });
    }

    // DELETE: Remove a student
    else if (method === 'DELETE' && path.startsWith('/students/')) {
        const id = Number(path.split('/')[2]);
        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            res.writeHead(404);
            return res.end(JSON.stringify({
                message: 'Student not found'
            }));
        }

        const deletedStudent = students.splice(index, 1)[0];

        res.writeHead(200);
        res.end(JSON.stringify({
            message: 'Student deleted successfully',
            student: deletedStudent
        }));
    }

    // Unknown route
    else {
        res.writeHead(404);
        res.end(JSON.stringify({
            message: 'Route not found'
        }));
    }
});

server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});