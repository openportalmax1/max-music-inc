const HASH = /^[a-f0-9]{64}$/;
const ID = /^[A-Za-z0-9][A-Za-z0-9._:-]{0,127}$/;
const AUDIO_FORMATS = new Set(['wav', 'bwf', 'aiff', 'aif', 'flac']);
const MIDI_FORMATS = new Set(['mid', 'midi']);
const SESSION_FORMATS = new Set(['aaf', 'omf']);
const MEDIA_ROLES = new Set(['source', 'take', 'stem', 'mix', 'master', 'reference']);
const MEDIA_TYPES = new Set(['audio', 'midi', 'session']);

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function safeRelativePath(value) {
  return typeof value === 'string' && value.length > 0 && value.length <= 512 &&
    !value.startsWith('/') && !value.startsWith('\\\\') &&
    !/^[A-Za-z]:/.test(value) &&
    !value.split(/[\\/]/).some(part => part === '..' || part === '.' || part === '');
}

function add(errors, path, code, message) {
  errors.push({ path, code, message });
}

/**
 * Validate a MAX Music production interchange manifest.
 *
 * This validates metadata and declared integrity values only. The caller must
 * separately verify the bytes, storage authorization, malware status, rights,
 * and DAW-specific project compatibility before accepting media.
 */
