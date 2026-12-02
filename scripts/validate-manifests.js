'use strict';

const fs = require('fs');
const path = require('path');
const { validateDescriptor } = require('../lib/contracts');

const PLUGIN_ROOT = path.resolve(__dirname, '..');
const PLUGIN_ID = 'mcu-workbench-architecture';
const HOST_MANIFESTS = ['.codex-plugin/plugin.json', '.cursor-plugin/plugin.json'];

function readJson(relativePath, errors) {
  const filePath = path.join(PLUGIN_ROOT, relativePath);
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (error) {
    errors.push(`${relativePath}: ${error.message}`);
    return null;
  }
}

function skillRoots(manifest) {
  return Array.isArray(manifest.skills) ? manifest.skills : [manifest.skills];
}

function validateManifests() {
  const errors = [];
  const descriptor = readJson('descriptor.json', errors);
  const packageMetadata = readJson('package.json', errors);
  const pluginManifest = readJson('plugin.json', errors);
  const codexMarketplace = readJson('.agents/plugins/marketplace.json', errors);
  const cursorMarketplace = readJson('.cursor-plugin/marketplace.json', errors);
  const hostManifests = HOST_MANIFESTS.map((relativePath) => ({
    relativePath,
    manifest: readJson(relativePath, errors)
  }));

  if (descriptor && !validateDescriptor(descriptor).valid) {
    errors.push(...validateDescriptor(descriptor).errors);
  }
  for (const [label, value] of [
    ['package.json', packageMetadata], ['plugin.json', pluginManifest]
  ]) {
    if (!value) continue;
    if ((value.name || value.id) !== PLUGIN_ID) errors.push(`${label}: plugin ID mismatch`);
    if (descriptor && value.version !== descriptor.version) errors.push(`${label}: version mismatch`);
  }
  for (const { relativePath, manifest } of hostManifests) {
    if (!manifest) continue;
    if (manifest.version !== descriptor?.version) errors.push(`${relativePath}: version mismatch`);
    if (!skillRoots(manifest).includes('./skills/')) errors.push(`${relativePath}: missing ./skills/ root`);
    if (manifest.name !== PLUGIN_ID) errors.push(`${relativePath}: plugin ID mismatch`);
  }
  if (packageMetadata && packageMetadata.name !== PLUGIN_ID) errors.push('package.json: package name mismatch');
  if (pluginManifest && pluginManifest.id !== PLUGIN_ID) errors.push('plugin.json: plugin ID mismatch');
  if (codexMarketplace) {
    if (codexMarketplace.interface?.displayName !== 'THEM Architecture') errors.push('.agents/plugins/marketplace.json: incorrect display name');
    if (!Array.isArray(codexMarketplace.plugins) || codexMarketplace.plugins.length !== 1
      || codexMarketplace.plugins[0]?.name !== PLUGIN_ID) errors.push('.agents/plugins/marketplace.json: expected exactly this plugin');
  }
  if (cursorMarketplace) {
    const entries = cursorMarketplace.plugins;
    if (!Array.isArray(entries) || entries.length !== 1 || entries[0]?.name !== PLUGIN_ID) {
      errors.push('.cursor-plugin/marketplace.json: expected exactly this plugin');
    } else {
      if (entries[0].source !== '.') errors.push('.cursor-plugin/marketplace.json: source must be the repository root');
      if (!entries[0].description?.startsWith('THEM Architecture')) errors.push('.cursor-plugin/marketplace.json: description must carry the display name');
    }
  }

  return { valid: errors.length === 0, errors };
}

if (require.main === module) {
  const result = validateManifests();
  if (!result.valid) {
    console.error(result.errors.join('\n'));
    process.exitCode = 1;
  } else console.log('Architecture plugin manifests are valid.');
}

module.exports = { validateManifests };
