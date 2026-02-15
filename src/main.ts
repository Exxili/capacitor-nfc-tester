import './style.css';
import { NFC } from '@exxili/capacitor-nfc';

const app = document.querySelector<HTMLDivElement>('#app');

if (!app) {
  throw new Error('App root not found');
}

app.innerHTML = `
  <main class="container">
    <h1>Capacitor NFC Tester</h1>
    <p class="hint">Use this app on a real device. Browser mode can only verify imports.</p>

    <section class="actions">
      <button id="btn-supported">Check Support</button>
      <button id="btn-start">Start Scan</button>
      <button id="btn-cancel">Cancel Scan</button>
      <button id="btn-write">Write Sample Text</button>
      <button id="btn-clear">Clear Log</button>
    </section>

    <pre id="log" class="log"></pre>
  </main>
`;

const logEl = document.querySelector<HTMLPreElement>('#log');

function log(message: string, data?: unknown): void {
  if (!logEl) return;
  const ts = new Date().toISOString().split('T')[1]?.replace('Z', '') ?? 'time';
  const detail = data === undefined ? '' : `\n${JSON.stringify(data, null, 2)}`;
  logEl.textContent = `[${ts}] ${message}${detail}\n\n${logEl.textContent}`;
}

const stopRead = NFC.onRead((transformable) => {
  try {
    const asString = transformable.string();
    log('nfcTag', asString);
  } catch (err) {
    log('nfcTag transform error', err);
  }
});

const stopError = NFC.onError((error) => {
  log('nfcError', error);
});

const stopWrite = NFC.onWrite(() => {
  log('nfcWriteSuccess', { success: true });
});

document.querySelector<HTMLButtonElement>('#btn-supported')?.addEventListener('click', async () => {
  try {
    const result = await NFC.isSupported();
    log('isSupported', result);
  } catch (err) {
    log('isSupported failed', err);
  }
});

document.querySelector<HTMLButtonElement>('#btn-start')?.addEventListener('click', async () => {
  try {
    await NFC.startScan({ mode: 'auto' });
    log('startScan called', { mode: 'auto' });
  } catch (err) {
    log('startScan failed', err);
  }
});

document.querySelector<HTMLButtonElement>('#btn-cancel')?.addEventListener('click', async () => {
  try {
    await NFC.cancelScan();
    log('cancelScan called');
  } catch (err) {
    log('cancelScan failed', err);
  }
});

document.querySelector<HTMLButtonElement>('#btn-write')?.addEventListener('click', async () => {
  try {
    await NFC.writeNDEF({
      records: [{ type: 'T', payload: 'Hello from capacitor-nfc-tester' }],
    });
    log('writeNDEF called');
  } catch (err) {
    log('writeNDEF failed', err);
  }
});

document.querySelector<HTMLButtonElement>('#btn-clear')?.addEventListener('click', () => {
  if (logEl) logEl.textContent = '';
});

window.addEventListener('beforeunload', () => {
  stopRead?.();
  stopError?.();
  stopWrite?.();
});

log('Tester ready');
