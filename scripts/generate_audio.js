import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';
import { NARRATION_PHRASES } from '../src/content/narrationPhrases.js';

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

function generateSpeech(text, filename) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify({
      text: text,
      model_id: MODEL_ID,
      voice_settings: {
        stability: 0.35,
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
  console.log(`🚀 Starting ElevenLabs audio pre-generation for ${NARRATION_PHRASES.length} phrases...`);
  const audioMap = {};

  for (let i = 0; i < NARRATION_PHRASES.length; i++) {
    const phrase = NARRATION_PHRASES[i];
    const filename = `${phrase.id}.mp3`;
    const relativePath = `/assets/audio/${filename}`;
    audioMap[phrase.id] = relativePath;
    audioMap[phrase.text] = relativePath;

    console.log(`[${i + 1}/${NARRATION_PHRASES.length}] Synthesizing "${phrase.id}"...`);
    try {
      await generateSpeech(phrase.text, filename);
      // Wait 300ms between calls to avoid hitting rate limits
      await new Promise((r) => setTimeout(r, 300));
    } catch (err) {
      console.warn(`⚠️ Failed to generate ${filename}, skipping...`, err.message);
    }
  }

  const mapContent = `// Auto-generated audio map for ElevenLabs pre-generated narration mp3s
export const AUDIO_MAP = ${JSON.stringify(audioMap, null, 2)};
`;

  fs.writeFileSync(MAP_FILE, mapContent, 'utf8');
  console.log(`🎉 Audio pre-generation complete! Updated ${MAP_FILE}`);
}

run();
