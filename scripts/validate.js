'use strict';

const fs = require('fs');
const path = require('path');
const { validateManifests } = require('./validate-manifests');

const PLUGIN_ROOT = path.resolve(__dirname, '..');
const SKILL_MAP = JSON.parse(fs.readFileSync(path.join(PLUGIN_ROOT, 'skill-map.json'), 'utf8'));

function validateArchitecturePlugin() {
  const errors = [...validateManifests().errors];
  const skills = Array.isArray(SKILL_MAP.skills) ? SKILL_MAP.skills : [];
  if (SKILL_MAP.plugin !== 'mcu-workbench-architecture') errors.push('skill-map.json: plugin ID mismatch');
  if (skills.length !== 35) errors.push(`expected 35 registered Skills, found ${skills.length}`);
  const ids = new Set();
  for (const skill of skills) {
    if (!skill || typeof skill.id !== 'string' || ids.has(skill.id)) {
      errors.push(`invalid or duplicate Skill entry: ${skill && skill.id}`);
      continue;
    }
    ids.add(skill.id);
    const skillPath = path.resolve(PLUGIN_ROOT, skill.path || '');
    const relative = path.relative(PLUGIN_ROOT, skillPath);
    if (relative.startsWith('..') || path.isAbsolute(relative)) {
      errors.push(`Skill path escapes the plugin: ${skill.path}`);
      continue;
    }
    if (!fs.existsSync(path.join(skillPath, 'SKILL.md'))) errors.push(`missing plugin Skill: ${skill.id}`);
  }
  return { valid: errors.length === 0, skillCount: skills.length, errors };
}

if (require.main === module) {
  const result = validateArchitecturePlugin();
  if (!result.valid) {
    console.error(result.errors.join('\n'));
    process.exitCode = 1;
  } else console.log(`THEM Architecture validation passed: ${result.skillCount} Skills`);
}

module.exports = { validateArchitecturePlugin };

