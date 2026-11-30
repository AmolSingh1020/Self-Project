/* ByteQuest Python runner: Pyodide executes Python in an isolated Web Worker. */
"use strict";
const PYODIDE_VERSION = "0.27.7";
const PYODIDE_BASE = "https://cdn.jsdelivr.net/pyodide/v" + PYODIDE_VERSION + "/full/";
let pyodidePromise = null;

async function loadPython() {
  if (!pyodidePromise) {
    importScripts(PYODIDE_BASE + "pyodide.js");
    pyodidePromise = loadPyodide({ indexURL: PYODIDE_BASE });
  }
  return pyodidePromise;
}

self.onmessage = async event => {
  const message = event.data || {};
  if (message.type === "init") {
    try {
      await loadPython();
      self.postMessage({ type: "ready" });
    } catch (error) {
      self.postMessage({ type: "load-error", error: String(error && error.stack || error) });
    }
    return;
  }
  if (message.type !== "run") return;

  const started = Date.now();
  try {
    const pyodide = await loadPython();
    const sourceCode = String(message.code || "");
    await pyodide.loadPackagesFromImports(sourceCode);

    let stdout = "";
    let stderr = "";
    pyodide.setStdout({ batched: text => { stdout += text; } });
    pyodide.setStderr({ batched: text => { stderr += text; } });

    const suppliedInput = String(message.stdin || "");
    const normalizedInput = suppliedInput && !suppliedInput.endsWith("\n") ? suppliedInput + "\n" : suppliedInput;
    const inputBytes = new TextEncoder().encode(normalizedInput);
    let inputPosition = 0;
    pyodide.setStdin({
      stdin: () => inputPosition < inputBytes.length ? inputBytes[inputPosition++] : null
    });

    let errorText = "";
    try {
      await pyodide.runPythonAsync(sourceCode);
    } catch (error) {
      errorText = String(error && error.message || error);
    } finally {
      pyodide.setStdin({ stdin: () => null });
    }

    self.postMessage({
      type: "result",
      stdout,
      stderr,
      error: errorText,
      elapsed: Date.now() - started
    });
  } catch (error) {
    self.postMessage({
      type: "result",
      stdout: "",
      stderr: "",
      error: String(error && error.stack || error),
      elapsed: Date.now() - started
    });
  }
};
