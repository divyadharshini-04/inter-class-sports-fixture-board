/**
 * patch-rollup.js
 * Patches rollup to use the WASM fallback instead of native bindings.
 * This is needed because the system's Application Control policy blocks .node files.
 */
const fs = require('fs');
const path = require('path');

const nativePath = path.join(
  __dirname,
  'node_modules',
  'rollup',
  'dist',
  'native.js'
);

if (fs.existsSync(nativePath)) {
  const patch = `const wasmNative = require('@rollup/wasm-node/dist/native.js');
module.exports.parse = wasmNative.parse;
module.exports.parseAsync = wasmNative.parseAsync;
module.exports.xxhashBase64Url = wasmNative.xxhashBase64Url;
module.exports.xxhashBase36 = wasmNative.xxhashBase36;
module.exports.xxhashBase16 = wasmNative.xxhashBase16;
`;
  fs.writeFileSync(nativePath, patch, 'utf8');
  console.log('Patched rollup to use WASM fallback.');
}
