'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SKILL_ROOT = path.join(ROOT, 'skills/vendor_lvgl');
const SKILL = fs.readFileSync(path.join(SKILL_ROOT, 'SKILL.md'), 'utf8');
const GRAPH = JSON.parse(fs.readFileSync(path.join(SKILL_ROOT, 'references/lvgl-knowledge-graph.json'), 'utf8'));

describe('LVGL skill knowledge graph and boundaries', () => {
  test('keeps all LVGL references in the plugin Skill', () => {
    for (const reference of [
      'lvgl-knowledge-graph.md', 'version-compatibility.md', 'porting-contract.md',
      'ui-runtime-performance.md', 'config-build-validation.md'
    ]) expect(SKILL).toContain(reference);
  });

  test('uses a stable graph schema and unique references', () => {
    expect(GRAPH.schema_version).toBe(1);
    expect(GRAPH.sources.length).toBeGreaterThanOrEqual(2);
    expect(new Set(GRAPH.sources.map(({ id }) => id)).size).toBe(GRAPH.sources.length);
    expect(new Set(GRAPH.nodes.map(({ id }) => id)).size).toBe(GRAPH.nodes.length);
    expect(new Set(GRAPH.edges.map(({ id }) => id)).size).toBe(GRAPH.edges.length);
    const ids = new Set(GRAPH.nodes.map(({ id }) => id));
    expect(GRAPH.edges.every(({ from, to }) => ids.has(from) && ids.has(to))).toBe(true);
  });

  test('covers supported version baselines and immutable upstream commits', () => {
    expect(GRAPH.versions.map(({ id }) => id)).toEqual(expect.arrayContaining(['lvgl-8.3', 'lvgl-9.3', 'lvgl-9-latest']));
    for (const id of ['lvgl-100ask', 'lvgl-upstream']) expect(GRAPH.sources.find((source) => source.id === id).commit).toMatch(/^[0-9a-f]{40}$/);
  });

  test('keeps LVGL below the BSP and OS Wrapper boundaries', () => {
    expect(SKILL).toMatch(/BSP Wrapper/);
    expect(SKILL).toMatch(/OS Wrapper/);
    expect(SKILL).toMatch(/不直接调用 FreeRTOS、Core、Driver/);
    expect(SKILL).not.toMatch(/Adapter/);
    expect(SKILL).toMatch(/platform_bsp|bsp-wrapper/);
    expect(SKILL).toMatch(/os-adapter/);
    expect(SKILL).toMatch(/app-architecture/);
  });

  test('documents the GR5526 routing scenario', () => {
    expect(SKILL).toMatch(/GR5526/);
    expect(SKILL).toMatch(/lv_init/);
    expect(SKILL).toMatch(/Flush Callback/);
    expect(SKILL).toMatch(/Input Callback/);
    expect(SKILL).toMatch(/版本/);
  });
});
