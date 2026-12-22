const fs = require('node:fs');
fs.mkdirSync('dist', { recursive: true });
for (const file of ['index.html', 'quote.js', 'schede']) {
  fs.cpSync(file, 'dist/' + file, { recursive: true });
}
