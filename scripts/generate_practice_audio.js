import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';
import { generateQuestion } from '../src/utils/questionEngine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY || "sk_0af55b573c54fe31387443150c45624fed865ccc914cd486";
const VOICE_ID = "Xb7hH8MSUJpSbSDYk0k2";
const MODEL_ID = "eleven_multilingual_v2";

const AUDIO_DIR = path.join(__dirname, '../public/assets/audio');
const MAP_FILE = path.join(__dirname, '../src/utils/audioMap.js');

if (!fs.existsSync(AUDIO_DIR)) {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });
}

function cleanTextForTTS(text) {
  let cleaned = text;
  // Replace symbols for natural, proper pronunciation
  cleaned = cleaned.replace(/\$([0-9]+)/g, '$1 dollars');
  cleaned = cleaned.replace(/\b([0-9]+)([a-zA-Z])\b/g, '$1 $2');
  cleaned = cleaned.replace(/\s*\+\s*/g, ' plus ');
  cleaned = cleaned.replace(/\s*-\s*/g, ' minus ');
  cleaned = cleaned.replace(/\s*\/\s*/g, ' divided by ');
  cleaned = cleaned.replace(/\s*=\s*/g, ' equals ');
  cleaned = cleaned.replace(/\(([^)]+)\)/g, ' the quantity $1 ');
  return cleaned;
}

function generateSpeech(text, filename) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      text: text,
      model_id: MODEL_ID,
      voice_settings: {
        stability: 0.40,
        similarity_boost: 0.75,
        style: 0.50,
        use_speaker_boost: true
      }
    });

    const options = {
      hostname: 'api.elevenlabs.io',
      port: 443,
      path: `/v1/text-to-speech/${VOICE_ID}`,
      method: 'POST',
      headers: {
        'Accept': 'audio/mpeg',
        'Content-Type': 'application/json',
        'xi-api-key': ELEVENLABS_API_KEY,
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const filePath = path.join(AUDIO_DIR, filename);
    const fileStream = fs.createWriteStream(filePath);

    const req = https.request(options, (res) => {
      if (res.statusCode !== 200) {
        let errBody = '';
        res.on('data', (chunk) => errBody += chunk);
        res.on('end', () => {
          console.error(`❌ ElevenLabs API error (${res.statusCode}): ${errBody}`);
          reject(new Error(`API Error ${res.statusCode}: ${errBody}`));
        });
        return;
      }

      res.pipe(fileStream);

      fileStream.on('finish', () => {
        fileStream.close();
        console.log(`✅ Saved audio: ${filename}`);
        resolve();
      });
    });

    req.on('error', (err) => {
      fs.unlink(filePath, () => {});
      console.error(`❌ Network error generating ${filename}:`, err);
      reject(err);
    });

    req.write(postData);
    req.end();
  });
}

async function run() {
  console.log(`🚀 Generating audio narrations for 10 Worlds x 10 Questions (100 Questions total)...`);

  const fixedSeed = 2026;
  const audioMapEntries = {};

  // Read existing audioMap if available
  let existingMap = {};
  if (fs.existsSync(MAP_FILE)) {
    const content = fs.readFileSync(MAP_FILE, 'utf8');
    const match = content.match(/export const AUDIO_MAP = ({[\s\S]*});/);
    if (match) {
      try {
        existingMap = JSON.parse(match[1]);
      } catch (e) {}
    }
  }

  let successCount = 0;

  for (let w = 1; w <= 10; w++) {
    const worldId = `w${w}`;
    for (let q = 1; q <= 10; q++) {
      const phraseId = `${worldId}_q${q}`;
      const filename = `${phraseId}.mp3`;
      const relativePath = `/assets/audio/${filename}`;

      const questionObj = generateQuestion(worldId, q, fixedSeed);
      const textToSpeak = cleanTextForTTS(questionObj.stem);

      existingMap[phraseId] = relativePath;
      existingMap[questionObj.stem] = relativePath;

      console.log(`[${w}/10 W, ${q}/10 Q] Synthesizing "${phraseId}": "${textToSpeak.slice(0, 50)}..."`);

      try {
        await generateSpeech(textToSpeak, filename);
        successCount++;
        // 250ms rate limit delay
        await new Promise((r) => setTimeout(r, 250));
      } catch (err) {
        console.warn(`⚠️ Failed ${filename}:`, err.message);
      }
    }
  }

  const mapContent = `// Auto-generated audio map for ElevenLabs pre-generated narration mp3s
export const AUDIO_MAP = ${JSON.stringify(existingMap, null, 2)};
`;

  fs.writeFileSync(MAP_FILE, mapContent, 'utf8');
  console.log(`🎉 Audio generation complete! ${successCount}/100 audio files created and mapped to ${MAP_FILE}`);
}

run();
