const fs = require('fs');
const content = fs.readFileSync('components/dictionaryData.ts', 'utf8');
const regex = /^\s*'([a-zA-Z]+)':\s*\{/gm;
let match;
const keys = new Set();
const duplicates = [];

while ((match = regex.exec(content)) !== null) {
  const key = match[1];
  if (keys.has(key)) {
    duplicates.push(key);
  } else {
    keys.add(key);
  }
}

console.log('Duplicates found:', duplicates);
