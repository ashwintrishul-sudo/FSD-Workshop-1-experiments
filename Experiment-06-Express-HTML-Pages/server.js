import express from 'express';
import { readFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicPath = path.join(__dirname, 'public');

// Function to serve HTML files
async function serveHTML(fileName, res) {
    try {
        const filePath = path.join(publicPath, fileName);
        const content = await readFile(filePath, 'utf8');

        res.status(200).type('html').send(content);
    } catch (error) {
        console.error('Error reading HTML file:', error.message);
        res.status(500).send('Internal Server Error');
    }
}

// Routes
app.get('/', (req, res) => {
    serveHTML('index.html', res);
});

app.get('/about', (req, res) => {
    serveHTML('about.html', res);
});

app.get('/contact', (req, res) => {
    serveHTML('contact.html', res);
});

// 404 handler
app.use((req, res) => {
    res.status(404).send('Page not found');
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});