import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ELEVENLABS_API_KEY = 'sk_0af55b573c54fe31387443150c45624fed865ccc914cd486';
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const outputDir = path.join(__dirname, '../public/assets/audio');

const wonderAudioList = [
  {
    id: 'wonder_hook_1.mp3',
    text: "Welcome to Substitution City! Ready to crack the code of mysterious gadgets with Mika and Byte?"
  },
  {
    id: 'wonder_hook_main.mp3',
    text: "A gadget vending machine charges 5 energy coins for each power cell n. The cost formula is C equals 5n. Byte needs 8 power cells for the workshop. How many coins will Byte pay?"
  },
  {
    id: 'wonder_hook_reveal.mp3',
    text: "When n equals 8, C equals 5 times 8, which is 40 coins! You just substituted a number into a formula!"
  }
];

async function generateWonderAudio() {
  for (const item of wonderAudioList) {
    const filePath = path.join(outputDir, item.id);
    console.log(`Generating ElevenLabs audio for Wonder Phase: ${item.id}`);

    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'xi-api-key': ELEVENLABS_API_KEY
      },
      body: JSON.stringify({
        text: item.text,
        model_id: 'eleven_turbo_v2_5',
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.75
        }
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error(`Failed to generate ${item.id}:`, errText);
      continue;
    }

    const arrayBuffer = await response.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    fs.writeFileSync(filePath, buffer);
    console.log(`Successfully saved ${item.id} (${buffer.length} bytes)`);
  }
}

generateWonderAudio();
