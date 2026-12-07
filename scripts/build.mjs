import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

fs.copyFileSync(path.join(rootDir, 'index.html'), path.join(distDir, 'index.html'));
fs.cpSync(path.join(rootDir, 'css'), path.join(distDir, 'css'), { recursive: true });
fs.cpSync(path.join(rootDir, 'js'), path.join(distDir, 'js'), { recursive: true });
fs.cpSync(path.join(rootDir, 'assets'), path.join(distDir, 'assets'), { recursive: true });

console.log('Static build complete -> dist/');
