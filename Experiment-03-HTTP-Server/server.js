
const http = require('http');

// Create an HTTP server
const server = http.createServer((req, res) => {

    // Set response status code
    res.statusCode = 200;

    // Set response headers
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('X-Workshop', 'FSD-Workshop-I');

    // Send response to client
    res.end('Hello World');
});

// Start server on port 3000
server.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
