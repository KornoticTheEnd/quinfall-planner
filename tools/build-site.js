/* Run this before every upload: it also stamps the version into index.html.
   Makes the public version in docs/, which GitHub Pages serves: only what the page needs, shortened.
   node tools/build-site.js   (needs internet the first time, to fetch esbuild) */
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const root = path.join(__dirname, '..'), out = path.join(root, 'docs'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(root, 'fonts'), path.join(out, 'fonts'), { recursive: true });
global.window = { QUINFALL_DATA: {} };
/* A version made from the files themselves. Browsers then fetch changed files instead of reusing old ones, and open pages can see that they are out of date. */
const bare = read('index.html').replace(/\?v=[0-9a-f]+/g, '').replace(/(name="version" content=")[^"]*/, '$1'), assets = [...bare.matchAll(/(?:src|href)="([^":]+\.(?:js|css))"/g)].map(m => m[1]);
const version = require('crypto').createHash('sha1').update(bare + assets.map(read).join('\n')).digest('hex').slice(0, 8);
const stamp = t => t.replace(/((?:src|href)="[^":]+\.(?:js|css))"/g, `$1?v=${version}"`).replace(/(name="version" content=")[^"]*/, `$1${version}`);
fs.writeFileSync(path.join(root, 'index.html'), stamp(bare));
fs.writeFileSync(path.join(root, 'version.txt'), version);
fs.writeFileSync(path.join(out, 'version.txt'), version);
const html = bare;
for (const m of html.matchAll(/src="(data\/[^"]+)"/g)) require(path.join(root, m[1]));
const data = JSON.stringify(window.QUINFALL_DATA);
const files = { 'data.js': `window.QUINFALL_DATA=${data};`, 'app.js': read('engine.js') + '\n' + read('optimize.js') + '\n' + read('app.js'), 'style.css': read('style.css') };
for (const [name, text] of Object.entries(files)) {
  fs.writeFileSync(path.join(out, name), text);
  if (name !== 'data.js') execFileSync('npx', ['--yes', 'esbuild@0.28.2', path.join(out, name), '--minify', '--allow-overwrite', '--log-level=warning', '--outfile=' + path.join(out, name)], { stdio: 'inherit', shell: process.platform === 'win32' });
}
fs.writeFileSync(path.join(out, 'index.html'), stamp(html.replace(/<script>window[\s\S]*<script src="app\.js"><\/script>/, '<script src="data.js"></script>\n<script src="app.js"></script>')));
fs.writeFileSync(path.join(out, '.nojekyll'), '');
console.log(fs.readdirSync(out).map(f => `${f} ${Math.round(fs.statSync(path.join(out, f)).size / 1024)} KB`).join(', '));
