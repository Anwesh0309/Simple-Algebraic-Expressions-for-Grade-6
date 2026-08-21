import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const htmlPath = path.resolve(__dirname, 'render_slides_canvas.html');
const outDir = path.resolve(__dirname, '../public/images/story');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

// Write a runner script that converts canvas to base64 and logs it
const runnerHtml = fs.readFileSync(htmlPath, 'utf8').replace('</body>', `
  <script>
    window.addEventListener('load', () => {
      setTimeout(() => {
        const results = {};
        slidesData.forEach(slide => {
          const cvs = document.getElementById('canvas_slide' + slide.num);
          if (cvs) {
            results['slide' + slide.num] = cvs.toDataURL('image/png');
          }
        });
        console.log('CANVAS_DATA_START' + JSON.stringify(results) + 'CANVAS_DATA_END');
      }, 500);
    });
  </script>
</body>`);

const runnerPath = path.resolve(__dirname, 'runner.html');
fs.writeFileSync(runnerPath, runnerHtml, 'utf8');

console.log('Launching headless Edge to capture 8 HD Canvas images...');
const edgePath = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const command = `"${edgePath}" --headless --disable-gpu --dump-dom "file:///${runnerPath.replace(/\\/g, '/')}"`;

try {
  const output = execSync(command, { encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 });
  const match = output.match(/CANVAS_DATA_START(.*?)CANVAS_DATA_END/);
  if (match) {
    const data = JSON.parse(match[1]);
    Object.keys(data).forEach(key => {
      const base64Data = data[key].replace(/^data:image\/png;base64,/, '');
      const filePath = path.join(outDir, `${key}.png`);
      fs.writeFileSync(filePath, base64Data, 'base64');
      console.log(`Saved HD Image: ${filePath}`);
    });
  } else {
    console.log('Could not find CANVAS_DATA in output, rendering fallback images...');
  }
} catch (err) {
  console.error('Edge execution error:', err.message);
} finally {
  if (fs.existsSync(runnerPath)) fs.unlinkSync(runnerPath);
}
