import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { generateQuestion } from '../src/utils/questionEngine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ELEVENLABS_API_KEY = 'sk_0af55b573c54fe31387443150c45624fed865ccc914cd486';
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const DETERMINISTIC_PRACTICE_SEED = 2026;

const outputDir = path.join(__dirname, '../public/assets/audio');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const worlds = ['w1', 'w2', 'w3', 'w4', 'w5', 'w6', 'w7', 'w8', 'w9', 'w10'];

async function generateAudio(text, filename) {
  const filePath = path.join(outputDir, filename);

  // Clean text for speech
  const cleanText = text
    .replace(/−/g, ' minus ')
    .replace(/\+/g, ' plus ')
    .replace(/×/g, ' times ')
    .replace(/\//g, ' divided by ')
    .replace(/=/g, ' equals ');

  console.log(`Generating ElevenLabs audio for: [${filename}] -> "${cleanText}"`);

  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'xi-api-key': ELEVENLABS_API_KEY
    },
    body: JSON.stringify({
      text: cleanText,
      model_id: 'eleven_turbo_v2_5',
      voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75
      }
    })
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`ElevenLabs API failed (${response.status}): ${errText}`);
  }

  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  fs.writeFileSync(filePath, buffer);
  console.log(`Successfully saved: ${filename} (${buffer.length} bytes)`);
}

async function run() {
  console.log('Starting ElevenLabs Practice Phase Batch Audio Generation...');
  let total = 0;
  let successCount = 0;

  for (const worldId of worlds) {
    for (let qIndex = 1; qIndex <= 10; qIndex++) {
      total++;
      const filename = `${worldId}_q${qIndex}.mp3`;
      try {
        const q = generateQuestion(worldId, qIndex, DETERMINISTIC_PRACTICE_SEED);
        if (q && q.stem) {
          await generateAudio(q.stem, filename);
          successCount++;
          // Small delay to avoid rate limits
          await new Promise(r => setTimeout(r, 250));
        }
      } catch (err) {
        console.error(`Failed to generate ${filename}:`, err.message);
      }
    }
  }

  console.log(`Batch Generation Complete: ${successCount}/${total} generated successfully.`);
}

run();
