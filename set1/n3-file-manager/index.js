// Name: Capinpin, Patricia R.
// Section: IV-BSIT -A
// Activity: N3 - File Manager with fs and path
// Date: November 18, 2026

const fs = require('fs');
const path = require('path');

// every file is saved in the "files" folder
const folder = path.join(__dirname, 'files');
if (!fs.existsSync(folder)) {
  fs.mkdirSync(folder);
}

// node index.js create notes.txt "Hello"
const command = process.argv[2];
const fileName = process.argv[3];
const text = process.argv.slice(4).join(' ');

console.log('Run by: Capinpin, Patricia R.');

if (command === 'list') {
  const names = fs.readdirSync(folder);
  if (names.length === 0) {
    console.log('The files folder is empty.');
  }
  for (const name of names) {
    const fullPath = path.join(folder, name);
    console.log('Full path:', fullPath);
    console.log('File name:', path.basename(fullPath));
    console.log('Extension:', path.extname(fullPath));
    console.log('Contents :', fs.readFileSync(fullPath, 'utf8'));
    console.log('---');
  }
} else if (!command || !fileName) {
  console.log('Usage: node index.js <create|read|update|delete> <filename> [text]');
  console.log('       node index.js list');
} else {
  const filePath = path.join(folder, fileName);

  if (command === 'create') {
    fs.writeFileSync(filePath, text);
    console.log('Created', fileName);
  } else if (command === 'read') {
    if (!fs.existsSync(filePath)) {
      console.log('Error: file not found.');
    } else {
      console.log(fs.readFileSync(filePath, 'utf8'));
    }
  } else if (command === 'update') {
    if (!fs.existsSync(filePath)) {
      console.log('Error: file not found.');
    } else {
      fs.appendFileSync(filePath, '\n' + text);   // append = add to the end
      console.log('Updated', fileName);
    }
  } else if (command === 'delete') {
    if (!fs.existsSync(filePath)) {
      console.log('Error: file not found.');
    } else {
      fs.unlinkSync(filePath);
      console.log('Deleted', fileName);
    }
  } else {
    console.log('Unknown command.');
  }
}
