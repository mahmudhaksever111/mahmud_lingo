import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const baseline = 'c3096a1';
const git = (...args) => execFileSync('git', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
let count;
try {
  const shallow = git('rev-parse', '--is-shallow-repository') === 'true';
  if (shallow) {
    try {
      git('merge-base', '--is-ancestor', baseline, 'HEAD');
    } catch {
      git('fetch', '--unshallow', 'origin');
    }
  }
  const commits = git('rev-list', '--first-parent', 'HEAD').split('\n');
  count = commits.findIndex(commit => commit.startsWith(baseline));
  if (count < 0) throw new Error('Version baseline missing');
} catch (error) {
  // Some deployment environments omit the Git checkout.
  const sha = process.env.VERCEL_GIT_COMMIT_SHA;
  if (!sha) throw error;
  const response = await fetch(`https://api.github.com/repos/mahmudhaksever111/mahmud_lingo/compare/${baseline}...${sha}`);
  if (!response.ok) throw new Error(`Version lookup failed (${response.status})`);
  count = (await response.json()).ahead_by;
}
if (!Number.isSafeInteger(count) || count < 0) throw new Error('Invalid version number');
const version = Math.max(1, count);
for (const file of ['index.html', 'netlify/index.html']) {
  const source = readFileSync(file, 'utf8');
  const marker = /(<span data-release-number>)\d+(<\/span>)/;
  if (!marker.test(source)) throw new Error(`Missing version footer in ${file}`);
  writeFileSync(file, source.replace(marker, (_, open, close) => open + version + close));
}
const worker = readFileSync('service-worker.js', 'utf8');
writeFileSync('service-worker.js', worker.replace(/^const cacheName = .*?;/, `const cacheName = 'mahmud-lingo-app-release-${version}';`));
console.log(`UygurLingo release ${version}`);
