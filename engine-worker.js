'use strict';

const runtimeUrl = new URL('./vendor/pyodide/', self.location.href);
const engineUrl = new URL('./engine.zip?v=11', self.location.href);
let runtimePromise;

function report(id, stage) {
  self.postMessage({ id, type: 'status', stage });
}

async function loadEngine(id) {
  report(id, 'loading-engine');
  importScripts(new URL('pyodide.js', runtimeUrl).href);
  const archive = fetch(engineUrl).then(async (response) => {
    if (!response.ok) throw new Error(`Engine download failed (${response.status}).`);
    return response.arrayBuffer();
  });
  const loadPython = loadPyodide({ indexURL: runtimeUrl.href }).then(async (python) => {
    report(id, 'loading-packages');
    await python.loadPackage('shapely');
    return python;
  });
  const [python, bytes] = await Promise.all([loadPython, archive]);
  python.FS.mkdirTree('/workbench');
  python.unpackArchive(bytes, 'zip', { extractDir: '/workbench' });
  python.runPython("import sys\nsys.path[:0] = ['/workbench/src', '/workbench/scripts']\nfrom demo_bridge import run_json");
  return python;
}

let queue = Promise.resolve();
self.addEventListener('message', (event) => {
  const { id, input, settings } = event.data;
  queue = queue.then(async () => {
    try {
      runtimePromise ??= loadEngine(id).catch((error) => {
        runtimePromise = undefined;
        throw error;
      });
      const python = await runtimePromise;
      report(id, 'generating');
      python.globals.set('_demo_input', JSON.stringify(input));
      python.globals.set('_demo_settings', JSON.stringify(settings));
      python.globals.set('_demo_progress', (payload) => {
        self.postMessage({ id, type: 'progress', portfolio: JSON.parse(payload) });
      });
      let result;
      try {
        result = JSON.parse(python.runPython('run_json(_demo_input, _demo_settings, _demo_progress)'));
      } finally {
        python.globals.delete('_demo_input');
        python.globals.delete('_demo_settings');
        python.globals.delete('_demo_progress');
      }
      if (result.error) {
        self.postMessage({ id, type: 'error', code: result.error.code, message: result.error.message });
      } else {
        self.postMessage({ id, type: 'result', result });
      }
    } catch (error) {
      console.error(error);
      self.postMessage({ id, type: 'error', code: 'RUNTIME_ERROR',
        message: 'The layout engine could not finish this run.' });
    }
  });
});
