import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import assert from 'node:assert/strict';
import { versionManifest, writeAtomically } from './catalog-output.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const at = (p) => resolve(root, p);
const read = (p) => readFileSync(at(p), 'utf8');
const text = (value) => typeof value === 'string' && value.trim().length > 0;
const releaseAsset =
  /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/releases\/download\/[A-Za-z0-9._-]+\/[A-Za-z0-9._-]+\.rbz$/;
const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const imagePattern = /^[a-z0-9]+(?:-[a-z0-9]+)*\.webp$/;

export function validateCatalog(items) {
  assert(Array.isArray(items), 'catalog/plugins.json harus berisi array');
  const ids = new Set();
  for (const p of items) {
    assert(p && idPattern.test(p.id ?? '') && !ids.has(p.id), 'ID plugin invalid atau duplikat: ' + p?.id);
    ids.add(p.id);
    assert(
      ['name', 'version', 'platform', 'summary', 'details'].every((field) => text(p[field])),
      p.id + ': lengkapi metadata wajib'
    );
    assert(p.status === 'available' || p.status === 'held', p.id + ': status tidak valid');
    const downloadable = p.status === 'available';
    if (downloadable) {
      assert(
        releaseAsset.test(p.downloadUrl ?? '') && text(p.size),
        p.id + ': butuh tautan GitHub release RBZ dan ukuran'
      );
    } else {
      assert(p.downloadUrl === undefined, p.id + ': plugin held tidak boleh menyertakan link unduh');
    }
    if (p.image !== undefined) {
      assert(imagePattern.test(p.image) && text(p.imageAlt), p.id + ': nama/alt gambar invalid');
      assert(existsSync(at('dist/assets/plugins/' + p.image)), p.id + ': file gambar belum ada');
    }
  }
  return items;
}

const items = validateCatalog(JSON.parse(read('catalog/plugins.json')));

if (process.argv.includes('--test')) {
  const example = {
    id: 'uji-tambah-plugin',
    name: 'Uji <baru>',
    version: '1.0.0',
    platform: 'Windows',
    summary: 'Uji & contoh',
    details: 'Teks',
    status: 'held',
  };
  validateCatalog([...items, example]);
  assert.throws(() => validateCatalog([...items, items[0]]), /duplikat/);
  assert.throws(
    () => validateCatalog([...items, { ...example, image: 'hilang.webp', imageAlt: 'contoh' }]),
    /belum ada/
  );
  assert.throws(
    () => validateCatalog([...items, { ...example, downloadUrl: items[0].downloadUrl }]),
    /held/
  );
  assert.throws(
    () =>
      validateCatalog([
        ...items,
        { ...example, status: 'available', size: '1 KiB', downloadUrl: 'https://bukan-github.test/a.rbz' },
      ]),
    /tautan/
  );
  console.log('Lulus: validasi metadata, ID duplikat, aset hilang, hold, dan tautan RBZ.');
}

const manifest = versionManifest(items);
if (process.argv.includes('--check')) {
  assert.equal(
    read('dist/plugin-versions.json'),
    manifest,
    'Manifest versi belum sinkron; jalankan npm run build'
  );
  for (const page of ['dist/index.html', 'dist/katalog/index.html', 'dist/404.html']) {
    assert(existsSync(at(page)), `${page} belum dibangun; jalankan npm run build`);
  }
} else {
  writeAtomically(at('dist/plugin-versions.json'), manifest);
}

console.log(
  items.length + ' plugin tervalidasi / ' + items.filter((p) => p.status === 'available').length + ' unduhan RBZ.'
);
