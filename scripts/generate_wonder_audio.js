import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY || "sk_0af55b573c54fe31387443150c45624fed865ccc914cd486";
const VOICE_ID = "Xb7hH8MSUJpSbSDYk0k2";
const MODEL_ID = "eleven_multilingual_v2";

const AUDIO_DIR = path.join(__dirname, '../public/assets/audio');
const MAP_FILE = path.join(__dirname, '../src/utils/audioMap.js');

const WONDER_PHRASES = [
  {
    id: "wonder_hook_main",
    text: "Maya has a secret box of x stickers and receives 5 more. How can we count them without losing track?"
  },
  {
    id: "wonder_hook_reveal",
    text: "Awesome! The mystery quantity inside the box is x, plus 5 extra stickers. Together, we write the expression as x plus 5!"
  }
];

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
  console.log(`🚀 Synthesizing Wonder Phase Audio Narrations...`);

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

  for (const item of WONDER_PHRASES) {
    const filename = `${item.id}.mp3`;
    const relativePath = `/assets/audio/${filename}`;
    existingMap[item.id] = relativePath;
    existingMap[item.text] = relativePath;

    console.log(`Synthesizing "${item.id}"...`);
    await generateSpeech(item.text, filename);
  }

  const mapContent = `// Auto-generated audio map for ElevenLabs pre-generated narration mp3s
export const AUDIO_MAP = ${JSON.stringify(existingMap, null, 2)};
`;

  fs.writeFileSync(MAP_FILE, mapContent, 'utf8');
  console.log(`🎉 Wonder Phase audio generation complete!`);
}

run();
