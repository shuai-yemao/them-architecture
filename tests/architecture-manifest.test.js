'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

describe('THEM Architecture host manifests', () => {
  test('keeps internal plugin identity and version aligned while exposing the short display name', () => {
    const descriptor = JSON.parse(fs.readFileSync(path.join(ROOT, 'descriptor.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
    expect(descriptor.id).toBe('mcu-workbench-architecture');
    expect(metadata.name).toBe(descriptor.id);
    expect(metadata.version).toBe(descriptor.version);
    for (const relative of ['.codex-plugin/plugin.json', '.cursor-plugin/plugin.json']) {
      const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, relative), 'utf8'));
      expect(manifest.name).toBe(descriptor.id);
      expect(manifest.version).toBe(descriptor.version);
      expect(Array.isArray(manifest.skills) ? manifest.skills : [manifest.skills]).toContain('./skills/');
    }
  });

  test('provides an independently runnable manifest validator', () => {
    const result = require('../scripts/validate-manifests').validateManifests();
    expect(result).toMatchObject({ valid: true, errors: [] });
  });

  test('registers only this plugin and presents its Codex marketplace display name', () => {
    const marketplace = require('../.agents/plugins/marketplace.json');
    expect(marketplace.interface.displayName).toBe('THEM Architecture');
    expect(marketplace.plugins).toHaveLength(1);
    expect(marketplace.plugins[0].name).toBe('mcu-workbench-architecture');
  });

  test('keeps Cursor registration single-plugin and branded while preserving its valid ID', () => {
    const marketplace = require('../.cursor-plugin/marketplace.json');
    expect(marketplace.plugins).toHaveLength(1);
    expect(marketplace.plugins[0].name).toBe('mcu-workbench-architecture');
    expect(marketplace.plugins[0].description).toMatch(/^THEM Architecture/);
    expect(require('../.cursor-plugin/plugin.json').name).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
  });
});
