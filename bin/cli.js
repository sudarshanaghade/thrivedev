#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const args = process.argv.slice(2);
if (args.length < 2 || args[0] !== 'install') {
  console.error('Usage: thrivedev install <plugin> [--force]');
  process.exit(1);
}

const plugin = args[1];
const force = args.includes('--force');
const allowed = ['genai-dev', 'fullstack-dev'];
if (!allowed.includes(plugin)) {
  console.error(`Unsupported plugin: ${plugin}`);
  console.error(`Supported plugins: ${allowed.join(', ')}`);
  process.exit(1);
}

const srcDir = path.join(__dirname, '..', 'plugins', `.claude-plugin-${plugin}`);
const destDir = path.join(process.cwd(), `.claude-plugin-${plugin}`);

if (!fs.existsSync(srcDir)) {
  console.error(`Plugin bundle not found in package: ${srcDir}`);
  process.exit(1);
}

if (fs.existsSync(destDir) && !force) {
  console.error(`Target directory already exists: ${destDir}`);
  console.error('Use --force to overwrite.');
  process.exit(1);
}

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    for (const item of fs.readdirSync(src)) {
      copyRecursive(path.join(src, item), path.join(dest, item));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

copyRecursive(srcDir, destDir);
console.log(`Installed ${plugin} to ${destDir}`);
