# capacitor-nfc-tester

Minimal Capacitor test app for local testing of `@exxili/capacitor-nfc`.

## Setup

From this folder:

```bash
npm install
```

This project is already wired to the local tarball:

- `@exxili/capacitor-nfc`: `file:../capacitor-nfc/exxili-capacitor-nfc-0.0.13.tgz`

If you rebuild the library tarball with a new version, reinstall it here.

## Web build

```bash
npm run build
npm run preview
```

## Add native platforms (first time only)

```bash
npm run cap:add:android
npm run cap:add:ios
```

## Sync native projects after code/plugin changes

```bash
npm run cap:sync
```

## Open native projects

```bash
npm run cap:open:android
npm run cap:open:ios
```

## One-command native flows

```bash
npm run native:android
npm run native:ios
```

## What the tester UI does

- Check support (`NFC.isSupported`)
- Start scan (`NFC.startScan({ mode: 'auto' })`)
- Cancel scan (`NFC.cancelScan`)
- Write sample text NDEF (`NFC.writeNDEF`)
- Log `nfcTag`, `nfcError`, `nfcWriteSuccess`
