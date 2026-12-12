import fs from 'node:fs';
import path from 'node:path';

const DATA_ROOT = path.resolve(process.cwd(), 'src/data');
const OUT_FILE = path.resolve(DATA_ROOT, 'markdown-bundle.json');

type MarkdownBundle = Record<string, Record<string, string>>;

function collectMarkdown(dir: string, bundle: MarkdownBundle) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectMarkdown(fullPath, bundle);
    } else if (entry.isFile() && entry.name.endsWith('.md')) {
      const relFolder = path.relative(process.cwd(), dir).split(path.sep).join('/');
      const slug = entry.name.slice(0, -3);
      if (!bundle[relFolder]) {
        bundle[relFolder] = {};
      }
      bundle[relFolder][slug] = fs.readFileSync(fullPath, 'utf8');
    }
  }
}

const bundle: MarkdownBundle = {};
collectMarkdown(DATA_ROOT, bundle);

const sortedBundle: MarkdownBundle = {};
for (const folder of Object.keys(bundle).sort()) {
  sortedBundle[folder] = {};
  for (const slug of Object.keys(bundle[folder]).sort()) {
    sortedBundle[folder][slug] = bundle[folder][slug];
  }
}

fs.writeFileSync(OUT_FILE, JSON.stringify(sortedBundle, null, 2) + '\n', 'utf8');
const totalFiles = Object.values(sortedBundle).reduce((acc, m) => acc + Object.keys(m).length, 0);
console.log(`Generated ${path.relative(process.cwd(), OUT_FILE)} with ${totalFiles} markdown files.`);
