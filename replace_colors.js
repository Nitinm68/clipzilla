import fs from 'fs';
import path from 'path';

const componentsDir = path.join(process.cwd(), 'src', 'components');

function replaceColorsInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // Replace text-white with text-text
  content = content.replace(/text-white/g, 'text-text');
  
  // Replace border-white/X with border-border (or border-text/X)
  // Let's replace border-white/5, border-white/10, etc with border-border
  content = content.replace(/border-white\/\d+/g, 'border-border');
  
  // Replace bg-white/X with bg-text/X (except inside linear gradients which don't use Tailwind classes)
  // Tailwind bg-white/20 -> bg-text/20
  content = content.replace(/bg-white\/(5|10|20|30)/g, 'bg-text/$1');

  fs.writeFileSync(filePath, content, 'utf-8');
}

function traverseDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      traverseDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx')) {
      replaceColorsInFile(fullPath);
    }
  }
}

traverseDirectory(componentsDir);
console.log('Color replacement complete.');
