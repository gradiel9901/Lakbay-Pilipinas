const fs = require('fs');
let content = fs.readFileSync('index.html', 'utf8');
// Fix the specific error: type: "Hotel", , distance: -> type: "Hotel", distance:
const fixedContent = content.replace(/type:\s*\"(.*?)\",\s*,/g, 'type: "$1",');
fs.writeFileSync('index.html', fixedContent);
console.log('Data fixed.');
