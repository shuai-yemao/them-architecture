'use strict';

const path = require('path');
const { validateDescriptor } = require('../lib/contracts');
const { validateArchitecturePlugin } = require('../scripts/validate');

const ROOT = path.resolve(__dirname, '..');

describe('THEM Architecture standalone package contract', () => {
  test('provides a valid descriptor and independent package validator', () => {
    const descriptor = require(path.join(ROOT, 'descriptor.json'));
    const metadata = require(path.join(ROOT, 'package.json'));
    expect(validateDescriptor(descriptor).valid).toBe(true);
    expect(descriptor.id).toBe('mcu-workbench-architecture');
    expect(metadata.name).toBe(descriptor.id);
    expect(metadata.version).toBe(descriptor.version);
    expect(validateArchitecturePlugin()).toMatchObject({ valid: true, skillCount: 35, errors: [] });
  });
});

