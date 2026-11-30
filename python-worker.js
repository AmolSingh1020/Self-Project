/* ByteQuest Python runner: Pyodide executes learner submissions in an isolated Web Worker. */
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

function normalizeOutput(value) {
  return String(value == null ? "" : value).replace(/\r\n/g, "\n").replace(/\s+$/g, "");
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
  if (message.type !== "run-tests") return;

  const started = Date.now();
  try {
    const pyodide = await loadPython();
    const sourceCode = String(message.code || "");
    await pyodide.loadPackagesFromImports(sourceCode);
    const testCases = Array.isArray(message.tests) && message.tests.length
      ? message.tests
      : [{ name: "Manual run", stdin: "", expectedOutput: null }];

    const results = [];
    for (let index = 0; index < testCases.length; index += 1) {
      const testCase = testCases[index] || {};
      let stdout = "";
      let stderr = "";
      let errorText = "";

      pyodide.setStdout({ batched: text => { stdout += text; } });
      pyodide.setStderr({ batched: text => { stderr += text; } });
      const suppliedInput = String(testCase.stdin || "");
      const normalizedInput = suppliedInput && !suppliedInput.endsWith("\n") ? suppliedInput + "\n" : suppliedInput;
      const inputBytes = new TextEncoder().encode(normalizedInput);
      let inputPosition = 0;
      pyodide.setStdin({ stdin: () => inputPosition < inputBytes.length ? inputBytes[inputPosition++] : null });

      try {
        const isolatedExecution = "exec(compile(" + JSON.stringify(sourceCode) +
          ", '<bytequest>', 'exec'), {'__name__': '__main__'})";
        await pyodide.runPythonAsync(isolatedExecution);
      } catch (error) {
        errorText = String(error && error.message || error);
      } finally {
        pyodide.setStdin({ stdin: () => null });
      }

      const expectedOutput = testCase.expectedOutput == null ? null : String(testCase.expectedOutput);
      const passed = expectedOutput == null ? null
        : (!errorText && normalizeOutput(stdout) === normalizeOutput(expectedOutput));
      results.push({
        name: String(testCase.name || ("Test " + (index + 1))),
        stdin: suppliedInput,
        expectedOutput,
        stdout,
        stderr,
        error: errorText,
        passed
      });
      if (errorText) break;
    }

    self.postMessage({ type: "test-results", results, manual: Boolean(message.manual), elapsed: Date.now() - started });
  } catch (error) {
    self.postMessage({
      type: "test-results",
      results: [{ name: "Runner error", stdin: "", expectedOutput: null, stdout: "", stderr: "",
        error: String(error && error.stack || error), passed: false }],
      manual: false,
      elapsed: Date.now() - started
    });
  }
};
