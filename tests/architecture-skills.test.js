'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const expectedIds = [
  'app-architecture', 'chip-driver-manual', 'chip-resource-finder', 'embedded-architecture-planner', 'embedded-coding-standard', 'embedded-minimal-project-builder', 'embedded-prd-to-logic', 'embedded-project-scaffold', 'platform_mcu', 'platform_os', 'platform_bsp', 'platform_common', 'platform_middleware',
  'impl_os', 'impl_mcu', 'impl_board', 'impl_bsp', 'impl_middleware',
  'service_system', 'service_battery', 'service_backlight', 'service_calendar', 'service_diagnosis',
  'service_log', 'service_ota', 'service_power', 'service_sensor', 'service_storage', 'service_watchdog',
  'vendor_mcu', 'vendor_rtos', 'vendor_lvgl', 'vendor_stack', 'vendor_fatfs', 'vendor_fal',
  'vendor_flashdb', 'vendor_letter_shell', 'vendor_algorithm',
  'chip-driver-manual', 'chip-resource-finder', 'embedded-architecture-planner',
  'embedded-coding-standard', 'embedded-minimal-project-builder', 'embedded-prd-to-logic',
  'prd-to-hardware-solution', 'schematic-pinmap-analyzer', 'embedded-project-scaffold',
  'parsed-chip-datasheet', 'vendor-minimal-firmware'
];

describe('THEM Architecture local Skill map', () => {
  test('registers the expected 35 unique Skill IDs and local paths', () => {
    const map = JSON.parse(fs.readFileSync(path.join(ROOT, 'skill-map.json'), 'utf8'));
    expect(map.plugin).toBe('mcu-workbench-architecture');
    expect(map.skills.map(({ id }) => id).sort()).toEqual([...expectedIds].sort());
    expect(map.skills.every(({ id, path: skillPath }) => skillPath === `skills/${id}`)).toBe(true);
  });

  test('stores each registered Skill under this repository', () => {
    const map = require('../skill-map.json');
    for (const skill of map.skills) {
      const file = path.resolve(ROOT, skill.path, 'SKILL.md');
      expect(path.relative(ROOT, file).startsWith('..')).toBe(false);
      expect(fs.existsSync(file)).toBe(true);
    }
  });
});

