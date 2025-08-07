const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'Цитати.txt');
const content = fs.readFileSync(filePath, 'utf-8');

const quotes = content.split(/\r?\n\r?\n/).map(q => q.trim()).filter(Boolean);
const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

console.log(" ЦИТАТА :", randomQuote);