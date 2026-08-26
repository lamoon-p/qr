# QR from a link

Paste a link, get a QR code, download it as a PNG.

**Live:** https://lamoon-p.github.io/qr/

Everything runs in your browser. The link is never sent anywhere — no server,
no analytics, no third-party QR API.

## Files

- `index.html` — the whole app (no build step, no framework)
- `qrcode.js` — [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator)
  v2.0.4 by Kazuhiko Arase, MIT, vendored unmodified so nothing loads from a CDN
- `test.js` — self-check for the encoder wiring: `node test.js`
