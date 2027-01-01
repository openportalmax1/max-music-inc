import test from 'node:test';
import assert from 'node:assert/strict';
import { assertProductionPackage, validateProductionPackage } from '../src/studio/interchange.js';

const validPackage = () => ({
  schemaVersion: 'max-music.production-package/1.0',
  packageId: 'pkg-001',
  projectId: 'project-001',
  projectRevision: 3,
  adapter: { vendor: 'Ableton', product: 'Live', version: '12.1' },
  session: { name: 'Demo Session', sampleRate: 48000, bitDepth: 24, tempoBpm: 120, timeSignature: '4/4' },
  assets: [{
    assetId: 'master-001',
    mediaType: 'audio',
    role: 'master',
    format: 'wav',
    path: 'media/master.wav',
    sha256: 'a'.repeat(64),
    bytes: 1024,
    channels: 2,
    sampleRate: 48000,
    bitDepth: 24,
    durationMs: 180000
  }],
  provenance: { createdBy: 'producer-001', createdAt: '2027-01-01T12:00:00.000Z' }
});

test('accepts a valid audio production package', () => {
  assert.deepEqual(validateProductionPackage(validPackage()), { valid: true, errors: [] });
});

test('rejects unsupported schema versions', () => {
  const value = validPackage();
  value.schemaVersion = '2.0';
  assert.ok(validateProductionPackage(value).errors.some(error => error.code === 'UNSUPPORTED_SCHEMA'));
});

test('rejects path traversal and absolute media paths', () => {
  for (const path of ['../outside.wav', '/tmp/master.wav', 'C:\\audio\\master.wav']) {
    const value = validPackage();
    value.assets[0].path = path;
    assert.ok(validateProductionPackage(value).errors.some(error => error.code === 'UNSAFE_PATH'));
  }
});

test('rejects duplicate asset IDs and malformed hashes', () => {
  const value = validPackage();
  value.assets.push({ ...value.assets[0], path: 'media/other.wav', sha256: 'bad' });
  const result = validateProductionPackage(value);
  assert.ok(result.errors.some(error => error.code === 'DUPLICATE_ASSET'));
  assert.ok(result.errors.some(error => error.code === 'INVALID_HASH'));
});

test('rejects unsupported sample rates and invalid bit depth', () => {
  const value = validPackage();
  value.assets[0].sampleRate = 12345;
  value.assets[0].bitDepth = 12;
  const result = validateProductionPackage(value);
  assert.ok(result.errors.some(error => error.code === 'UNSUPPORTED_SAMPLE_RATE'));
  assert.ok(result.errors.some(error => error.code === 'UNSUPPORTED_BIT_DEPTH'));
});

test('supports MIDI and AAF/OMF session references without pretending to parse them', () => {
  const value = validPackage();
  value.assets.push({
    assetId: 'midi-001', mediaType: 'midi', role: 'source', format: 'mid',
    path: 'midi/arrangement.mid', sha256: 'b'.repeat(64), bytes: 128
  });
  value.assets.push({
    assetId: 'session-001', mediaType: 'session', role: 'reference', format: 'aaf',
    path: 'session/project.aaf', sha256: 'c'.repeat(64), bytes: 2048
  });
  assert.equal(validateProductionPackage(value).valid, true);
});

test('assertion helper throws structured validation details', () => {
  const value = validPackage();
  value.projectRevision = 0;
  assert.throws(() => assertProductionPackage(value), error =>
    error.code === 'INVALID_PRODUCTION_PACKAGE' &&
    error.details.some(item => item.code === 'INVALID_REVISION'));
});
