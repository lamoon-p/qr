// Self-check for the encoder wiring. Run: node test.js
// Only checks what index.html actually depends on; the library has its own suite upstream.
const assert = require('assert');
const qrcode = require('./qrcode.js');
qrcode.stringToBytes = qrcode.stringToBytesFuncs['UTF-8']; // same line index.html runs

const make = (text) => { const q = qrcode(0, 'M'); q.addData(text); q.make(); return q; };

// 1. UTF-8 override is wired, not silently undefined
assert.strictEqual(typeof qrcode.stringToBytes, 'function');
assert.deepStrictEqual(qrcode.stringToBytes('é'), [0xc3, 0xa9]);

// 2. auto version picks version 3 (29 modules) for this URL
const qr = make('https://lamoon-p.github.io/qr/');
assert.strictEqual(qr.getModuleCount(), 29);

// 3. top-left finder pattern is where the spec says it is
assert.ok(qr.isDark(0, 0) && qr.isDark(0, 6) && qr.isDark(3, 3));
assert.ok(!qr.isDark(0, 7)); // separator

// 4. different input => different matrix (data really reaches the encoder)
const rows = (q) => [...Array(q.getModuleCount()).keys()]
  .map(r => [...Array(q.getModuleCount()).keys()].map(c => +q.isDark(r, c)).join(''));
assert.notDeepStrictEqual(rows(make('https://example.com/a')), rows(make('https://example.com/b')));

// 5. overlong input throws — index.html catches this and shows a message
assert.throws(() => make('x'.repeat(3000)), /overflow/);

console.log('ok');
