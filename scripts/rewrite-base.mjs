import fs from 'node:fs';
import path from 'node:path';

const rawBase = (process.env.SITE_BASE || '/').replace(/\/+$/, '');
if (!rawBase || rawBase === '/') {
  process.exit(0);
}

const distDir = path.resolve('dist');
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.name.endsWith('.html')) {
      let html = fs.readFileSync(full, 'utf8');
      const updated = html
        .replaceAll('src="/images/', `src="${rawBase}/images/`)
        .replaceAll('srcset="/images/', `srcset="${rawBase}/images/`)
        .replaceAll(', /images/', `, ${rawBase}/images/`);
      if (updated !== html) {
        fs.writeFileSync(full, updated, 'utf8');
      }
    }
  }
}
walk(distDir);
console.log(`[rewrite-base] Applied base "${rawBase}" to Markdown media paths.`);
