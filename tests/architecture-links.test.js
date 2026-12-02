'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { validateSkillLinks } = require('../lib/skill-links');

const ROOT = path.resolve(__dirname, '..');

describe('THEM Architecture local link closure', () => {
  test('keeps Markdown links inside the standalone package', () => {
    const result = validateSkillLinks({ root: ROOT, boundaryRoot: ROOT });
    expect(result.summary.errors).toBe(0);
  });

  test('records bundled shared references with verifiable local hashes', () => {
    const manifestPath = path.join(ROOT, 'references/shared-sources.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    expect(manifest.files).toHaveLength(88);
    for (const entry of manifest.files) {
      const target = path.resolve(ROOT, entry.packagePath);
      expect(path.relative(ROOT, target).startsWith('..')).toBe(false);
      expect(fs.existsSync(target)).toBe(true);
      expect(crypto.createHash('sha256').update(fs.readFileSync(target)).digest('hex')).toBe(entry.sha256);
    }
  });

  test('does not depend on monorepo link preparation commands', () => {
    const metadata = require('../package.json');
    expect(metadata.scripts['validate:links']).toBe('node scripts/validate-links.js');
    expect(metadata.scripts['prepare-links']).toBeUndefined();
    expect(metadata.scripts['sync-skills']).toBeUndefined();
  });
});
