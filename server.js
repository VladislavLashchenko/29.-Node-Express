const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000;
const dist = path.join(__dirname, 'dist');
const quotesFile = path.join(__dirname, 'Цитати.txt');

// Функція для зчитування та вибору випадкової цитати
function getRandomQuote(callback) {
  fs.readFile(quotesFile, 'utf-8', (err, data) => {
    if (err) return callback(err, null);

    const quotes = data
      .split(/\r?\n\r?\n/)
      .map(q => q.trim())
      .filter(Boolean);

    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    callback(null, randomQuote);
  });
}

const server = http.createServer((req, res) => {
  if (req.url === '/index.html' || req.url === '/') {
    sendFile(res, path.join(dist, 'index.html'), 'text/html');
  } else if (req.url === '/style.css') {
    sendFile(res, path.join(dist, 'style.css'), 'text/css');
  } else if (req.url === '/script.js') {
    sendFile(res, path.join(dist, 'script.js'), 'application/javascript');
  } else if (req.url === '/quote') {
    getRandomQuote((err, quote) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Error reading quotes');
      } else {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end(quote);
      }
    });
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('404 Not Found');
  }
});

function sendFile(res, filePath, contentType) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('500 Server Error');
    } else {
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(data);
    }
  });
}

server.listen(port, () => {
  console.log(`Server running at http://localhost:${port}/index.html`);
});