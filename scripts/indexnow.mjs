// Tell IndexNow search engines (Bing, Yandex, Seznam…; Bing feeds ChatGPT search and
// Copilot) that pages changed. Run AFTER a deploy is live, so the key file resolves:
//   npm run indexnow                 every URL in the built sitemap
//   npm run indexnow -- /pricing /   just these paths
// The key is public by design: IndexNow verifies it at https://<host>/<key>.txt.
import { readFileSync, readdirSync } from 'node:fs';

const host = 'www.scottishenergyservices.co.uk';
const key = 'fae2041af7af24f8bc39da46d6a766f7';
const dist = new URL('../dist/', import.meta.url);

const paths = process.argv.slice(2);
const urlList = paths.length
  ? paths.map(path => `https://${host}${path === '/' ? '/' : path.replace(/\/$/, '')}`)
  : readdirSync(dist).filter(name => /^sitemap-\d+\.xml$/.test(name))
      .flatMap(name => [...readFileSync(new URL(name, dist), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]));

if (!urlList.length) {
  console.error('No URLs found. Run "npm run build" first, or pass paths.');
  process.exit(1);
}

const keyCheck = await fetch(`https://${host}/${key}.txt`);
if (!keyCheck.ok || (await keyCheck.text()).trim() !== key) {
  console.error(`Key file https://${host}/${key}.txt is not live yet. Deploy first, then run this again.`);
  process.exit(1);
}

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList })
});
// 200 = accepted, 202 = accepted pending key validation; anything else is a problem.
console.log(`IndexNow: ${response.status} ${response.statusText} for ${urlList.length} URL(s)`);
if (![200, 202].includes(response.status)) process.exit(1);
