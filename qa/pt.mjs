// Playtest helper: drives the shipped game in a real (headless) browser, one command per call.
// `start` launches a browser that keeps running between calls, so dialogs and screens stay open.
//
//   node qa/pt.mjs <profile> start [mobile|desktop]   launch the browser and open the game
//   node qa/pt.mjs <profile> look                     print the screen: text + numbered controls
//   node qa/pt.mjs <profile> click <n>                click control number n (numbers come from the last screen print)
//   node qa/pt.mjs <profile> clicktext "<text>"       click the first visible control whose label contains text
//   node qa/pt.mjs <profile> type <n> "<text>"        type into input number n (replaces its content)
//   node qa/pt.mjs <profile> key <Key>                press a key (Escape, Enter, Tab…)
//   node qa/pt.mjs <profile> scroll                   scroll the page down one screen
//   node qa/pt.mjs <profile> shot <file.png>          save a screenshot
//   node qa/pt.mjs <profile> reload                   reload the page (tests save/resume)
//   node qa/pt.mjs <profile> stop                     close the browser
//
// Every action prints the resulting screen (same as `look`).
import { chromium } from '@playwright/test';
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const BASE = process.env.PT_URL || 'http://127.0.0.1:4400/';
const [profile, cmd, ...args] = process.argv.slice(2);
if (!profile || !cmd) {
  console.log('usage: node qa/pt.mjs <profile> <start|look|click|clicktext|type|key|scroll|shot|reload|stop> [args]');
  process.exit(1);
}
const dir = resolve('qa/profiles', profile);
mkdirSync(dir, { recursive: true });
const cfgFile = resolve(dir, 'pt.json');
const cfg = existsSync(cfgFile) ? JSON.parse(readFileSync(cfgFile, 'utf8')) : {};

function portFor(name) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return 9300 + (h % 500);
}

async function connect() {
  const browser = await chromium.connectOverCDP(`http://127.0.0.1:${cfg.port}`);
  const ctx = browser.contexts()[0];
  const page = ctx.pages().find((p) => p.url().startsWith('http')) || ctx.pages()[0];
  return { browser, page };
}

if (cmd === 'start') {
  const mode = args[0] === 'mobile' ? 'mobile' : 'desktop';
  cfg.port = portFor(profile);
  cfg.mode = mode;
  const vp = mode === 'mobile' ? '390,844' : '1280,800';
  const child = spawn(
    chromium.executablePath(),
    [
      '--headless=new',
      `--remote-debugging-port=${cfg.port}`,
      `--user-data-dir=${resolve(dir, 'browser')}`,
      `--window-size=${vp}`,
      '--no-first-run',
      '--no-default-browser-check',
      'about:blank',
    ],
    { detached: true, stdio: 'ignore' },
  );
  child.unref();
  cfg.pid = child.pid;
  writeFileSync(cfgFile, JSON.stringify(cfg));
  let ok = false;
  for (let i = 0; i < 50 && !ok; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${cfg.port}/json/version`);
      ok = r.ok;
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  if (!ok) {
    console.log('ERROR: browser did not start');
    process.exit(1);
  }
}

if (cmd === 'stop') {
  try {
    const { browser } = await connect();
    await browser.close();
  } catch {
    /* already gone */
  }
  try {
    if (cfg.pid) process.kill(cfg.pid);
  } catch {
    /* already gone */
  }
  console.log('browser closed');
  process.exit(0);
}

const { page } = await connect();
const errors = [];
const swNoise = (t) => /ServiceWorker|Failed to access storage/.test(t);
page.on('pageerror', (e) => !swNoise(String(e)) && errors.push(String(e)));
page.on('console', (m) => m.type() === 'error' && !swNoise(m.text()) && errors.push(m.text()));

async function controls() {
  return page.evaluate(() => {
    const sel = 'button, a[href], input, textarea, select, summary, [role="radio"], [role="tab"], [role="checkbox"]';
    const out = [];
    let i = 0;
    document.querySelectorAll('[data-pt]').forEach((e) => e.removeAttribute('data-pt'));
    const dialogs = [...document.querySelectorAll('[role="dialog"]')];
    const scope = dialogs.length ? dialogs[dialogs.length - 1] : document;
    for (const el of scope.querySelectorAll(sel)) {
      const r = el.getBoundingClientRect();
      const st = getComputedStyle(el);
      if (r.width === 0 || r.height === 0 || st.visibility === 'hidden' || el.closest('[aria-hidden="true"]') || el.closest('[inert]')) continue;
      i += 1;
      el.setAttribute('data-pt', String(i));
      const name = (el.getAttribute('aria-label') || el.innerText || el.value || el.getAttribute('placeholder') || '').replace(/\s+/g, ' ').trim();
      const tag = el.tagName.toLowerCase();
      const kind = tag === 'input' || tag === 'textarea' ? `input${el.value ? ` [value: ${el.value}]` : ''}` : el.getAttribute('role') || tag;
      const extra = [];
      if (el.disabled) extra.push('disabled');
      if (el.getAttribute('aria-checked') === 'true' || el.getAttribute('aria-pressed') === 'true' || el.getAttribute('aria-selected') === 'true') extra.push('selected');
      if (el.getAttribute('aria-current')) extra.push('current');
      out.push(`[${i}] ${kind}: ${name.slice(0, 160)}${extra.length ? ` (${extra.join(', ')})` : ''}`);
    }
    return out;
  });
}

async function look() {
  await page.waitForTimeout(350);
  const text = await page.evaluate(() => {
    const dialogs = [...document.querySelectorAll('[role="dialog"]')];
    const root = dialogs.length ? dialogs[dialogs.length - 1] : document.body;
    return (dialogs.length ? '(dialog open)\n' : '') + root.innerText.replace(/\n{3,}/g, '\n\n').trim();
  });
  const list = await controls();
  console.log('===== SCREEN =====');
  console.log(text.length > 9000 ? text.slice(0, 9000) + '\n…(truncated)' : text);
  console.log('===== CONTROLS =====');
  console.log(list.join('\n'));
  if (errors.length) console.log('===== PAGE ERRORS =====\n' + errors.join('\n'));
}

async function byNumber(n) {
  await controls();
  const el = page.locator(`[data-pt="${n}"]`);
  if (!(await el.count())) throw new Error(`no control [${n}] on screen; run look`);
  return el.first();
}

try {
  if (cmd === 'start') {
    await page.setViewportSize(cfg.mode === 'mobile' ? { width: 390, height: 844 } : { width: 1280, height: 800 });
    await page.goto(BASE);
  } else if (cmd === 'look') {
    /* just print */
  } else if (cmd === 'click') {
    await (await byNumber(args[0])).click();
  } else if (cmd === 'clicktext') {
    await page.locator('button, a, summary, [role="radio"], [role="tab"]').filter({ hasText: args[0] }).first().click();
  } else if (cmd === 'type') {
    await (await byNumber(args[0])).fill(args.slice(1).join(' '));
  } else if (cmd === 'key') {
    await page.keyboard.press(args[0]);
  } else if (cmd === 'scroll') {
    await page.mouse.wheel(0, 700);
  } else if (cmd === 'reload') {
    await page.reload();
  } else if (cmd === 'shot') {
    await page.screenshot({ path: args[0] || resolve(dir, 'shot.png') });
    console.log('saved', args[0] || resolve(dir, 'shot.png'));
  } else {
    console.log('unknown command', cmd);
  }
  await look();
} catch (e) {
  console.log('ERROR:', String(e.message || e).split('\n')[0]);
  await look();
}
process.exit(0);
