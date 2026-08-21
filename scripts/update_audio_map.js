import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const audioMapPath = path.join(__dirname, '../src/utils/audioMap.js');
let content = fs.readFileSync(audioMapPath, 'utf8');

const practiceEntries = [];
for (let w = 1; w <= 10; w++) {
  for (let q = 1; q <= 10; q++) {
    const key = `w${w}_q${q}`;
    practiceEntries.push(`  "${key}": "/assets/audio/${key}.mp3"`);
  }
}

const entriesStr = practiceEntries.join(',\n');
const insertIndex = content.lastIndexOf('};');

if (insertIndex !== -1) {
  const newContent = content.slice(0, insertIndex) + ',\n  // ElevenLabs Practice Questions (Voice ID: Xb7hH8MSUJpSbSDYk0k2)\n' + entriesStr + '\n' + content.slice(insertIndex);
  fs.writeFileSync(audioMapPath, newContent, 'utf8');
  console.log('Successfully updated audioMap.js with 100 practice question audio paths!');
}
