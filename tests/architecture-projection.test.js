'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

describe('THEM Architecture standalone registration', () => {
  test('registers all skills locally without aggregate catalog or projection paths', () => {
    const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'skill-map.json'), 'utf8'));
    expect(map.skills).toHaveLength(35);
    expect(map.skills.every((skill) => skill.path.startsWith('skills/'))).toBe(true);
    expect(JSON.stringify(map)).not.toMatch(/skills\/catalog|plugins\/mcu-workbench-architecture/);
  });

  test('validates the standalone plugin without generating root projections', () => {
    const source = fs.readFileSync(path.join(ROOT, 'scripts/validate.js'), 'utf8');
    expect(source).toContain("require('./validate-manifests')");
    expect(source).toContain("'skill-map.json'");
    expect(source).not.toMatch(/projection|catalog|PROJECT_ROOT/);
  });
});

