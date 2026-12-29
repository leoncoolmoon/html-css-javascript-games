#!/usr/bin/env node
// Builds precache-manifest.js: the full list of files the service worker stores
// for offline play. Also validates that the homepage, README and game metadata
// all agree on the number of games.
//
// Usage: node tools/build-precache.mjs
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const MANIFEST_PATH = path.join(ROOT, 'precache-manifest.js');
const ROOT_ASSETS = [
    'index.html',
    'path.js',
    'manifest.json',
    'ctrl.js',
    'share.js',
    'icon.svg',
    'icon-192.png',
    'icon-512.png',
    'icon-maskable-512.png',
];
const CATEGORIES = new Set(['Arcade', 'Puzzle', 'Logic', 'Spelling', 'Board', 'Typing']);
const errors = [];

const read = (rel) => readFileSync(path.join(ROOT, rel), 'utf8');
const sorted = (items) => [...items].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));

function walk(dir, prefix = '') {
    const out = [];
    for (const entry of readdirSync(path.join(dir, prefix), { withFileTypes: true })) {
        if (entry.name.startsWith('.')) continue;
        const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
        if (entry.isDirectory()) out.push(...walk(dir, rel));
        else if (entry.isFile()) out.push(rel);
    }
    return out;
}

// 1. Folders, path.js and per-game README metadata must agree.
const gameDirs = sorted(
    readdirSync(ROOT, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && /^\d+-/.test(entry.name))
        .map((entry) => entry.name),
);
const gameCount = gameDirs.length;

const declared = [...read('path.js').matchAll(/path:\s*["']([^"']+)["']\s*,\s*category:\s*["']([^"']+)["']/g)]
    .map((match) => ({ path: match[1], category: match[2] }));
if (declared.length !== gameCount) {
    errors.push(`path.js has ${declared.length} games, but ${gameCount} game folders exist`);
}
const seenNums = new Set();
for (const dir of gameDirs) {
    const entry = declared.find((item) => item.path === `${dir}/`);
    if (!entry) errors.push(`path.js: missing entry for ${dir}/`);
    else if (!CATEGORIES.has(entry.category)) errors.push(`path.js: unknown category "${entry.category}" for ${dir}`);

    const readmePath = path.join(dir, 'README.md');
    if (!existsSync(path.join(ROOT, readmePath))) {
        errors.push(`${dir}: README.md is missing`);
        continue;
    }
    const match = read(readmePath).match(/<!--\s*GAME_META:\s*(\{[\s\S]*?\})\s*-->/);
    if (!match) {
        errors.push(`${dir}/README.md: GAME_META block is missing`);
        continue;
    }
    try {
        const meta = JSON.parse(match[1]);
        if (meta.num !== dir.slice(0, 2)) errors.push(`${dir}: GAME_META num is "${meta.num}", expected "${dir.slice(0, 2)}"`);
        if (!meta.en?.name || !meta.en?.desc || !meta.zh?.name || !meta.zh?.desc) {
            errors.push(`${dir}: GAME_META needs en/zh name and desc`);
        }
        if (seenNums.has(meta.num)) errors.push(`${dir}: duplicate GAME_META num ${meta.num}`);
        seenNums.add(meta.num);
    } catch (err) {
        errors.push(`${dir}: GAME_META is not valid JSON (${err.message})`);
    }
}
for (const entry of declared) {
    if (!gameDirs.includes(entry.path.replace(/\/$/, ''))) errors.push(`path.js: "${entry.path}" has no game folder`);
}

// 2. Human-readable game counts must match reality too.
const indexHtml = read('index.html');
if (!indexHtml.includes(`Game Collection (${gameCount} Games)`)) {
    errors.push(`index.html: <title> should say "Game Collection (${gameCount} Games)"`);
}
const manifest = JSON.parse(read('manifest.json'));
if (!manifest.description?.includes(`${gameCount} HTML/CSS`)) {
    errors.push(`manifest.json: description should mention ${gameCount} games`);
}
for (const icon of manifest.icons ?? []) {
    if (!existsSync(path.join(ROOT, icon.src))) errors.push(`manifest.json: icon ${icon.src} does not exist`);
}
const rootReadme = read('README.md');
if (!rootReadme.includes(`${gameCount} interactive games`) || !rootReadme.includes(`${gameCount} 款互动游戏`)) {
    errors.push(`README.md: the intro should mention ${gameCount} games in English and Chinese`);
}
const readmeRows = rootReadme.match(/^\| \d{2} \|/gm)?.length ?? 0;
if (readmeRows !== gameCount) {
    errors.push(`README.md: game table has ${readmeRows} rows, expected ${gameCount}`);
}

if (errors.length) {
    console.error('Precache build failed:');
    for (const message of errors) console.error('  - ' + message);
    process.exit(1);
}

// 3. Collect every file the app needs: the root shell plus all game files.
const filePaths = [];
for (const rel of ROOT_ASSETS) {
    if (!existsSync(path.join(ROOT, rel))) errors.push(`root asset missing: ${rel}`);
    else filePaths.push(rel);
}
for (const dir of gameDirs) {
    for (const rel of sorted(walk(path.join(ROOT, dir)))) filePaths.push(`${dir}/${rel}`);
}
if (errors.length) {
    console.error('Precache build failed:');
    for (const message of errors) console.error('  - ' + message);
    process.exit(1);
}

// 4. Derive the cache version from file contents, so any edit invalidates the old cache.
const hash = createHash('sha256');
let totalBytes = 0;
for (const rel of filePaths) {
    const buffer = readFileSync(path.join(ROOT, rel));
    totalBytes += buffer.length;
    hash.update(rel);
    hash.update('\0');
    hash.update(buffer);
    hash.update('\0');
}
const version = hash.digest('hex').slice(0, 12);

// 5. Emit URLs; directory URLs are included because that is what navigation requests use.
const encodePath = (rel) => rel.split('/').map(encodeURIComponent).join('/');
const urls = new Set(['./']);
for (const rel of filePaths) {
    if (!rel.includes('/')) urls.add('./' + encodePath(rel));
}
for (const dir of gameDirs) urls.add('./' + encodePath(dir) + '/');
for (const rel of filePaths) {
    if (rel.includes('/')) urls.add('./' + encodePath(rel));
}

const manifestSource = [
    '// AUTO-GENERATED by tools/build-precache.mjs. Do not edit by hand.',
    '// Run `node tools/build-precache.mjs` after adding or changing any game file.',
    `self.PRECACHE_MANIFEST = ${JSON.stringify({ version, games: gameCount, assets: [...urls] }, null, 4)};`,
    '',
].join('\n');
writeFileSync(MANIFEST_PATH, manifestSource, 'utf8');

console.log(
    `Precache manifest written: version ${version}, ${urls.size} URLs, ${filePaths.length} files, ` +
        `${(totalBytes / 1024 / 1024).toFixed(2)} MiB, ${gameCount} games.`,
);
