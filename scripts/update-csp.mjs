import { readFile, writeFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

// Astro emits inline island bootstrap code. Hash built code instead of allowing
// arbitrary inline scripts; the report-only policy is regenerated on each build.
async function files(path) {
  const entries = await readdir(path, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? files(join(path, entry.name)) : join(path, entry.name)))).flat();
}
const hashes = new Set();
for (const file of (await files('dist')).filter(file => file.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  for (const [, attributes, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    // Data blocks (JSON-LD and other non-JS types) never execute, so script-src does not
    // apply; hashing them made the header grow with every page (20 KB at 360 pages).
    const type = attributes.match(/\btype\s*=\s*["']?([^"'\s>]+)/i)?.[1]?.toLowerCase();
    const executable = !type || type === 'module' || /^(text|application)\/(java|ecma)script$/.test(type);
    if (executable && !/\bsrc\s*=/.test(attributes) && code.trim()) hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
  }
}
const config = JSON.parse(await readFile('vercel.json', 'utf8'));
const policy = config.headers[0].headers.find(header => header.key === 'Content-Security-Policy-Report-Only');
// GA4 sends measurement to regional google-analytics.com endpoints after consent.
for (const directive of ['img-src', 'connect-src']) {
  policy.value = policy.value.replace(new RegExp(`${directive} ([^;]+)`), (_, sources) => `${directive} ${sources.includes('https://*.google-analytics.com') ? sources : `${sources} https://*.google-analytics.com`}`);
}
policy.value = policy.value.replace(/script-src [^;]+/, `script-src 'self' ${[...hashes].sort().join(' ')} https://challenges.cloudflare.com https://www.googletagmanager.com https://*.google.com https://*.googleadservices.com https://*.doubleclick.net`);
await writeFile('vercel.json', `${JSON.stringify(config, null, 2)}\n`);
console.log(`CSP report-only: ${hashes.size} inline script hashes generated.`);