export function validateProductionPackage(input) {
  const errors = [];
  if (!isObject(input)) {
    return { valid: false, errors: [{ path: '$', code: 'OBJECT_REQUIRED', message: 'Package must be an object.' }] };
  }

  if (input.schemaVersion !== 'max-music.production-package/1.0') {
    add(errors, 'schemaVersion', 'UNSUPPORTED_SCHEMA', 'Expected max-music.production-package/1.0.');
  }
  for (const field of ['packageId', 'projectId']) {
    if (typeof input[field] !== 'string' || !ID.test(input[field])) {
      add(errors, field, 'INVALID_ID', field + ' must be a bounded identifier.');
    }
  }
  if (!Number.isSafeInteger(input.projectRevision) || input.projectRevision < 1) {
    add(errors, 'projectRevision', 'INVALID_REVISION', 'projectRevision must be a positive safe integer.');
  }

  if (!isObject(input.adapter)) {
    add(errors, 'adapter', 'OBJECT_REQUIRED', 'adapter metadata is required.');
  } else {
    for (const field of ['vendor', 'product', 'version']) {
      if (typeof input.adapter[field] !== 'string' || !input.adapter[field].trim() || input.adapter[field].length > 128) {
        add(errors, 'adapter.' + field, 'INVALID_ADAPTER_FIELD', field + ' must be a non-empty string of at most 128 characters.');
      }
    }
  }

  if (!isObject(input.session)) {
    add(errors, 'session', 'OBJECT_REQUIRED', 'session metadata is required.');
  } else {
    if (typeof input.session.name !== 'string' || !input.session.name.trim() || input.session.name.length > 256) {
      add(errors, 'session.name', 'INVALID_SESSION_NAME', 'Session name is required and must be at most 256 characters.');
    }
    if (![44100, 48000, 88200, 96000, 176400, 192000].includes(input.session.sampleRate)) {
      add(errors, 'session.sampleRate', 'UNSUPPORTED_SAMPLE_RATE', 'Sample rate must be one of the supported declared rates.');
    }
    if (![16, 24, 32].includes(input.session.bitDepth)) {
      add(errors, 'session.bitDepth', 'UNSUPPORTED_BIT_DEPTH', 'Bit depth must be 16, 24, or 32.');
    }
    if (input.session.tempoBpm !== undefined &&
        (typeof input.session.tempoBpm !== 'number' || !Number.isFinite(input.session.tempoBpm) ||
         input.session.tempoBpm <= 0 || input.session.tempoBpm > 1000)) {
      add(errors, 'session.tempoBpm', 'INVALID_TEMPO', 'tempoBpm must be greater than 0 and at most 1000.');
    }
    if (input.session.timeSignature !== undefined &&
        (typeof input.session.timeSignature !== 'string' || !/^([1-9]|[1-9][0-9])\/(2|4|8|16|32)$/.test(input.session.timeSignature))) {
      add(errors, 'session.timeSignature', 'INVALID_TIME_SIGNATURE', 'timeSignature must use numerator/denominator notation.');
    }
  }

  if (!Array.isArray(input.assets) || input.assets.length < 1 || input.assets.length > 5000) {
    add(errors, 'assets', 'INVALID_ASSET_LIST', 'assets must contain between 1 and 5000 entries.');
  } else {
    const seen = new Set();
    input.assets.forEach((asset, index) => {
      const path = 'assets[' + index + ']';
      if (!isObject(asset)) {
        add(errors, path, 'OBJECT_REQUIRED', 'Asset entry must be an object.');
        return;
      }
      if (typeof asset.assetId !== 'string' || !ID.test(asset.assetId)) {
        add(errors, path + '.assetId', 'INVALID_ID', 'assetId must be a bounded identifier.');
      } else if (seen.has(asset.assetId)) {
        add(errors, path + '.assetId', 'DUPLICATE_ASSET', 'assetId values must be unique within a package.');
      } else seen.add(asset.assetId);

      if (!MEDIA_TYPES.has(asset.mediaType)) add(errors, path + '.mediaType', 'INVALID_MEDIA_TYPE', 'mediaType must be audio, midi, or session.');
      if (!MEDIA_ROLES.has(asset.role)) add(errors, path + '.role', 'INVALID_ROLE', 'role must be source, take, stem, mix, master, or reference.');
      if (typeof asset.format !== 'string' || !/^[a-z0-9]{2,8}$/.test(asset.format)) {
        add(errors, path + '.format', 'INVALID_FORMAT', 'format must be a lowercase file-format token.');
      } else if (asset.mediaType === 'audio' && !AUDIO_FORMATS.has(asset.format)) {
        add(errors, path + '.format', 'UNSUPPORTED_AUDIO_FORMAT', 'Audio format is not in the v1 interchange allowlist.');
      } else if (asset.mediaType === 'midi' && !MIDI_FORMATS.has(asset.format)) {
        add(errors, path + '.format', 'UNSUPPORTED_MIDI_FORMAT', 'MIDI format must be mid or midi.');
      } else if (asset.mediaType === 'session' && !SESSION_FORMATS.has(asset.format)) {
        add(errors, path + '.format', 'UNSUPPORTED_SESSION_FORMAT', 'Session interchange format must be AAF or OMF.');
      }

      if (!safeRelativePath(asset.path)) add(errors, path + '.path', 'UNSAFE_PATH', 'path must be a safe package-relative path without traversal or absolute paths.');
      if (typeof asset.sha256 !== 'string' || !HASH.test(asset.sha256)) {
        add(errors, path + '.sha256', 'INVALID_HASH', 'sha256 must be a lowercase 64-character hexadecimal digest.');
      }
      if (!Number.isSafeInteger(asset.bytes) || asset.bytes < 1) {
        add(errors, path + '.bytes', 'INVALID_SIZE', 'bytes must be a positive safe integer.');
      }
      if (asset.mediaType === 'audio') {
        if (![1, 2, 4, 6, 8].includes(asset.channels)) add(errors, path + '.channels', 'INVALID_CHANNELS', 'Audio channels must be 1, 2, 4, 6, or 8.');
        if (![44100, 48000, 88200, 96000, 176400, 192000].includes(asset.sampleRate)) {
          add(errors, path + '.sampleRate', 'UNSUPPORTED_SAMPLE_RATE', 'Audio asset sample rate is unsupported.');
        }
        if (![16, 24, 32].includes(asset.bitDepth)) add(errors, path + '.bitDepth', 'UNSUPPORTED_BIT_DEPTH', 'Audio asset bit depth must be 16, 24, or 32.');
        if (!Number.isSafeInteger(asset.durationMs) || asset.durationMs < 1) {
          add(errors, path + '.durationMs', 'INVALID_DURATION', 'Audio durationMs must be a positive safe integer.');
        }
      }
    });
  }

  if (input.provenance !== undefined) {
    if (!isObject(input.provenance)) add(errors, 'provenance', 'OBJECT_REQUIRED', 'provenance must be an object.');
    else {
      for (const field of ['createdBy', 'createdAt']) {
        if (typeof input.provenance[field] !== 'string' || !input.provenance[field].trim()) {
          add(errors, 'provenance.' + field, 'REQUIRED_FIELD', field + ' is required when provenance is supplied.');
        }
      }
    }
  }

  return { valid: errors.length === 0, errors };
}

export function assertProductionPackage(input) {
  const result = validateProductionPackage(input);
  if (!result.valid) {
    const error = new TypeError('Invalid MAX Music production package: ' + result.errors.map(item => item.code).join(', '));
    error.code = 'INVALID_PRODUCTION_PACKAGE';
    error.details = result.errors;
    throw error;
  }
  return input;
}
