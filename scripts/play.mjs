// One command to play: builds the game, serves it on your local network and prints the URLs.
// Usage: npm run play   (then open the printed URL on a phone/tablet on the same Wi-Fi)
import { spawn } from 'node:child_process';
import { networkInterfaces } from 'node:os';

const PORT = Number(process.env.PORT || 4173);
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx';

function run(args) {
  return new Promise((ok, fail) => {
    const p = spawn(npx, args, { stdio: 'inherit', shell: process.platform === 'win32' });
    p.on('exit', (code) => (code === 0 ? ok() : fail(new Error(`${args.join(' ')} exited with ${code}`))));
  });
}

function lanAddresses() {
  const out = [];
  for (const list of Object.values(networkInterfaces())) {
    for (const a of list || []) if (a.family === 'IPv4' && !a.internal) out.push(a.address);
  }
  return out;
}

console.log('\nBuilding Whodunit for Two…\n');
await run(['vite', 'build', '--logLevel', 'warn']);

const urls = [`http://localhost:${PORT}/`, ...lanAddresses().map((ip) => `http://${ip}:${PORT}/`)];
console.log('\n  Whodunit for Two is ready. Open one of these:\n');
for (const u of urls) console.log('   ' + u);
console.log('\n  (Phones/tablets must be on the same Wi-Fi. Press Ctrl+C to stop.)\n');

await run(['vite', 'preview', '--host', '0.0.0.0', '--port', String(PORT), '--strictPort', '--logLevel', 'warn']);
